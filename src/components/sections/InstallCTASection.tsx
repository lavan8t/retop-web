"use client";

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
  const { browserName, isSupported, isFirefox } = useBrowserDetection();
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
    <section className="relative w-full max-w-[95rem] px-4 sm:px-6 md:px-12 mx-auto pt-16 md:pt-24 pb-16 md:pb-32 flex flex-col items-center z-20 overflow-hidden">
      <div className="cta-content relative grid grid-cols-1 lg:grid-cols-2 items-center gap-10 sm:gap-16 max-w-7xl mx-auto w-full">
        {/* Left Column: Heading & CTA */}
        <div className="flex flex-col items-start text-left gap-6 sm:gap-8">
          <h2 className="font-title-base text-3xl sm:text-5xl md:text-6xl text-(--text-main) leading-none ">
            {installCtaCopy.headingLine1}
            <br />
            <span className="text-(--accent)">{installCtaCopy.headingLine2}</span>
          </h2>

          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-2 sm:mt-4 w-full">
            {isExtInstalled ? (
              <a
                href="/u/0/home"
                id="bottom-cta"
                className="flex items-center justify-center bg-(--accent) text-(--on-accent) px-6 sm:px-8 py-3.5 sm:py-4 rounded-full hover:opacity-90 transition-all duration-150 ease-out text-center max-w-full"
              >
                <span className="text-base sm:text-lg" style={{ fontVariationSettings: '"wdth" 125, "wght" 900, "slnt" -10, "ROND" 100' }}>{installCtaCopy.ctaOpen}</span>
              </a>
            ) : (
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full">
                <a
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="bottom-cta"
                  className="flex items-center justify-center gap-2.5 bg-(--accent) text-(--on-accent) px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:opacity-90 transition-all duration-150 ease-out text-center w-full sm:w-auto shadow-md cursor-pointer"
                >
                  {isFirefox ? (
                    <FirefoxIcon className="w-5 h-5 shrink-0" />
                  ) : (
                    <ChromeIcon className="w-5 h-5 shrink-0" />
                  )}
                  <span className="mt-0.5">{primaryLabel}</span>
                </a>
                <a
                  href={secondaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 bg-(--bg-card) text-(--text-main) border border-(--border-subtle) hover:border-(--accent) px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:opacity-90 transition-all duration-150 ease-out text-center w-full sm:w-auto cursor-pointer"
                >
                  {isFirefox ? (
                    <ChromeIcon className="w-5 h-5 shrink-0" />
                  ) : (
                    <FirefoxIcon className="w-5 h-5 shrink-0" />
                  )}
                  <span className="mt-0.5">{secondaryLabel}</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Bento Grid Features */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3 sm:gap-4 w-full">
          <div className="md:col-span-4 bg-(--bg-card) border border-(--border-subtle) p-4 sm:p-6 rounded-3xl sm:rounded-4xl flex items-center justify-center min-h-24 sm:min-h-30">
            <span className="text-base sm:text-lg md:text-xl text-(--text-main) text-center">
              {installCtaCopy.checklist[0]}
            </span>
          </div>
          <div className="md:col-span-2 bg-(--bg-card) border border-(--border-subtle) p-4 sm:p-6 rounded-3xl sm:rounded-4xl flex items-center justify-center min-h-24 sm:min-h-30">
            <span className="text-base sm:text-lg md:text-xl text-(--text-main) text-center">
              {installCtaCopy.checklist[1]}
            </span>
          </div>

          <div className="md:col-span-2 bg-(--bg-card) border border-(--border-subtle) p-4 sm:p-6 rounded-3xl sm:rounded-4xl flex items-center justify-center min-h-24 sm:min-h-30">
            <span className="text-base sm:text-lg md:text-xl text-(--text-main) text-center">
              {installCtaCopy.checklist[2]}
            </span>
          </div>
          <div className="md:col-span-4 bg-(--bg-card) border border-(--border-subtle) p-4 sm:p-6 rounded-3xl sm:rounded-4xl flex items-center justify-center min-h-24 sm:min-h-30">
            <span className="text-base sm:text-lg md:text-xl text-(--text-main) text-center">
              {installCtaCopy.checklist[3]}
            </span>
          </div>

          <div className="md:col-span-6 bg-(--bg-card) border border-(--border-subtle) p-4 sm:p-6 rounded-3xl sm:rounded-4xl flex items-center justify-center min-h-24 sm:min-h-30">
            <span className="text-base sm:text-lg md:text-xl text-(--text-main) text-center">
              {installCtaCopy.checklist[4]}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
