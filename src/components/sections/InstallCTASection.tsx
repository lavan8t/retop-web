"use client";

import { Check } from "@nine-thirty-five/material-symbols-react/rounded/700/filled";
import { ChromeIcon, FirefoxIcon } from "@/components/icons/BrowserIcons";
import { useBrowserDetection } from "@/hooks/useBrowserDetection";
import { useExtensionDetection } from "@/hooks/useExtensionDetection";
import { installCtaCopy } from "@/content/copy";
import { CHROME_STORE_URL, FIREFOX_ADDON_URL } from "@/lib/constants";

interface InstallCTASectionProps {
  chromeStoreUrl?: string;
  firefoxAddonUrl?: string;
}

export default function InstallCTASection({
  chromeStoreUrl = CHROME_STORE_URL,
  firefoxAddonUrl = FIREFOX_ADDON_URL,
}: InstallCTASectionProps) {
  const { browserName, isFirefox } = useBrowserDetection();
  const isExtInstalled = useExtensionDetection();

  const primaryUrl = isFirefox ? firefoxAddonUrl : chromeStoreUrl;
  const primaryLabel = isFirefox
    ? installCtaCopy.ctaInstallFirefox
    : browserName && ["Edge", "Brave", "Opera", "Vivaldi"].includes(browserName)
    ? `Add to ${browserName}`
    : installCtaCopy.ctaInstallChrome;

  const secondaryUrl = isFirefox ? chromeStoreUrl : firefoxAddonUrl;
  const secondaryLabel = isFirefox ? installCtaCopy.ctaInstallChrome : installCtaCopy.ctaInstallFirefox;

  return (
    <section className="relative w-full max-w-6xl px-4 sm:px-6 md:px-12 mx-auto pt-12 pb-20 md:pb-28 z-20">
      <div className="border-t border-white/10 pt-12 grid grid-cols-1 lg:grid-cols-2 items-start gap-10 lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <h2 className="font-title-base text-3xl sm:text-4xl md:text-5xl text-(--text-main) leading-tight">
            {installCtaCopy.headingLine1}
            <br />
            <span className="text-(--accent)">{installCtaCopy.headingLine2}</span>
          </h2>

          {isExtInstalled ? (
            <a
              href="/u/0/home"
              id="bottom-cta"
              className="inline-flex items-center justify-center bg-(--accent) text-(--on-accent) px-7 py-3 rounded-full hover:opacity-90 transition text-sm"
            >
              <span
                style={{
                  fontVariationSettings:
                    '"wdth" 125, "wght" 900, "slnt" -10, "ROND" 100',
                }}
              >
                {installCtaCopy.ctaOpen}
              </span>
            </a>
          ) : (
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <a
                href={primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="bottom-cta"
                className="flex items-center justify-center gap-2 bg-(--accent) text-(--on-accent) px-6 py-3 rounded-full font-bold text-sm hover:opacity-90 transition w-full sm:w-auto"
              >
                {isFirefox ? <FirefoxIcon className="w-4 h-4 shrink-0" /> : <ChromeIcon className="w-4 h-4 shrink-0" />}
                <span>{primaryLabel}</span>
              </a>
              <a
                href={secondaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-white/20 text-(--text-main) hover:border-(--accent) px-6 py-3 rounded-full font-bold text-sm transition w-full sm:w-auto"
              >
                {isFirefox ? <ChromeIcon className="w-4 h-4 shrink-0" /> : <FirefoxIcon className="w-4 h-4 shrink-0" />}
                <span>{secondaryLabel}</span>
              </a>
            </div>
          )}
        </div>

        {/* Clean hairline-divided feature list (zero bento slop) */}
        <ul className="flex flex-col divide-y divide-white/10 w-full">
          {installCtaCopy.checklist.map((item) => (
            <li key={item} className="flex items-center gap-3 py-3.5 first:pt-0 text-sm sm:text-base text-(--text-main)">
              <Check className="w-4 h-4 shrink-0 text-(--accent)" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
