"use client";

import React from "react";

export interface DashboardMockupProps {
  className?: string;
  showDeviceFrame?: boolean;
  mode?: "auto" | "mobile" | "desktop";
}

function PhoneShot({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[2rem] border border-white/15 bg-black shadow-2xl ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="w-full h-auto block select-none pointer-events-none"
      />
    </div>
  );
}

/**
 * Displays real screenshots captured from the Retop Android app (zero PII).
 * Mobile shows the Home screen; desktop showcases Calendar, Home, and Timeline.
 */
export const DashboardMockup: React.FC<DashboardMockupProps> = ({
  className = "",
}) => {
  return (
    <div className={`w-full flex items-center justify-center ${className}`}>
      {/* Mobile: single real Home screenshot */}
      <div className="block md:hidden w-full max-w-[290px]">
        <PhoneShot
          src="/screenshots/app-home.webp"
          alt="retop Android app home screen showing upcoming exam and timeline"
          priority
        />
      </div>

      {/* Desktop: real 3-screen showcase */}
      <div className="hidden md:flex items-center justify-center gap-6 lg:gap-8 w-full max-w-5xl py-2">
        <PhoneShot
          src="/screenshots/app-calendar.webp"
          alt="retop Android academic calendar view"
          className="w-[240px] lg:w-[270px] opacity-90 translate-y-6"
        />
        <PhoneShot
          src="/screenshots/app-home.webp"
          alt="retop Android app home screen showing upcoming exam and timeline"
          className="w-[270px] lg:w-[310px] z-10 ring-1 ring-white/10"
          priority
        />
        <PhoneShot
          src="/screenshots/app-timeline.webp"
          alt="retop Android daily classes and assignments timeline"
          className="w-[240px] lg:w-[270px] opacity-90 translate-y-6"
        />
      </div>
    </div>
  );
};

export default DashboardMockup;
