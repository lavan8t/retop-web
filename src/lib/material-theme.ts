import { createScheme, applyScheme, tonalSpot } from "material/theme";

export type ThemeMode = "light" | "dark" | "amoled";

let currentSourceHex = "#d95a00";
let currentMode: ThemeMode = "dark";

/**
 * Updates the <meta name="theme-color"> on Android to match the bottommost
 * color of the background in the gradient (--retop-gradient-end).
 */
export function updateAndroidThemeColor() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (!/Android/i.test(navigator.userAgent)) return;

  const update = () => {
    const probe = document.createElement("div");
    probe.style.cssText =
      "position:fixed;visibility:hidden;pointer-events:none;background-color:var(--retop-gradient-end);";
    document.documentElement.appendChild(probe);
    const computedColor = getComputedStyle(probe).backgroundColor;
    document.documentElement.removeChild(probe);

    if (computedColor) {
      let meta = document.querySelector('meta[name="theme-color"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "theme-color");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", computedColor);
    }
  };

  if (typeof requestAnimationFrame !== "undefined") {
    requestAnimationFrame(update);
  } else {
    update();
  }
}

/**
 * Applies a Material Design 3 theme based on a hex source color and mode,
 * writing `--mtrl-sys-color-*` tokens onto the root element.
 */
export function applyMaterialTheme(
  hexColor?: string,
  mode?: ThemeMode,
) {
  if (hexColor && hexColor.startsWith("#") && (hexColor.length === 7 || hexColor.length === 4)) {
    currentSourceHex = hexColor;
  }
  if (mode) {
    currentMode = mode;
  }

  if (typeof document === "undefined") return;

  const isDark = currentMode !== "light";
  const root = document.documentElement;
  const scheme = createScheme(currentSourceHex, {
    variant: tonalSpot,
    mode: isDark ? "dark" : "light",
  });

  applyScheme(scheme, root, { prefix: "mtrl" });

  root.setAttribute("data-theme", currentMode);
  root.setAttribute("data-theme-mode", isDark ? "dark" : "light");
  root.classList.toggle("dark-theme", isDark);

  // Override surfaces for AMOLED to pure black
  if (currentMode === "amoled") {
    root.style.setProperty("--mtrl-sys-color-background", "#000000");
    root.style.setProperty("--mtrl-sys-color-surface", "#000000");
    root.style.setProperty("--mtrl-sys-color-surface-container", "#0a0a0a");
    root.style.setProperty("--mtrl-sys-color-surface-container-high", "#0f0f0f");
    root.style.setProperty("--mtrl-sys-color-surface-container-highest", "#141414");
    root.style.setProperty("--mtrl-sys-color-surface-container-low", "#050505");
    root.style.setProperty("--mtrl-sys-color-surface-container-lowest", "#000000");
  }

  // Update Android theme color to match the bottommost gradient background color
  updateAndroidThemeColor();
}

export function getCurrentSourceHex() {
  return currentSourceHex;
}

export function getCurrentMode() {
  return currentMode;
}
