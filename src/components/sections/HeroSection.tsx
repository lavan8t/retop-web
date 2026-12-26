"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DashboardMockup } from "@/components/DashboardMockup";
import { ChromeIcon, FirefoxIcon } from "@/components/icons/BrowserIcons";
import { useBrowserDetection } from "@/hooks/useBrowserDetection";
import { useExtensionDetection } from "@/hooks/useExtensionDetection";
import { heroCopy } from "@/content/copy";
import { CHROME_STORE_URL, FIREFOX_ADDON_URL } from "@/lib/constants";

gsap.registerPlugin(useGSAP);

interface HeroSectionProps {
  chromeStoreUrl?: string;
  firefoxAddonUrl?: string;
}

export default function HeroSection({
  chromeStoreUrl = CHROME_STORE_URL,
  firefoxAddonUrl = FIREFOX_ADDON_URL,
}: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const subParaRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaSubtextRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);

  const { browserName, isSupported, isFirefox } = useBrowserDetection();
  const isExtInstalled = useExtensionDetection();

  const primaryUrl = isFirefox ? firefoxAddonUrl : chromeStoreUrl;
  const primaryLabel = isFirefox
    ? heroCopy.ctaInstallFirefox
    : browserName && ["Edge", "Brave", "Opera", "Vivaldi"].includes(browserName)
    ? `Add to ${browserName}`
    : heroCopy.ctaInstallChrome;

  const secondaryUrl = isFirefox ? chromeStoreUrl : firefoxAddonUrl;
  const secondaryLabel = isFirefox ? heroCopy.ctaInstallChrome : heroCopy.ctaInstallFirefox;

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(
          [logoRef.current, subtextRef.current, subParaRef.current, ctaRef.current, ctaSubtextRef.current, mockupRef.current].filter(Boolean),
          { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", clearProps: "transform,filter" },
        );
        return;
      }
      // Set initial font state
      gsap.set(logoRef.current, {
        "--wdth": 151,
        "--wght": 800,
      });

      const tl = gsap.timeline({ delay: 0.2 });

      // Animate retop logo first
      tl.fromTo(
        logoRef.current,
        { scale: 1.2, y: "100vh", filter: "blur(32px)", opacity: 0 },
        {
          scale: 1,
          y: 0,
          filter: "blur(0px)",
          opacity: 1,
          duration: 0.6,
          ease: "expo.out",
        },
      );

      // Then animate the rest staggered
      const elements = [
        subtextRef.current,
        subParaRef.current,
        ctaRef.current,
        ctaSubtextRef.current,
      ];

      tl.fromTo(
        elements,
        { y: "100vh", filter: "blur(32px)", opacity: 1 },
        {
          y: 0,
          filter: "blur(0px)",
          opacity: 1,
          duration: 0.4,
          ease: "power3.out",
          stagger: 0.08,
        },
        "-=0.45",
      );

      tl.fromTo(
        mockupRef.current,
        { y: "100vh", filter: "blur(32px)", opacity: 1 },
        {
          y: 0,
          filter: "blur(0px)",
          opacity: 1,
          duration: 0.3,
          ease: "power3.out",
        },
        "<0.32",
      );
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-dvh flex flex-col items-center justify-center px-4 sm:px-6 md:px-12 pt-28 md:pt-40 pb-16 z-20 gap-8 overflow-hidden"
    >
      <div className="flex flex-col items-center text-center max-w-4xl gap-6">
        <div className="group flex justify-center w-full pt-4 cursor-default">
          <h1
            ref={logoRef}
            className="opacity-0 font-hero-base text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-none text-(--text-main) select-none lowercase "
            style={{
              fontVariationSettings:
                '"wdth" var(--wdth, 151), "wght" var(--wght, 800), "GRAD" 100, "ROND" 100, "slnt" -10',
            }}
          >
            {heroCopy.title}
          </h1>
        </div>

        <div className="flex flex-col items-center gap-6">
          <p
            ref={subtextRef}
            className="opacity-0 text-xl sm:text-2xl md:text-3xl font-bold text-(--text-main) leading-tight max-w-2xl"
            style={{
              fontVariationSettings:
                '"wdth" var(--wdth, 151), "wght" var(--wght, 800), "GRAD" 100, "ROND" 0, "slnt" 0',
            }}
          >
            {heroCopy.headline}
          </p>
          <p
            ref={subParaRef}
            className="opacity-0 text-base md:text-lg text-(--text-muted) max-w-xl leading-relaxed font-medium"
          >
            {heroCopy.description}
          </p>

          <div
            ref={ctaRef}
            className="opacity-0 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-2 w-full max-w-xl"
          >
            {isExtInstalled ? (
              <a
                href="/u/0/home"
                id="hero-cta"
                className="flex items-center justify-center bg-(--accent) text-(--on-accent) px-6 sm:px-8 py-3.5 rounded-full hover:opacity-90 transition-all duration-150 ease-out max-w-full text-center"
              >
                <span className="text-base md:text-lg" style={{ fontVariationSettings: '"wdth" 125, "wght" 900, "slnt" -10, "ROND" 100' }}>{heroCopy.ctaOpen}</span>
              </a>
            ) : (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full">
                <a
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-cta"
                  className="flex items-center justify-center gap-2.5 bg-(--accent) text-(--on-accent) px-6 sm:px-8 py-3.5 rounded-full font-bold text-base md:text-lg hover:opacity-90 transition-all duration-150 ease-out w-full sm:w-auto text-center shadow-md cursor-pointer"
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
                  className="flex items-center justify-center gap-2.5 bg-(--bg-card) text-(--text-main) border border-(--border-subtle) hover:border-(--accent) px-6 sm:px-8 py-3.5 rounded-full font-bold text-base md:text-lg hover:opacity-90 transition-all duration-150 ease-out w-full sm:w-auto text-center cursor-pointer"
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
      </div>

      {/* Dashboard Mockup */}
      <div
        ref={mockupRef}
        className="opacity-0 relative w-full max-w-380 px-1 sm:px-6 md:px-8 pb-10 mx-auto mt-4 flex justify-center"
      >
          <DashboardMockup />
      </div>
    </section>
  );
}
