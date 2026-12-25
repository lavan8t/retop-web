"use client";

import React from "react";

export interface DashboardMockupProps {
  className?: string;
  showDeviceFrame?: boolean;
  mode?: "auto" | "mobile" | "desktop";
}

/**
 * Displays real latest screenshots — the browser extension on desktop
 * and the Android app on mobile. Zero dummy HTML mockups, zero PII.
 */
export const DashboardMockup: React.FC<DashboardMockupProps> = ({
  className = "",
  showDeviceFrame = true,
  mode = "auto",
}) => {
  const frameClass = showDeviceFrame
    ? "overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl"
    : "overflow-hidden bg-black w-full h-full";

  const showMobileOnly = mode === "mobile";
  const showDesktopOnly = mode === "desktop";

  return (
    <div className={`w-full flex items-center justify-center ${className}`}>
      {!showDesktopOnly && (
        <div
          className={`${showMobileOnly ? "block" : "block md:hidden"} w-full max-w-[290px] overflow-hidden rounded-[2rem] border border-white/15 bg-black shadow-2xl`}
        >
          <img
            src="/screenshots/app-home.webp"
            alt="retop Android app home screen"
            loading="eager"
            decoding="async"
            className="w-full h-auto block select-none pointer-events-none"
          />
        </div>
      )}

      {!showMobileOnly && (
        <div
          className={`${showDesktopOnly ? "block" : "hidden md:block"} w-full ${showDeviceFrame ? "max-w-5xl" : "h-full"} ${frameClass}`}
        >
          <img
            src="/screenshots/ext-dashboard.webp"
            alt="retop browser extension dashboard"
            loading="eager"
            decoding="async"
            className={`w-full ${showDeviceFrame ? "h-auto" : "h-full object-cover object-top"} block select-none pointer-events-none`}
          />
        </div>
      )}
    </div>
  );
};

export default DashboardMockup;
