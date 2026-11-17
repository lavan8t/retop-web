"use client";

import { useEffect, useState } from "react";
import { CHROME_STORE_URL, FIREFOX_ADDON_URL } from "@/lib/constants";

interface WindowWithChrome extends Window {
  chrome?: unknown;
}

interface NavigatorWithBrave extends Navigator {
  brave?: {
    isBrave?: () => Promise<boolean>;
  };
}

export function useBrowserDetection() {
  // Default to true/Chrome during SSR to prevent hydration mismatch
  const [browserName, setBrowserName] = useState<string>("Chrome");
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [isFirefox, setIsFirefox] = useState<boolean>(false);
  const [storeUrl, setStoreUrl] = useState<string>(CHROME_STORE_URL);

  useEffect(() => {
    const checkBrowser = async () => {
      const userAgent = navigator.userAgent;
      const isChromium = !!(window as unknown as WindowWithChrome).chrome;
      
      let name = "Chrome";
      let supported = true;
      let firefox = false;
      let url = CHROME_STORE_URL;

      // Brave specifically hides its user agent to prevent fingerprinting.
      // The only official way to detect Brave is via the async navigator.brave API.
      let isBrave = false;
      const nav = navigator as NavigatorWithBrave;
      if (nav.brave && typeof nav.brave.isBrave === "function") {
        try {
          isBrave = await nav.brave.isBrave();
        } catch (e) {
          console.error(e);
        }
      }

      if (isBrave) {
        name = "Brave";
        url = CHROME_STORE_URL;
      } else if (userAgent.match(/Edg/i)) {
        name = "Edge";
        url = CHROME_STORE_URL;
      } else if (userAgent.match(/OPR/i) || userAgent.match(/Opera/i)) {
        name = "Opera";
        url = CHROME_STORE_URL;
      } else if (userAgent.match(/Vivaldi/i)) {
        name = "Vivaldi";
        url = CHROME_STORE_URL;
      } else if (userAgent.match(/Firefox|FxiOS/i)) {
        name = "Firefox";
        firefox = true;
        url = FIREFOX_ADDON_URL;
        supported = true;
      } else if (userAgent.match(/Chrome/i) || isChromium) {
        name = "Chrome";
        url = CHROME_STORE_URL;
        supported = true;
      } else {
        // Safari, mobile WebKit, etc.
        supported = false;
        url = CHROME_STORE_URL;
      }

      setBrowserName(name);
      setIsSupported(supported);
      setIsFirefox(firefox);
      setStoreUrl(url);
    };

    checkBrowser();
  }, []);

  return { browserName, isSupported, isFirefox, storeUrl };
}
