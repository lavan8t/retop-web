"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Favorite } from "@nine-thirty-five/material-symbols-react/rounded/700/filled";
import { ChromeIcon, FirefoxIcon, GitHubIcon } from "@/components/icons/BrowserIcons";
import { useBrowserDetection } from "@/hooks/useBrowserDetection";
import { useExtensionDetection } from "@/hooks/useExtensionDetection";
import { footerCopy, navbarCopy } from "@/content/copy";
import { CHROME_STORE_URL, FIREFOX_ADDON_URL, GITHUB_URL } from "@/lib/constants";

gsap.registerPlugin(useGSAP);

interface NavbarProps {
  chromeStoreUrl?: string;
  firefoxAddonUrl?: string;
  animate?: boolean;
}

export default function Navbar({
  chromeStoreUrl = CHROME_STORE_URL,
  firefoxAddonUrl = FIREFOX_ADDON_URL,
}: NavbarProps) {
  const navRef = useRef<HTMLElement>(null);
  const { isFirefox, storeUrl } = useBrowserDetection();
  const isExtInstalled = useExtensionDetection();

  const installHref = isFirefox ? firefoxAddonUrl : (storeUrl || chromeStoreUrl);

  return (
    <nav
      ref={navRef}
      className="nav-gradient fixed top-0 left-0 w-full z-50 px-4 sm:px-6 md:px-12 pt-4 sm:pt-6 pb-8 sm:pb-12 flex justify-between items-center pointer-events-none"
    >
      {/* Logo */}
      <Link
        href="/"
        className="group inline-flex items-baseline text-2xl sm:text-3xl text-(--text-main) pointer-events-auto lowercase select-none cursor-pointer shrink-0 leading-none"
        style={{
          fontVariationSettings:
            '"wdth" 125, "wght" 900, "GRAD" 100, "ROND" 100, "slnt" -10',
        }}
      >
        <span>re</span>
        <span className="relative inline-flex items-center justify-center w-[0.25em] h-[0.25em] bg-(--text-main) rounded-full ml-[0.04em] group-hover:w-[0.62em] group-hover:h-[0.62em] group-hover:ml-[0.08em] transition-all duration-150 ease-out">
          <Favorite className="text-(--bg-surface) w-[0.42em] h-[0.42em] scale-0 group-hover:scale-100 transition-transform duration-150 ease-out absolute" />
        </span>
      </Link>

      {/* Links + optional Go to retop */}
      <div className="flex items-center gap-3 sm:gap-4 md:gap-5 pointer-events-auto shrink-0">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={navbarCopy.githubAria}
          className="flex items-center gap-1.5 text-(--text-muted) hover:text-(--text-main) font-bold text-xs sm:text-sm transition-colors duration-150 whitespace-nowrap"
        >
          <GitHubIcon className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">{footerCopy.githubLink}</span>
        </a>

        <a
          href={installHref}
          target="_blank"
          rel="noopener noreferrer"
          id={isExtInstalled ? undefined : "nav-cta"}
          className={
            isExtInstalled
              ? "flex items-center gap-1.5 text-(--text-muted) hover:text-(--text-main) font-bold text-xs sm:text-sm transition-colors duration-150 whitespace-nowrap"
              : "flex items-center gap-1.5 sm:gap-2 bg-(--accent) text-(--on-accent) px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full font-bold text-xs sm:text-sm hover:opacity-90 transition-all duration-150 ease-out whitespace-nowrap"
          }
        >
          {isFirefox ? (
            <FirefoxIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          ) : (
            <ChromeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          )}
          <span className="mt-0.5 whitespace-nowrap">
            {isFirefox ? (
              <>
                Firefox<span className="hidden sm:inline"> Add-ons</span>
              </>
            ) : (
              <>
                Chrome<span className="hidden sm:inline"> Web Store</span>
              </>
            )}
          </span>
        </a>

        {isExtInstalled && (
          <a
            href="/u/0/home"
            id="nav-cta"
            className="flex items-center bg-(--accent) text-(--on-accent) px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full hover:opacity-90 transition-all duration-150 ease-out text-xs sm:text-sm whitespace-nowrap"
          >
            <span style={{ fontVariationSettings: '"wdth" 125, "wght" 900, "slnt" -10, "ROND" 100' }}>
              {navbarCopy.openApp}
            </span>
          </a>
        )}
      </div>
    </nav>
  );
}
