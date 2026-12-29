"use client";

import { useEffect } from "react";
import Image from "next/image";
import { PlayStoreIcon } from "@/components/icons/BrowserIcons";
import { APP_INTENT_URL, PLAY_STORE_URL } from "@/lib/constants";

export default function GetAppPage() {
  useEffect(() => {
    document.title = "Get the retop app";

    if (typeof navigator !== "undefined" && /android/i.test(navigator.userAgent)) {
      // Try the installed app first; Play Store is the only fallback for now.
      window.location.href = APP_INTENT_URL;
      const fallbackTimer = setTimeout(() => {
        window.location.href = PLAY_STORE_URL;
      }, 1400);

      return () => clearTimeout(fallbackTimer);
    }
  }, []);

  return (
    <main className="relative w-full min-h-dvh flex flex-col items-center justify-center p-6 text-(--text-main)">
      <div
        className="fixed inset-0 w-full h-dvh -z-50 pointer-events-none"
        style={{ background: "var(--retop-gradient)" }}
      />

      <div className="relative w-full max-w-md bg-white/10 dark:bg-black/30 backdrop-blur-2xl border border-white/20 dark:border-white/10 rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl">
        <div className="flex items-center gap-1 mb-6">
          <span className="font-bold text-3xl tracking-tight text-(--text-main)">
            re
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-(--accent-main,var(--color-primary,#4C8DFF)) mt-2" />
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary mb-3">
          Android app
        </span>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2 text-(--text-main)">
          Get the retop app
        </h1>

        <p className="text-(--text-muted) text-sm md:text-base leading-relaxed mb-6 font-medium">
          Timetable, attendance, marks and campus tools in your pocket. Scan the
          code with your phone, or open the listing below.
        </p>

        <div className="mb-6">
          <Image
            src="/assets/get-app-qr.png"
            alt="QR code to get the retop Android app"
            width={180}
            height={180}
            className="qr-themed block w-[180px] h-[180px] [image-rendering:pixelated]"
            priority
          />
        </div>

        <a
          href={PLAY_STORE_URL}
          className="w-full py-3.5 px-6 rounded-2xl bg-(--accent) hover:opacity-95 text-(--on-accent) font-bold text-base flex items-center justify-center gap-3 transition-all shadow-lg active:scale-[0.98]"
        >
          <PlayStoreIcon className="w-5 h-5 shrink-0" />
          Get it on Google Play
        </a>

        <p className="mt-4 text-xs text-(--text-muted)">
          Android only for now.
        </p>
      </div>
    </main>
  );
}
