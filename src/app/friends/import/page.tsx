"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "material/react";
import {
  Check,
  Groups,
} from "@nine-thirty-five/material-symbols-react/rounded/700/filled";
import { PlayStoreIcon } from "@/components/icons/BrowserIcons";
import { PLAY_STORE_PACKAGE, PLAY_STORE_URL } from "@/lib/constants";

function FriendsImportContent() {
  const searchParams = useSearchParams();
  const d = searchParams.get("d") || "";
  const [copied, setCopied] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const encoded = encodeURIComponent(d);
  const pathWithQuery = d ? `friends/import?d=${encoded}` : "friends";
  const referrerParam = encodeURIComponent(d ? `friends/import?d=${d}` : "friends");
  const playStoreWithReferrer = `${PLAY_STORE_URL}&referrer=${referrerParam}`;
  const appIntentUrl = `intent://getretop.web.app/${pathWithQuery}#Intent;scheme=https;package=${PLAY_STORE_PACKAGE};end`;
  const appSchemeUrl = `retop://${pathWithQuery}`;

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

      return () => {
        clearTimeout(fallbackTimer);
        if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      };
    }

    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, [appIntentUrl, playStoreWithReferrer]);

  const copyToClipboard = () => {
    if (typeof window === "undefined" || !navigator.clipboard) return;
    navigator.clipboard
      .writeText(window.location.href)
      .then(() => {
        setCopied(true);
        if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
        copyTimerRef.current = setTimeout(() => setCopied(false), 3000);
      })
      .catch(() => {});
  };

  return (
    <main
      id="main-content"
      className="relative w-full min-h-dvh flex flex-col items-center justify-center px-4 py-10 text-(--text-main)"
    >
      <div
        className="fixed inset-0 w-full h-lvh -z-50 pointer-events-none"
        style={{ background: "var(--retop-gradient)" }}
      />

      <article className="relative w-full max-w-md rounded-3xl bg-(--bg-card) p-6 sm:p-8 flex flex-col items-center text-center gap-5">
        <div className="flex flex-col items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-(--mtrl-sys-color-primary-container) text-(--mtrl-sys-color-on-primary-container) flex items-center justify-center">
            <Groups className="w-7 h-7" />
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-(--mtrl-sys-color-primary-container) text-(--mtrl-sys-color-on-primary-container)">
            Friend invite
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="font-title-base text-2xl sm:text-3xl text-(--text-main) leading-tight">
            Join on Friends
          </h1>
          <p className="text-(--text-muted) text-sm sm:text-base leading-relaxed">
            Add this friend in retop to share timetables, see who is free, and spot campus venues.
          </p>
        </div>

        {copied && (
          <div
            className="w-full px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium flex items-center justify-center gap-2"
            style={{
              backgroundColor: "var(--mtrl-sys-color-primary-container)",
              color: "var(--mtrl-sys-color-on-primary-container)",
            }}
          >
            <Check className="w-4 h-4 shrink-0" />
            <span>Invite link copied — open retop to add.</span>
          </div>
        )}

        {redirecting && (
          <p className="text-xs text-(--text-muted) font-medium">
            Opening retop, or taking you to Google Play…
          </p>
        )}

        <div className="w-full flex flex-col gap-2.5 items-center pt-1">
          <a
            href={appSchemeUrl}
            className="w-full py-3.5 px-6 rounded-full bg-(--accent) text-(--on-accent) hover:opacity-90 font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-opacity"
          >
            Open retop app
          </a>

          <a
            href={playStoreWithReferrer}
            className="w-full py-3 px-6 rounded-full bg-(--mtrl-sys-color-secondary-container) text-(--mtrl-sys-color-on-secondary-container) hover:opacity-90 font-semibold text-sm flex items-center justify-center gap-2.5 transition-opacity"
          >
            <PlayStoreIcon className="w-4 h-4 shrink-0" />
            Get it on Google Play
          </a>

          <Button
            variant="text"
            label={copied ? "Link copied" : "Copy invite link"}
            onClick={copyToClipboard}
          />
        </div>

        {!d && (
          <p className="text-xs text-(--text-muted) leading-relaxed">
            No invite payload attached. Ask your friend to share their QR or link from Friends in retop.
          </p>
        )}
      </article>
    </main>
  );
}

export default function FriendsImportPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-dvh flex items-center justify-center text-sm font-medium text-(--text-muted)">
          Loading invite…
        </div>
      }
    >
      <FriendsImportContent />
    </Suspense>
  );
}
