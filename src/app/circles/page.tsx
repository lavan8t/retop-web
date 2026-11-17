"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PLAY_STORE_PACKAGE, PLAY_STORE_URL } from "@/lib/constants";

function CirclesInviteContent() {
  const searchParams = useSearchParams();
  const d = searchParams.get("d") || "";
  const [copied, setCopied] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  const referrerParam = encodeURIComponent(d ? `circles?d=${d}` : "circles");
  const playStoreWithReferrer = `${PLAY_STORE_URL}&referrer=${referrerParam}`;
  const appIntentUrl = `intent://getretop.web.app/circles?d=${encodeURIComponent(d)}#Intent;scheme=https;package=${PLAY_STORE_PACKAGE};end`;
  const appSchemeUrl = `retop://circles/import?d=${encodeURIComponent(d)}`;

  useEffect(() => {
    document.title = "Circle Invite - retop";

    // Auto-copy invite link to clipboard so Retop can detect it immediately upon install
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => setCopied(true))
        .catch(() => {});
    }

    // On Android: attempt to launch the app, fallback to Play Store with referrer
    if (typeof navigator !== "undefined" && /android/i.test(navigator.userAgent)) {
      setRedirecting(true);
      // Attempt opening the installed Retop app via Android intent
      window.location.href = appIntentUrl;

      // Fallback timer: if app is not installed, redirect to Google Play Store
      const fallbackTimer = setTimeout(() => {
        window.location.href = playStoreWithReferrer;
      }, 1400);

      return () => clearTimeout(fallbackTimer);
    }
  }, [appIntentUrl, playStoreWithReferrer]);

  const copyToClipboard = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <main className="relative w-full min-h-dvh flex flex-col items-center justify-center p-6 text-(--text-main)">
      <div
        className="fixed inset-0 w-full h-dvh -z-50 pointer-events-none"
        style={{ background: "var(--retop-gradient)" }}
      />

      <div className="relative w-full max-w-md bg-white/10 dark:bg-black/30 backdrop-blur-2xl border border-white/20 dark:border-white/10 rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl">
        {/* Retop Logo with dynamic dot */}
        <div className="flex items-center gap-1 mb-6">
          <span className="font-bold text-3xl tracking-tight text-(--text-main)">re</span>
          <span className="w-2.5 h-2.5 rounded-full bg-(--accent-main,var(--color-primary,#4C8DFF)) mt-2" />
        </div>

        {/* Pulse Circle Icon */}
        <div className="relative w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 border border-primary/20">
          <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping opacity-75" />
          <svg
            className="w-10 h-10 text-primary relative z-10"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary mb-3">
          Circle Invite
        </span>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2 text-(--text-main)">
          Join on Circle
        </h1>

        <p className="text-(--text-muted) text-sm md:text-base leading-relaxed mb-6 font-medium">
          Connect with your friends to see mutual free intervals, timetable schedules, and real-time campus presence.
        </p>

        {copied && (
          <div className="w-full mb-6 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center justify-center gap-2">
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            Invite code copied to clipboard for Retop!
          </div>
        )}

        {redirecting && (
          <p className="text-xs text-primary font-medium animate-pulse mb-4">
            Opening Retop or redirecting to Google Play...
          </p>
        )}

        <div className="w-full flex flex-col gap-3">
          {/* Primary CTA: Google Play Store with deferred referrer */}
          <a
            href={playStoreWithReferrer}
            className="w-full py-3.5 px-6 rounded-2xl bg-(--accent-main,var(--color-primary,#4C8DFF)) hover:opacity-95 text-white font-bold text-base flex items-center justify-center gap-3 transition-all shadow-lg shadow-primary/25 active:scale-[0.98]"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M3.609 1.814L13.792 12 3.61 22.186c-.198-.198-.31-.476-.31-.786V2.6c0-.31.112-.588.31-.786zm11.306 11.307l2.253 2.253-11.897 6.84 9.644-9.093zm0-2.242L5.271 1.786l11.897 6.84-2.253 2.253zm1.121 1.121l3.527 2.029c.725.417.725 1.096 0 1.513l-3.527 2.029-2.002-2.002 2.002-2.002z" />
            </svg>
            Get Retop on Google Play
          </a>

          {/* Secondary CTA: Direct Open for installed users */}
          <a
            href={appSchemeUrl}
            className="w-full py-3 px-6 rounded-2xl bg-white/10 dark:bg-white/5 hover:bg-white/20 border border-white/20 dark:border-white/10 text-(--text-main) font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            Open Retop App
          </a>

          <button
            type="button"
            onClick={copyToClipboard}
            className="text-xs text-(--text-muted) hover:text-(--text-main) mt-2 underline underline-offset-4 transition-colors"
          >
            Copy invite link manually
          </button>
        </div>
      </div>
    </main>
  );
}

export default function CirclesPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full h-dvh flex items-center justify-center text-sm font-medium text-muted">
          Loading invite...
        </div>
      }
    >
      <CirclesInviteContent />
    </Suspense>
  );
}
