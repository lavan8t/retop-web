"use client";

import { Person } from "@nine-thirty-five/material-symbols-react/rounded/700/filled";
import { socialCopy } from "@/content/copy";

export default function SocialSection() {
  return (
    <section
      className="relative w-full max-w-6xl px-4 sm:px-6 md:px-12 py-16 md:py-32 z-20"
    >
      <div className="social-content flex flex-col items-center text-center gap-8 sm:gap-10">
        <div className="flex flex-col items-center gap-4">
          <h2 className="font-title-base text-3xl sm:text-4xl md:text-5xl text-(--text-main) leading-none max-w-3xl">
            {socialCopy.heading}
          </h2>
          <p className="text-(--text-muted) text-base sm:text-lg leading-relaxed font-medium max-w-xl">
            {socialCopy.description}
          </p>
        </div>

        {/* Review */}
        <article className="bg-(--bg-card) rounded-3xl p-6 sm:p-8 max-w-xl text-left w-full flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-(--mtrl-sys-color-primary-container) text-(--mtrl-sys-color-on-primary-container) flex items-center justify-center shrink-0">
              <Person className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex flex-col">
              <span className="text-sm sm:text-base text-(--text-main) font-bold leading-snug truncate">
                {socialCopy.quoteAuthor}
              </span>
              <span className="text-xs sm:text-sm text-(--text-muted) leading-snug truncate">
                {socialCopy.quoteContext}
              </span>
            </div>
          </div>
          <p className="text-(--text-main) text-base sm:text-lg md:text-xl font-medium leading-relaxed">
            {socialCopy.quote}
          </p>
        </article>
      </div>
    </section>
  );
}
