export const CHROME_STORE_URL =
  "https://chromewebstore.google.com/detail/retop/algmeibfbkahhjjgfkiifdnfcoomiigc";

export const FIREFOX_ADDON_URL =
  "https://addons.mozilla.org/en-US/firefox/addon/retop/";

export const GITHUB_URL = "https://github.com/lavan8t/retop";

export const PLAY_STORE_PACKAGE = "com.kd.retop";

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.kd.retop";

/** Stable retop endpoint the app QR points at. */
export const APP_GET_URL = "https://getretop.web.app/get/";

/** Open the installed Android app, falling back to the Play Store listing. */
export const APP_INTENT_URL = `intent://getretop.web.app/get#Intent;scheme=https;package=${PLAY_STORE_PACKAGE};end`;
