"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDownward,
  ArrowUpward,
  ChatBubble,
  Close,
  Lightbulb,
  Lock,
  Public,
  Send,
} from "@nine-thirty-five/material-symbols-react/rounded/700/filled";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CHROME_STORE_URL, FIREFOX_ADDON_URL } from "@/lib/constants";

const API_BASE = "https://retop-ops.retop-ops.workers.dev";
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const VOTER_KEY = "retop_fb_voter_id";

type FormMode = null | "public" | "private";
type PrivateKind = "feedback" | "bug";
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

  const [privateKind, setPrivateKind] = useState<PrivateKind>("feedback");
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
          kind: isPrivate ? privateKind : "feature",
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

      <section className="relative w-full max-w-3xl px-5 md:px-10 pt-36 md:pt-44 pb-28 z-20 flex flex-col gap-6 text-(--text-main)">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/12 pb-5">
          <div>
            <h1
              className="font-hero-base text-4xl md:text-5xl leading-none mb-2"
              style={{ fontVariationSettings: '"wdth" 125, "wght" 800, "GRAD" 100, "ROND" 100, "slnt" -10' }}
            >
              feedback.
            </h1>
            <p className="text-(--text-muted) text-sm">
              Public feature voting below, or send feedback directly to the developer.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openForm("public")}
              style={{ backgroundColor: "var(--accent)", color: "var(--on-accent)" }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded text-xs font-semibold uppercase tracking-wide cursor-pointer hover:opacity-90 transition-opacity"
            >
              <Lightbulb className="w-4 h-4" />
              Suggest feature
            </button>
            <button
              type="button"
              onClick={() => openForm("private")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-white/25 text-xs font-semibold uppercase tracking-wide text-(--text-main) cursor-pointer hover:border-white/50 transition-colors"
            >
              <Lock className="w-4 h-4" />
              Feedback
            </button>
          </div>
        </div>

        {/* Status notice */}
        {msg && (
          <div
            className="flex items-center justify-between gap-3 px-4 py-3 rounded border text-sm"
            style={{
              borderColor: msg.ok ? "var(--accent)" : "rgba(255,255,255,0.28)",
              backgroundColor: "rgba(255,255,255,0.04)",
            }}
          >
            <span>{msg.text}</span>
            <button
              type="button"
              aria-label="Dismiss message"
              onClick={() => setMsg(null)}
              className="text-(--text-muted) hover:text-(--text-main) cursor-pointer"
            >
              <Close className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Composer (Material 2 flat outlined style) */}
        {mode && (
          <form onSubmit={handleSubmit} className="rounded border border-white/20 bg-black/25 p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-3">
              <div className="flex items-center gap-2 text-sm font-medium">
                {mode === "private" ? (
                  <>
                    <Lock className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
                    <span>Feedback</span>
                    <span className="text-xs text-(--text-muted) font-normal">
                      (sent directly to developer, not shown publicly)
                    </span>
                  </>
                ) : (
                  <>
                    <Public className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
                    <span>Public feature request</span>
                    <span className="text-xs text-(--text-muted) font-normal">
                      (visible to everyone for voting)
                    </span>
                  </>
                )}
              </div>
              <button
                type="button"
                aria-label="Close form"
                onClick={() => setMode(null)}
                className="text-(--text-muted) hover:text-(--text-main) cursor-pointer"
              >
                <Close className="w-4 h-4" />
              </button>
            </div>

            {mode === "private" && (
              <div className="flex gap-2">
                {(["feedback", "bug"] as PrivateKind[]).map((k) => {
                  const active = privateKind === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setPrivateKind(k)}
                      style={
                        active
                          ? { borderColor: "var(--accent)", color: "var(--accent)" }
                          : undefined
                      }
                      className={`px-3 py-1 rounded border text-xs font-medium uppercase tracking-wide cursor-pointer ${
                        active ? "bg-white/5" : "border-white/15 text-(--text-muted) hover:border-white/35"
                      }`}
                    >
                      {k === "bug" ? "Bug report" : "Feedback"}
                    </button>
                  );
                })}
              </div>
            )}

            <input
              type="text"
              required
              minLength={4}
              maxLength={100}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={mode === "private" ? "Short summary" : "Feature title"}
              className="w-full px-3.5 py-2.5 rounded bg-transparent border border-white/25 text-sm outline-none focus:border-(--accent)"
            />
            <textarea
              required
              minLength={10}
              maxLength={1500}
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder={
                mode === "private"
                  ? "Describe the issue or feedback. Never include passwords or reg numbers."
                  : "Describe the feature and why it helps. Never include personal info."
              }
              className="w-full px-3.5 py-2.5 rounded bg-transparent border border-white/25 text-sm outline-none focus:border-(--accent) resize-y"
            />
            <input
              type="text"
              maxLength={32}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Name (optional, defaults to Anonymous)"
              className="w-full px-3.5 py-2 rounded bg-transparent border border-white/20 text-sm outline-none focus:border-(--accent)"
            />

            {/* Human verification ONLY for creating a new feature request or private feedback */}
            <TurnstileBox key={`${mode}-${turnstileKey}`} onToken={setToken} />

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setMode(null)}
                className="px-4 py-2 rounded text-xs font-semibold uppercase tracking-wide text-(--text-muted) hover:bg-white/5 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                style={{ backgroundColor: "var(--accent)", color: "var(--on-accent)" }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded text-xs font-semibold uppercase tracking-wide cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                {submitting ? "Sending…" : mode === "private" ? "Send feedback" : "Post publicly"}
              </button>
            </div>
          </form>
        )}

        {/* Public feature board header (M2 tabs) */}
        <div className="flex items-center justify-between border-b border-white/12">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-(--text-muted) font-medium py-2.5">
            <Public className="w-4 h-4" />
            <span>Feature requests ({visible.length})</span>
          </div>
          <div className="flex gap-1">
            {(["top", "new"] as const).map((s) => {
              const active = sort === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSort(s)}
                  style={active ? { borderColor: "var(--accent)", color: "var(--accent)" } : undefined}
                  className={`px-3 py-2.5 text-xs font-semibold uppercase tracking-wide border-b-2 cursor-pointer transition-colors ${
                    active ? "" : "border-transparent text-(--text-muted) hover:text-(--text-main)"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        {/* Simple flat M2 list */}
        {loading ? (
          <p className="text-(--text-muted) text-sm py-8">Loading requests…</p>
        ) : visible.length === 0 ? (
          <p className="text-(--text-muted) text-sm py-8">
            No feature requests yet. Suggest the first one above.
          </p>
        ) : (
          <div className="flex flex-col divide-y divide-white/12 border-b border-white/12">
            {visible.map((p) => {
              const isOpen = openPostId === p.id;
              const postComments = comments[p.id] ?? [];
              return (
                <article key={p.id} className="py-5 flex gap-4">
                  {/* Upvote / Downvote column */}
                  <div className="flex flex-col items-center gap-1 shrink-0 pt-0.5 w-10">
                    <button
                      type="button"
                      aria-label="Upvote"
                      onClick={() => handleVote(p, 1)}
                      style={
                        p.userVote === 1
                          ? { backgroundColor: "var(--accent)", color: "var(--on-accent)", borderColor: "var(--accent)" }
                          : undefined
                      }
                      className={`w-9 h-8 rounded border flex items-center justify-center cursor-pointer transition-colors ${
                        p.userVote === 1
                          ? ""
                          : "border-white/20 text-(--text-muted) hover:border-white/45 hover:text-(--text-main)"
                      }`}
                    >
                      <ArrowUpward className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-semibold tabular-nums py-0.5">{p.score}</span>
                    <button
                      type="button"
                      aria-label="Downvote"
                      onClick={() => handleVote(p, -1)}
                      style={
                        p.userVote === -1
                          ? { borderColor: "var(--accent)", color: "var(--accent)" }
                          : undefined
                      }
                      className={`w-9 h-8 rounded border flex items-center justify-center cursor-pointer transition-colors ${
                        p.userVote === -1
                          ? "bg-white/10"
                          : "border-white/20 text-(--text-muted) hover:border-white/45 hover:text-(--text-main)"
                      }`}
                    >
                      <ArrowDownward className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1 flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-wider text-(--text-muted)">
                      <span
                        className="px-2 py-0.5 rounded border border-white/15 font-medium"
                        style={p.status === "planned" || p.status === "shipped" ? { borderColor: "var(--accent)", color: "var(--accent)" } : undefined}
                      >
                        {p.status}
                      </span>
                      <span className="normal-case tracking-normal">
                        {p.author} · {p.createdAtIst}
                      </span>
                    </div>
                    <h2 className="text-base md:text-lg font-medium leading-snug">{p.title}</h2>
                    <p className="text-sm text-(--text-muted) whitespace-pre-line leading-relaxed">
                      {p.body}
                    </p>
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => toggleComments(p.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-(--text-muted) hover:text-(--text-main) cursor-pointer py-1"
                      >
                        <ChatBubble className="w-3.5 h-3.5" />
                        {isOpen ? "Hide comments" : `Comments (${p.commentCount})`}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="mt-2 pt-3 border-t border-white/10 flex flex-col gap-3">
                        {postComments.length === 0 ? (
                          <p className="text-xs text-(--text-muted)">No comments yet.</p>
                        ) : (
                          postComments.map((c) => (
                            <div key={c.id} className="border-l-2 border-white/15 pl-3 py-0.5 text-sm">
                              <div className="text-[11px] text-(--text-muted) mb-0.5">
                                {c.author} · {c.createdAtIst}
                              </div>
                              <div className="whitespace-pre-line">{c.body}</div>
                            </div>
                          ))
                        )}
                        <form onSubmit={(e) => handleComment(p.id, e)} className="flex flex-col gap-2 pt-1">
                          <input
                            type="text"
                            maxLength={32}
                            value={cmtAuthorByPost[p.id] ?? ""}
                            onChange={(e) =>
                              setCmtAuthorByPost((prev) => ({ ...prev, [p.id]: e.target.value }))
                            }
                            placeholder="Name (optional)"
                            className="px-3 py-2 rounded bg-transparent border border-white/20 text-xs outline-none focus:border-(--accent)"
                          />
                          <textarea
                            required
                            minLength={2}
                            maxLength={800}
                            rows={2}
                            value={cmtTextByPost[p.id] ?? ""}
                            onChange={(e) =>
                              setCmtTextByPost((prev) => ({ ...prev, [p.id]: e.target.value }))
                            }
                            placeholder="Add a comment…"
                            className="px-3 py-2 rounded bg-transparent border border-white/20 text-sm outline-none focus:border-(--accent)"
                          />
                          {cmtMsg && <p className="text-xs text-(--text-muted)">{cmtMsg}</p>}
                          <div className="flex justify-end">
                            <button
                              type="submit"
                              disabled={cmtSubmittingId === p.id}
                              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded border text-xs font-semibold uppercase tracking-wide cursor-pointer hover:bg-white/5 disabled:opacity-50"
                            >
                              <Send className="w-3 h-3" />
                              Reply
                            </button>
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
