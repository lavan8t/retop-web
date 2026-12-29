"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button, ButtonGroup, ButtonGroupItem, IconButton, TextField } from "material/react";
import {
  ChatBubble,
  Lock,
  Person,
  Public,
} from "@nine-thirty-five/material-symbols-react/rounded/700/filled";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CHROME_STORE_URL, FIREFOX_ADDON_URL } from "@/lib/constants";

const ICON_CLOSE =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.3 5.7a1 1 0 0 0-1.4 0L12 10.6 7.1 5.7a1 1 0 1 0-1.4 1.4l4.9 4.9-4.9 4.9a1 1 0 0 0 1.4 1.4l4.9-4.9 4.9 4.9a1 1 0 0 0 1.4-1.4L13.4 12l4.9-4.9a1 1 0 0 0 0-1.4Z"/></svg>';
const ICON_UP =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a1 1 0 0 1 .7.3l7 7a1 1 0 0 1-1.4 1.4L13 7.4V19a1 1 0 1 1-2 0V7.4l-5.3 5.3a1 1 0 0 1-1.4-1.4l7-7A1 1 0 0 1 12 4Z"/></svg>';
const ICON_DOWN =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20a1 1 0 0 1-.7-.3l-7-7a1 1 0 1 1 1.4-1.4l5.3 5.3V5a1 1 0 1 1 2 0v11.6l5.3-5.3a1 1 0 1 1 1.4 1.4l-7 7a1 1 0 0 1-.7.3Z"/></svg>';
const ICON_BULB =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 21a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9v1Zm3-19a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2Z"/></svg>';
const ICON_LOCK =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17 9h-1V7a4 4 0 1 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Z"/></svg>';
const ICON_SEND =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 20.85 12.92a1 1 0 0 0 0-1.84L3.4 3.6a1 1 0 0 0-1.39 1.09L3.5 10l9.5 2-9.5 2-1.49 5.31a1 1 0 0 0 1.39 1.09Z"/></svg>';

const API_BASE = "https://retop-ops.retop-ops.workers.dev";
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const VOTER_KEY = "retop_fb_voter_id";

type FormMode = null | "public" | "private";
type Status = "open" | "planned" | "shipped" | "closed";

interface Post {
  id: string;
  title: string;
  body: string;
  author: string;
  status: Status;
  upvotes: number;
  downvotes: number;
  score: number;
  commentCount: number;
  createdAtIst: string;
  createdAtMs: number;
  userVote: 1 | -1 | 0;
}

interface Comment {
  id: string;
  postId: string;
  author: string;
  body: string;
  createdAtIst: string;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        opts: {
          sitekey: string;
          theme?: string;
          callback: (t: string) => void;
          "expired-callback"?: () => void;
        },
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

let cachedVoterId = "";
function getVoterId(): string {
  if (typeof window === "undefined") return "";
  if (cachedVoterId) return cachedVoterId;
  try {
    let id = localStorage.getItem(VOTER_KEY);
    if (!id || id.length < 12) {
      id = `v_${crypto.randomUUID()}`;
      localStorage.setItem(VOTER_KEY, id);
    }
    cachedVoterId = id;
  } catch {
    cachedVoterId = `v_${crypto.randomUUID()}`;
  }
  return cachedVoterId;
}

function TurnstileBox({ onToken }: { onToken: (t: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const wid = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !ref.current) return;
    let mounted = true;
    const mount = () => {
      if (!mounted || !ref.current || !window.turnstile || wid.current) return;
      wid.current = window.turnstile.render(ref.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: "dark",
        callback: (t) => onToken(t),
        "expired-callback": () => onToken(""),
      });
    };
    if (window.turnstile) {
      mount();
    } else {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.onload = mount;
      document.head.appendChild(s);
    }
    return () => {
      mounted = false;
      if (wid.current) {
        try {
          window.turnstile?.remove(wid.current);
        } catch {}
        wid.current = undefined;
      }
    };
  }, [onToken]);

  if (!TURNSTILE_SITE_KEY) return null;
  return <div ref={ref} className="my-1" />;
}

export default function FeedbackPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<"top" | "new">("top");
  const [mode, setMode] = useState<FormMode>(null);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [author, setAuthor] = useState("");
  const [token, setToken] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [turnstileKey, setTurnstileKey] = useState(0);

  const [openPostId, setOpenPostId] = useState<string | null>(null);
  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [cmtTextByPost, setCmtTextByPost] = useState<Record<string, string>>({});
  const [cmtAuthorByPost, setCmtAuthorByPost] = useState<Record<string, string>>({});
  const [cmtMsg, setCmtMsg] = useState<string | null>(null);
  const [cmtSubmittingId, setCmtSubmittingId] = useState<string | null>(null);
  const cmtInFlightRef = useRef<string | null>(null);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/public/feedback`, {
        headers: { "X-Voter-Id": getVoterId() },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as { posts?: Post[] };
      setPosts(json.posts ?? []);
    } catch {
      setMsg({ ok: false, text: "Could not load feature requests right now." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    document.title = "Requests & Feedback - retop";
    loadPosts();
  }, [loadPosts]);

  function openForm(next: Exclude<FormMode, null>) {
    setMsg(null);
    setToken("");
    setTurnstileKey((k) => k + 1);
    setMode((cur) => (cur === next ? null : next));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!mode || submitting) return;
    setSubmitting(true);
    setMsg(null);
    try {
      const isPrivate = mode === "private";
      const res = await fetch(`${API_BASE}/api/public/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visibility: isPrivate ? "private" : "public",
          kind: isPrivate ? "feedback" : "feature",
          title,
          body,
          author,
          turnstileToken: token,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; post?: Post };
      if (!res.ok) {
        setToken("");
        setTurnstileKey((k) => k + 1);
        setMsg({ ok: false, text: json.error || "Could not submit." });
        return;
      }
      if (!isPrivate && json.post) {
        setPosts((prev) => [json.post!, ...prev]);
      }
      setTitle("");
      setBody("");
      setAuthor("");
      setToken("");
      setMode(null);
      setMsg({
        ok: true,
        text: isPrivate
          ? "Feedback sent to the developer. It will not appear publicly."
          : "Feature request posted publicly.",
      });
    } catch {
      setToken("");
      setTurnstileKey((k) => k + 1);
      setMsg({ ok: false, text: "Network error submitting. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVote(post: Post, dir: 1 | -1) {
    const nextDir: 1 | -1 | 0 = post.userVote === dir ? 0 : dir;
    try {
      const res = await fetch(`${API_BASE}/api/public/feedback/${post.id}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Voter-Id": getVoterId() },
        body: JSON.stringify({ dir: nextDir }),
      });
      if (!res.ok) return;
      const json = (await res.json()) as {
        upvotes: number;
        downvotes: number;
        score: number;
        userVote: 1 | -1 | 0;
      };
      setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, ...json } : p)));
    } catch {
      // ignore transient error
    }
  }

  async function toggleComments(postId: string) {
    if (openPostId === postId) {
      setOpenPostId(null);
      return;
    }
    setOpenPostId(postId);
    setCmtMsg(null);
    if (!comments[postId]) {
      try {
        const res = await fetch(`${API_BASE}/api/public/feedback/${postId}/comments`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as { comments?: Comment[] };
        setComments((prev) => ({ ...prev, [postId]: json.comments ?? [] }));
      } catch {
        setCmtMsg("Could not load comments right now.");
      }
    }
  }

  async function handleComment(postId: string, e: React.FormEvent) {
    e.preventDefault();
    if (cmtInFlightRef.current) return;
    cmtInFlightRef.current = postId;
    setCmtSubmittingId(postId);
    setCmtMsg(null);
    try {
      const res = await fetch(`${API_BASE}/api/public/feedback/${postId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author: cmtAuthorByPost[postId] ?? "",
          body: cmtTextByPost[postId] ?? "",
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        error?: string;
        comment?: Comment;
        commentCount?: number;
      };
      if (!res.ok) {
        setCmtMsg(json.error || "Failed to post comment.");
        return;
      }
      if (json.comment) {
        setComments((prev) => ({ ...prev, [postId]: [...(prev[postId] ?? []), json.comment!] }));
        setPosts((prev) =>
          prev.map((p) =>
            p.id === postId ? { ...p, commentCount: json.commentCount ?? p.commentCount + 1 } : p,
          ),
        );
      }
      setCmtTextByPost((prev) => ({ ...prev, [postId]: "" }));
    } catch {
      setCmtMsg("Network error posting comment.");
    } finally {
      cmtInFlightRef.current = null;
      setCmtSubmittingId(null);
    }
  }

  const visible = [...posts].sort((a, b) =>
    sort === "top" ? b.score - a.score || b.createdAtMs - a.createdAtMs : b.createdAtMs - a.createdAtMs,
  );

  return (
    <main id="main-content" className="relative w-full flex flex-col items-center">
      <div
        className="fixed inset-0 w-full h-lvh -z-50 pointer-events-none"
        style={{ background: "var(--retop-gradient)" }}
      />
      <Navbar chromeStoreUrl={CHROME_STORE_URL} firefoxAddonUrl={FIREFOX_ADDON_URL} animate={false} />

      <section className="relative w-full max-w-3xl px-4 sm:px-6 md:px-10 pt-28 sm:pt-36 md:pt-44 pb-20 sm:pb-28 z-20 flex flex-col gap-6 sm:gap-8 text-(--text-main)">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="min-w-0">
            <h1
              className="font-hero-base text-4xl sm:text-5xl leading-none mb-2"
              style={{ fontVariationSettings: '"wdth" 125, "wght" 800, "GRAD" 100, "ROND" 100, "slnt" -10' }}
            >
              feedback.
            </h1>
            <p className="text-(--text-muted) text-sm leading-relaxed">
              Vote on feature requests below, or send feedback directly to the developer.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Button
              variant="filled"
              icon={ICON_BULB}
              label="Suggest feature"
              onClick={() => openForm("public")}
            />
            <Button
              variant="tonal"
              icon={ICON_LOCK}
              label="Feedback"
              onClick={() => openForm("private")}
            />
          </div>
        </div>

        {/* Status notice */}
        {msg && (
          <div
            className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-sm"
            style={{
              backgroundColor: msg.ok
                ? "var(--mtrl-sys-color-primary-container)"
                : "var(--mtrl-sys-color-error-container)",
              color: msg.ok
                ? "var(--mtrl-sys-color-on-primary-container)"
                : "var(--mtrl-sys-color-on-error-container)",
            }}
          >
            <span className="min-w-0 break-words">{msg.text}</span>
            <IconButton
              aria-label="Dismiss message"
              icon={ICON_CLOSE}
              onClick={() => setMsg(null)}
            />
          </div>
        )}

        {/* Composer */}
        {mode && (
          <form onSubmit={handleSubmit} className="rounded-3xl bg-(--bg-card) p-4 sm:p-6 flex flex-col gap-4 min-w-0">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-medium min-w-0">
                {mode === "private" ? (
                  <>
                    <Lock className="w-4 h-4 shrink-0 text-(--accent)" />
                    <span className="truncate">Private feedback</span>
                  </>
                ) : (
                  <>
                    <Public className="w-4 h-4 shrink-0 text-(--accent)" />
                    <span className="truncate">Public feature request</span>
                  </>
                )}
              </div>
              <IconButton
                aria-label="Close form"
                icon={ICON_CLOSE}
                onClick={() => setMode(null)}
              />
            </div>

            <TextField
              variant="outlined"
              required
              label={mode === "private" ? "Summary" : "Feature title"}
              value={title}
              onInput={(e: CustomEvent<{ value?: string }>) => setTitle(String(e.detail?.value ?? ""))}
            />
            <TextField
              variant="outlined"
              type="multiline"
              required
              rows={4}
              label={mode === "private" ? "Your feedback" : "Description"}
              value={body}
              onInput={(e: CustomEvent<{ value?: string }>) => setBody(String(e.detail?.value ?? ""))}
            />
            <TextField
              variant="outlined"
              label="Name (optional)"
              value={author}
              onInput={(e: CustomEvent<{ value?: string }>) => setAuthor(String(e.detail?.value ?? ""))}
            />

            {/* Human verification ONLY for creating a new feature request or private feedback */}
            <TurnstileBox key={`${mode}-${turnstileKey}`} onToken={setToken} />

            <div className="flex flex-wrap justify-end gap-2">
              <Button variant="text" label="Cancel" onClick={() => setMode(null)} />
              <Button
                variant="filled"
                type="submit"
                disabled={submitting}
                icon={ICON_SEND}
                label={submitting ? "Sending…" : mode === "private" ? "Send feedback" : "Post publicly"}
              />
            </div>
          </form>
        )}

        {/* Board header */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-(--text-muted) font-medium min-w-0">
            <Public className="w-4 h-4 shrink-0" />
            <span className="truncate">Requests ({visible.length})</span>
          </div>
          <ButtonGroup
            variant="connected"
            selection="single"
            required
            size="xs"
            value={sort}
            onChange={(e) => {
              const next = e.detail?.value;
              if (next === "top" || next === "new") setSort(next);
            }}
          >
            <ButtonGroupItem value="top" label="Top" selected={sort === "top"} />
            <ButtonGroupItem value="new" label="New" selected={sort === "new"} />
          </ButtonGroup>
        </div>

        {/* Request list */}
        {loading ? (
          <p className="text-(--text-muted) text-sm py-8">Loading requests…</p>
        ) : visible.length === 0 ? (
          <p className="text-(--text-muted) text-sm py-8">
            No feature requests yet. Suggest the first one above.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {visible.map((p) => {
              const isOpen = openPostId === p.id;
              const postComments = comments[p.id] ?? [];
              const highlighted = p.status === "planned" || p.status === "shipped";
              return (
                <article
                  key={p.id}
                  className="rounded-3xl bg-(--bg-card) p-4 sm:p-5 flex gap-3 sm:gap-4 min-w-0"
                >
                  {/* Upvote / Downvote column */}
                  <div className="flex flex-col items-center gap-0.5 shrink-0 w-9 sm:w-10">
                    <IconButton
                      variant={p.userVote === 1 ? "filled" : "standard"}
                      size="xs"
                      aria-label="Upvote"
                      icon={ICON_UP}
                      toggle
                      selected={p.userVote === 1}
                      onClick={() => handleVote(p, 1)}
                    />
                    <span className="text-xs font-semibold tabular-nums leading-none py-0.5">{p.score}</span>
                    <IconButton
                      variant={p.userVote === -1 ? "tonal" : "standard"}
                      size="xs"
                      aria-label="Downvote"
                      icon={ICON_DOWN}
                      toggle
                      selected={p.userVote === -1}
                      onClick={() => handleVote(p, -1)}
                    />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-(--mtrl-sys-color-primary-container) text-(--mtrl-sys-color-on-primary-container) flex items-center justify-center shrink-0">
                          <Person className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex flex-col">
                          <span className="text-sm font-semibold text-(--text-main) leading-tight truncate">
                            {p.author}
                          </span>
                          <span className="text-[11px] text-(--text-muted) leading-tight truncate">
                            {p.createdAtIst}
                          </span>
                        </div>
                      </div>
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px] uppercase tracking-wider font-medium shrink-0"
                        style={{
                          backgroundColor: highlighted
                            ? "var(--mtrl-sys-color-primary-container)"
                            : "var(--bg-elevated)",
                          color: highlighted
                            ? "var(--mtrl-sys-color-on-primary-container)"
                            : "var(--text-muted)",
                        }}
                      >
                        {p.status}
                      </span>
                    </div>
                    <h2 className="text-base sm:text-lg font-medium leading-snug break-words">{p.title}</h2>
                    <p className="text-sm text-(--text-muted) whitespace-pre-line leading-relaxed break-words">
                      {p.body}
                    </p>
                    <div className="pt-0.5">
                      <button
                        type="button"
                        onClick={() => toggleComments(p.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-(--text-muted) hover:text-(--text-main) cursor-pointer py-1 transition-colors"
                      >
                        <ChatBubble className="w-3.5 h-3.5 shrink-0" />
                        {isOpen ? "Hide comments" : `Comments (${p.commentCount})`}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="mt-2 flex flex-col gap-3">
                        {postComments.length === 0 ? (
                          <p className="text-xs text-(--text-muted)">No comments yet.</p>
                        ) : (
                          postComments.map((c) => (
                            <div key={c.id} className="rounded-2xl bg-(--bg-elevated) px-3.5 py-3 text-sm min-w-0 flex flex-col gap-2">
                              <div className="flex items-center gap-2 min-w-0">
                                <div className="w-6 h-6 rounded-full bg-(--bg-card) text-(--text-muted) flex items-center justify-center shrink-0">
                                  <Person className="w-3.5 h-3.5" />
                                </div>
                                <div className="min-w-0 flex flex-wrap items-baseline gap-x-2">
                                  <span className="text-xs font-semibold text-(--text-main) truncate">{c.author}</span>
                                  <span className="text-[11px] text-(--text-muted)">{c.createdAtIst}</span>
                                </div>
                              </div>
                              <div className="whitespace-pre-line break-words text-(--text-main)">{c.body}</div>
                            </div>
                          ))
                        )}
                        <form onSubmit={(e) => handleComment(p.id, e)} className="flex flex-col gap-3 pt-1">
                          <TextField
                            variant="outlined"
                            label="Name (optional)"
                            value={cmtAuthorByPost[p.id] ?? ""}
                            onInput={(e: CustomEvent<{ value?: string }>) =>
                              setCmtAuthorByPost((prev) => ({ ...prev, [p.id]: String(e.detail?.value ?? "") }))
                            }
                          />
                          <TextField
                            variant="outlined"
                            type="multiline"
                            required
                            rows={2}
                            label="Comment"
                            value={cmtTextByPost[p.id] ?? ""}
                            onInput={(e: CustomEvent<{ value?: string }>) =>
                              setCmtTextByPost((prev) => ({ ...prev, [p.id]: String(e.detail?.value ?? "") }))
                            }
                          />
                          {cmtMsg && <p className="text-xs text-(--text-muted)">{cmtMsg}</p>}
                          <div className="flex justify-end">
                            <Button
                              variant="tonal"
                              type="submit"
                              disabled={cmtSubmittingId === p.id}
                              icon={ICON_SEND}
                              label="Reply"
                            />
                          </div>
                        </form>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <Footer chromeStoreUrl={CHROME_STORE_URL} firefoxAddonUrl={FIREFOX_ADDON_URL} />
    </main>
  );
}
