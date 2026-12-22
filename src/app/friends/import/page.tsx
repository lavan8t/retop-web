"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PLAY_STORE_PACKAGE, PLAY_STORE_URL } from "@/lib/constants";

function FriendsImportContent() {
  const searchParams = useSearchParams();
  const d = searchParams.get("d") || "";
  const [copied, setCopied] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  const encoded = encodeURIComponent(d);
  const referrerParam = encodeURIComponent(d ? `friends/import?d=${d}` : "friends");
  const playStoreWithReferrer = `${PLAY_STORE_URL}&referrer=${referrerParam}`;
  const appIntentUrl = `intent://getretop.web.app/friends/import?d=${encoded}#Intent;scheme=https;package=${PLAY_STORE_PACKAGE};end`;
  const appSchemeUrl = `retop://friends/import?d=${encoded}`;

  useEffect(() => {
    document.title = "Friend Invite - retop";

    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => setCopied(true))
        .catch(() => {});
    }

    if (typeof navigator !== "undefined" && /android/i.test(navigator.userAgent)) {
      setRedirecting(true);
      window.location.href = appIntentUrl;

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
        <div className="flex items-center gap-1 mb-6">
          <span className="font-bold text-3xl tracking-tight text-(--text-main)">re</span>
          <span className="w-2.5 h-2.5 rounded-full bg-(--accent-main,var(--color-primary,#4C8DFF)) mt-2" />
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary mb-3">
          Friend Invite
        </span>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2 text-(--text-main)">
          Join on Retop Friends
        </h1>

        <p className="text-(--text-muted) text-sm md:text-base leading-relaxed mb-6 font-medium">
          Open this invite in Retop to connect your timetable and compare free slots.
        </p>

        {copied && (
          <div className="w-full mb-6 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
            Invite link copied to clipboard for Retop!
          </div>
        )}

        {redirecting && (
          <p className="text-xs text-primary font-medium animate-pulse mb-4">
            Opening Retop or redirecting to Google Play...
          </p>
        )}

        <div className="w-full flex flex-col gap-3">
          <a
            href={appSchemeUrl}
            className="w-full py-3.5 px-6 rounded-2xl bg-(--accent-main,var(--color-primary,#4C8DFF)) hover:opacity-95 text-white font-bold text-base flex items-center justify-center transition-all shadow-lg shadow-primary/25 active:scale-[0.98]"
          >
            Open Retop App
          </a>

          <a
            href={playStoreWithReferrer}
            className="w-full py-3 px-6 rounded-2xl bg-white/10 dark:bg-white/5 hover:bg-white/20 border border-white/20 dark:border-white/10 text-(--text-main) font-semibold text-sm flex items-center justify-center transition-all active:scale-[0.98]"
          >
            Get Retop on Google Play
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

export default function FriendsImportPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full h-dvh flex items-center justify-center text-sm font-medium text-muted">
          Loading invite...
        </div>
      }
    >
      <FriendsImportContent />
    </Suspense>
  );
}
