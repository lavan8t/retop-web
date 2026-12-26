"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { privacyCopy } from "@/content/copy";
import { CHROME_STORE_URL, FIREFOX_ADDON_URL } from "@/lib/constants";

export default function PrivacyPage() {
  useEffect(() => {
    document.title = "Privacy Policy - retop";
  }, []);
  return (
    <main id="main-content" className="relative w-full flex flex-col items-center">
      <div
        className="fixed inset-0 w-full h-dvh -z-50 pointer-events-none"
        style={{ background: "var(--retop-gradient)" }}
      />
      <Navbar chromeStoreUrl={CHROME_STORE_URL} firefoxAddonUrl={FIREFOX_ADDON_URL} animate={false} />

      <section className="relative w-full max-w-3xl px-6 md:px-12 pt-48 pb-32 z-20 flex flex-col gap-6 text-(--text-main)">
        <div>
          <h1 className="font-hero-base text-5xl md:text-6xl text-(--text-main) select-none leading-none mb-4"
              style={{ fontVariationSettings: '"wdth" 125, "wght" 800, "GRAD" 100, "ROND" 100, "slnt" -10' }}>
            {privacyCopy.title}
          </h1>
          <p className="text-(--text-muted) font-medium">{privacyCopy.lastUpdated}</p>
        </div>

        <div className="flex flex-col gap-6 mt-8">
          {privacyCopy.sections.map((section, idx) => (
            <div key={section.title} className={idx > 0 ? "mt-4" : ""}>
              <h3 className="font-title-base text-2xl text-(--text-main)">{section.title}</h3>
              {section.paragraphs ? (
                section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx} className="text-(--text-muted) font-medium leading-relaxed mt-2">
                    {para}
                  </p>
                ))
              ) : section.body ? (
                <p className="text-(--text-muted) font-medium leading-relaxed mt-2 whitespace-pre-line">
                  {section.body}
                </p>
              ) : null}
              {section.items && (
                <ul className="list-disc pl-6 flex flex-col gap-2 text-(--text-muted) font-medium leading-relaxed mt-3">
                  {section.items.map((item, itemIdx) => (
                    <li key={itemIdx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <Footer chromeStoreUrl={CHROME_STORE_URL} firefoxAddonUrl={FIREFOX_ADDON_URL} />
    </main>
  );
}
