"use client";

import { calendarCopy } from "@/content/copy";

export default function CalendarSection() {
  return (
    <section className="relative w-full max-w-6xl px-4 sm:px-6 md:px-12 py-16 md:py-24 z-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="flex justify-center">
          <div className="w-full max-w-[280px] sm:max-w-[300px] overflow-hidden rounded-2xl border border-white/12 bg-black">
            <img
              src="/screenshots/app-calendar.webp"
              alt="retop academic calendar screenshot"
              loading="lazy"
              decoding="async"
              className="w-full h-auto block"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="font-title-base text-3xl sm:text-4xl md:text-5xl text-(--text-main) leading-tight">
            {calendarCopy.heading}
          </h2>
          <div className="flex flex-col divide-y divide-white/10">
            {calendarCopy.items.map((item) => (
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
      </div>
    </section>
  );
}
