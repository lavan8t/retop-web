"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CHROME_STORE_URL, FIREFOX_ADDON_URL } from "@/lib/constants";

const API_BASE = "https://retop-ops.retop-ops.workers.dev";
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const VOTER_KEY = "retop_fb_voter_id";

type Kind = "feature" | "bug" | "suggestion";
type Status = "open" | "planned" | "shipped" | "closed";

interface Post {
  id: string;
  kind: Kind;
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
      render: (el: HTMLElement, opts: { sitekey: string; theme?: string; callback: (t: string) => void; "expired-callback"?: () => void }) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

function getVoterId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem(VOTER_KEY);
  if (!id || id.length < 12) {
    id = `v_${crypto.randomUUID()}`;
    localStorage.setItem(VOTER_KEY, id);
  }
  return id;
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
    };
  }, [onToken]);

  if (!TURNSTILE_SITE_KEY) return null;
  return <div ref={ref} className="my-2" />;
}

const KIND_LABEL: Record<Kind, string> = { feature: "Feature", bug: "Bug", suggestion: "Suggestion" };
const STATUS_CLASS: Record<Status, string> = {
  open: "bg-white/10 text-(--text-muted)",
  planned: "bg-blue-500/20 text-blue-300",
  shipped: "bg-emerald-500/20 text-emerald-300",
  closed: "bg-rose-500/20 text-rose-300",
};

export default function FeedbackPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | Kind>("all");
  const [sort, setSort] = useState<"top" | "new">("top");
  const [showNew, setShowNew] = useState(false);

  const [kind, setKind] = useState<Kind>("feature");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [author, setAuthor] = useState("");
  const [token, setToken] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const [openPostId, setOpenPostId] = useState<string | null>(null);
  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [cmtText, setCmtText] = useState("");
  const [cmtAuthor, setCmtAuthor] = useState("");
  const [cmtToken, setCmtToken] = useState("");
  const [cmtMsg, setCmtMsg] = useState<string | null>(null);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/public/feedback`, {
        headers: { "X-Voter-Id": getVoterId() },
      });
      const json = (await res.json()) as { posts?: Post[] };
      setPosts(json.posts ?? []);
    } catch {
      setMsg({ ok: false, text: "Could not load requests right now." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    document.title = "Feedback & Requests - retop";
    loadPosts();
  }, [loadPosts]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setMsg(null);
    try {
      const res = await fetch(`${API_BASE}/api/public/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, title, body, author, turnstileToken: token }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; post?: Post };
      if (!res.ok) {
        setMsg({ ok: false, text: json.error || "Could not submit request." });
        return;
      }
      if (json.post) setPosts((prev) => [json.post!, ...prev]);
      setTitle("");
      setBody("");
      setAuthor("");
      setToken("");
      setShowNew(false);
      setMsg({ ok: true, text: "Submitted! Thanks for helping shape retop." });
    } catch {
      setMsg({ ok: false, text: "Network error submitting request." });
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
      const json = (await res.json()) as { upvotes: number; downvotes: number; score: number; userVote: 1 | -1 | 0 };
      setPosts((prev) =>
        prev.map((p) => (p.id === post.id ? { ...p, ...json } : p)),
      );
    } catch {
      // ignore transient network errors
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
        const json = (await res.json()) as { comments?: Comment[] };
        setComments((prev) => ({ ...prev, [postId]: json.comments ?? [] }));
      } catch {
        setComments((prev) => ({ ...prev, [postId]: [] }));
      }
    }
  }

  async function handleComment(postId: string, e: React.FormEvent) {
    e.preventDefault();
    setCmtMsg(null);
    try {
      const res = await fetch(`${API_BASE}/api/public/feedback/${postId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author: cmtAuthor, body: cmtText, turnstileToken: cmtToken }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; comment?: Comment; commentCount?: number };
      if (!res.ok) {
        setCmtMsg(json.error || "Failed to post comment.");
        return;
      }
      if (json.comment) {
        setComments((prev) => ({ ...prev, [postId]: [...(prev[postId] ?? []), json.comment!] }));
        setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, commentCount: json.commentCount ?? p.commentCount + 1 } : p)));
      }
      setCmtText("");
      setCmtToken("");
    } catch {
      setCmtMsg("Network error posting comment.");
    }
  }

  const visible = posts
    .filter((p) => filter === "all" || p.kind === filter)
    .sort((a, b) => (sort === "top" ? b.score - a.score || b.createdAtMs - a.createdAtMs : b.createdAtMs - a.createdAtMs));

  return (
    <main className="relative w-full flex flex-col items-center">
      <div className="fixed inset-0 w-full h-dvh -z-50 pointer-events-none" style={{ background: "var(--retop-gradient)" }} />
      <Navbar chromeStoreUrl={CHROME_STORE_URL} firefoxAddonUrl={FIREFOX_ADDON_URL} animate={false} />

      <section className="relative w-full max-w-3xl px-5 md:px-10 pt-36 md:pt-44 pb-28 z-20 flex flex-col gap-6 text-(--text-main)">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-hero-base text-4xl md:text-5xl leading-none mb-2" style={{ fontVariationSettings: '"wdth" 125, "wght" 800, "GRAD" 100, "ROND" 100, "slnt" -10' }}>
              feedback.
            </h1>
            <p className="text-(--text-muted) text-sm md:text-base">
              Request features, report bugs, vote, and discuss ideas. No account needed — never share passwords or reg numbers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowNew((v) => !v)}
            className="shrink-0 px-5 py-2.5 rounded-full bg-(--accent-base) text-(--text-inverse) text-sm font-semibold cursor-pointer hover:opacity-90 transition-opacity"
          >
            {showNew ? "Close" : "+ New request"}
          </button>
        </div>

        {msg && (
          <div className={`px-4 py-3 rounded-2xl text-sm border ${msg.ok ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200" : "border-rose-500/30 bg-rose-500/10 text-rose-200"}`}>
            {msg.text}
          </div>
        )}

        {showNew && (
          <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-5 flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              {(["feature", "bug", "suggestion"] as Kind[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setKind(k)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${kind === k ? "bg-(--accent-base) text-(--text-inverse)" : "bg-white/10 text-(--text-muted) hover:bg-white/15"}`}
                >
                  {KIND_LABEL[k]}
                </button>
              ))}
            </div>
            <input
              type="text"
              required
              minLength={4}
              maxLength={100}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Short title (e.g. Export timetable to PDF)"
              className="w-full px-4 py-3 rounded-2xl bg-black/25 border border-white/15 text-sm outline-none focus:border-(--accent-base)"
            />
            <textarea
              required
              minLength={10}
              maxLength={1500}
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Describe what you'd like or how to reproduce the bug (no personal info)."
              className="w-full px-4 py-3 rounded-2xl bg-black/25 border border-white/15 text-sm outline-none focus:border-(--accent-base) resize-y"
            />
            <input
              type="text"
              maxLength={32}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Display name (optional, defaults to Anonymous)"
              className="w-full px-4 py-2.5 rounded-2xl bg-black/25 border border-white/15 text-sm outline-none focus:border-(--accent-base)"
            />
            <TurnstileBox onToken={setToken} />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowNew(false)} className="px-4 py-2 rounded-full text-sm text-(--text-muted) hover:bg-white/10 cursor-pointer">
                Cancel
              </button>
              <button type="submit" disabled={submitting} className="px-5 py-2 rounded-full bg-(--accent-base) text-(--text-inverse) text-sm font-semibold cursor-pointer disabled:opacity-50">
                {submitting ? "Posting…" : "Post request"}
              </button>
            </div>
          </form>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div className="flex flex-wrap gap-1.5">
            {(["all", "feature", "bug", "suggestion"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition ${filter === f ? "bg-white/15 text-(--text-main)" : "text-(--text-muted) hover:bg-white/5"}`}
              >
                {f === "all" ? "All" : KIND_LABEL[f]}
              </button>
            ))}
          </div>
          <div className="flex gap-1 text-xs">
            <button type="button" onClick={() => setSort("top")} className={`px-3 py-1 rounded-full cursor-pointer ${sort === "top" ? "bg-white/15 text-(--text-main)" : "text-(--text-muted)"}`}>Top</button>
            <button type="button" onClick={() => setSort("new")} className={`px-3 py-1 rounded-full cursor-pointer ${sort === "new" ? "bg-white/15 text-(--text-main)" : "text-(--text-muted)"}`}>New</button>
          </div>
        </div>

        {loading ? (
          <p className="text-(--text-muted) text-sm py-8">Loading requests…</p>
        ) : visible.length === 0 ? (
          <p className="text-(--text-muted) text-sm py-8">No posts here yet. Be the first to suggest something!</p>
        ) : (
          <div className="flex flex-col gap-3">
            {visible.map((p) => {
              const isOpen = openPostId === p.id;
              const postComments = comments[p.id] ?? [];
              return (
                <article key={p.id} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 md:p-5 flex gap-4">
                  <div className="flex flex-col items-center justify-start gap-1 shrink-0 pt-0.5">
                    <button
                      type="button"
                      aria-label="Upvote"
                      onClick={() => handleVote(p, 1)}
                      className={`w-9 h-8 rounded-xl text-sm font-bold cursor-pointer transition ${p.userVote === 1 ? "bg-(--accent-base) text-(--text-inverse)" : "bg-white/8 text-(--text-muted) hover:bg-white/15"}`}
                    >
                      ▲
                    </button>
                    <span className="text-xs font-semibold tabular-nums">{p.score}</span>
                    <button
                      type="button"
                      aria-label="Downvote"
                      onClick={() => handleVote(p, -1)}
                      className={`w-9 h-8 rounded-xl text-sm font-bold cursor-pointer transition ${p.userVote === -1 ? "bg-rose-500/80 text-white" : "bg-white/8 text-(--text-muted) hover:bg-white/15"}`}
                    >
                      ▼
                    </button>
                  </div>
                  <div className="min-w-0 flex-1 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-(--text-main)">{KIND_LABEL[p.kind]}</span>
                      <span className={`px-2.5 py-0.5 rounded-full capitalize ${STATUS_CLASS[p.status]}`}>{p.status}</span>
                      <span className="text-(--text-muted) font-normal">{p.author} · {p.createdAtIst}</span>
                    </div>
                    <h2 className="text-base md:text-lg font-semibold leading-snug">{p.title}</h2>
                    <p className="text-sm text-(--text-muted) whitespace-pre-line leading-relaxed">{p.body}</p>
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => toggleComments(p.id)}
                        className="text-xs font-medium text-(--text-muted) hover:text-(--text-main) cursor-pointer"
                      >
                        {isOpen ? "Hide comments" : `Comments (${p.commentCount})`}
                      </button>
                    </div>
                    {isOpen && (
                      <div className="mt-2 pt-3 border-t border-white/10 flex flex-col gap-3">
                        {postComments.length === 0 ? (
                          <p className="text-xs text-(--text-muted)">No comments yet.</p>
                        ) : (
                          postComments.map((c) => (
                            <div key={c.id} className="rounded-2xl bg-black/20 px-3.5 py-2.5 text-sm">
                              <div className="text-[11px] text-(--text-muted) mb-1">{c.author} · {c.createdAtIst}</div>
                              <div className="whitespace-pre-line">{c.body}</div>
                            </div>
                          ))
                        )}
                        <form onSubmit={(e) => handleComment(p.id, e)} className="flex flex-col gap-2 pt-1">
                          <input
                            type="text"
                            maxLength={32}
                            value={cmtAuthor}
                            onChange={(e) => setCmtAuthor(e.target.value)}
                            placeholder="Name (optional)"
                            className="px-3.5 py-2 rounded-xl bg-black/25 border border-white/15 text-xs outline-none focus:border-(--accent-base)"
                          />
                          <textarea
                            required
                            minLength={2}
                            maxLength={800}
                            rows={2}
                            value={cmtText}
                            onChange={(e) => setCmtText(e.target.value)}
                            placeholder="Add a comment or suggestion…"
                            className="px-3.5 py-2 rounded-xl bg-black/25 border border-white/15 text-sm outline-none focus:border-(--accent-base)"
                          />
                          <TurnstileBox onToken={setCmtToken} />
                          {cmtMsg && <p className="text-xs text-rose-300">{cmtMsg}</p>}
                          <div className="flex justify-end">
                            <button type="submit" className="px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-semibold cursor-pointer">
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
