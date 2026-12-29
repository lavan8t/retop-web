"use client";

const EXT_SHOTS = [
  { src: "/screenshots/ext-attendance.webp", label: "Attendance & skip margins" },
  { src: "/screenshots/ext-timetable.webp", label: "Weekly timetable" },
  { src: "/screenshots/ext-marks.webp", label: "Marks breakdown" },
];

const APP_SHOTS = [
  { src: "/screenshots/app-home.webp", label: "Home & live schedule" },
  { src: "/screenshots/app-calendar.webp", label: "Academic calendar" },
  { src: "/screenshots/app-timeline.webp", label: "Assignments & deadlines" },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-12 py-16 md:py-24 flex flex-col gap-12 z-20"
    >
      <div className="flex flex-col gap-2 max-w-xl">
        <h2 className="font-title-base text-3xl sm:text-4xl md:text-5xl text-(--text-main) leading-tight">
          One interface across browser and phone.
        </h2>
        <p className="text-(--text-muted) text-sm sm:text-base leading-relaxed">
          Real captures from the latest retop browser extension and Android app.
        </p>
      </div>

      {/* Browser extension */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-(--text-muted)">
          Browser extension
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {EXT_SHOTS.map((shot) => (
            <figure key={shot.src} className="flex flex-col gap-2">
              <div className="overflow-hidden rounded-lg border border-white/12 bg-black">
                <img
                  src={shot.src}
                  alt={shot.label}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
              <figcaption className="text-xs text-(--text-muted)">
                {shot.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Android app */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-(--text-muted)">
          Android app
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 max-w-3xl">
          {APP_SHOTS.map((shot) => (
            <figure key={shot.src} className="flex flex-col gap-2">
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-black">
                <img
                  src={shot.src}
                  alt={shot.label}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
              <figcaption className="text-xs text-(--text-muted)">
                {shot.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
