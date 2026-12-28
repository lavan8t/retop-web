"use client";

import { useEffect } from "react";
import Image from "next/image";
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

        <div className="rounded-2xl bg-white p-3 mb-6">
          <Image
            src="/assets/get-app-qr.svg"
            alt="QR code to get the retop Android app"
            width={148}
            height={148}
            className="block w-[148px] h-[148px]"
            priority
          />
        </div>

        <a
          href={PLAY_STORE_URL}
          className="w-full py-3.5 px-6 rounded-2xl bg-(--accent-main,var(--color-primary,#4C8DFF)) hover:opacity-95 text-white font-bold text-base flex items-center justify-center gap-3 transition-all shadow-lg shadow-primary/25 active:scale-[0.98]"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3.609 1.814L13.792 12 3.61 22.186c-.198-.198-.31-.476-.31-.786V2.6c0-.31.112-.588.31-.786zm11.306 11.307l2.253 2.253-11.897 6.84 9.644-9.093zm0-2.242L5.271 1.786l11.897 6.84-2.253 2.253zm1.121 1.121l3.527 2.029c.725.417.725 1.096 0 1.513l-3.527 2.029-2.002-2.002 2.002-2.002z" />
          </svg>
          Get it on Google Play
        </a>

        <p className="mt-4 text-xs text-(--text-muted)">
          Android only for now.
        </p>
      </div>
    </main>
  );
}
