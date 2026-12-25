"use client";

import { omniboxCopy } from "@/content/copy";

export default function OmniboxSection() {
  return (
    <section className="relative w-full max-w-6xl px-4 sm:px-6 md:px-12 py-16 md:py-24 z-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start border-t border-white/10 pt-12">
        <div className="flex flex-col gap-4">
          <h2 className="font-title-base text-3xl sm:text-4xl md:text-5xl text-(--text-main) leading-tight">
            {omniboxCopy.heading}
          </h2>
          <p className="text-(--text-muted) text-base leading-relaxed max-w-md">
            {omniboxCopy.descriptionPrefix}{" "}
            <kbd className="border border-(--accent) text-(--accent) px-2 py-0.5 rounded text-xs font-semibold">
              {omniboxCopy.keyName}
            </kbd>{" "}
            {omniboxCopy.descriptionSuffix}
          </p>
        </div>

        <div className="flex flex-col divide-y divide-white/10">
          {omniboxCopy.items.map((item) => (
            <div key={item.id} className="py-4 first:pt-0 flex flex-col gap-1.5">
              <h3 className="text-(--text-main) text-sm font-semibold">
                {item.title}
              </h3>
              <p className="text-(--text-muted) text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
