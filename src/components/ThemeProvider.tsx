"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { configureHTML } from "material";
import "material/styles/base";
import "material/elements/css/button";
import "material/elements/css/button-group";
import "material/elements/css/icon-button";
import "material/elements/css/radios";
import "material/elements/css/text-field";
import { applyMaterialTheme, type ThemeMode } from "@/lib/material-theme";

// Strict HTML sanitizer for material icon/HTML slots (static SVGs / plain text only).
configureHTML({
  sanitize(markup: string) {
    const trimmed = markup.trim();
    if (!trimmed.startsWith("<svg")) {
      return trimmed
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
    }
    return trimmed
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
      .replace(/javascript:/gi, "");
  },
});

interface ThemeContextType {
  themeMode: ThemeMode;
  accentHex: string;
  accentName: string;
  isRandom: boolean;
  setThemeMode: (mode: ThemeMode, event?: React.MouseEvent) => void;
  setAccent: (name: string, hex: string, event?: React.MouseEvent) => void;
  setRandomAccent: (event?: React.MouseEvent) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  themeMode: "dark",
  accentHex: "#d95a00",
  accentName: "Orange",
  isRandom: false,
  setThemeMode: () => {},
  setAccent: () => {},
  setRandomAccent: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>("dark");
  const [accentHex, setAccentHex] = useState("#d95a00");
  const [accentName, setAccentName] = useState("Orange");
  const [isRandom, setIsRandom] = useState(false);

  // Extension accent → hex mapping (mirrors settings-store.ts MATERIAL_ACCENTS)
  const EXT_ACCENT_MAP: Record<string, string> = {
    grey: "#71717a", red: "#ef4444", orange: "#f97316",
    yellow: "#eab308", green: "#22c55e", cyan: "#06b6d4",
    sky: "#0ea5e9", blue: "#3b82f6", indigo: "#6366f1",
    purple: "#a855f7", pink: "#ec4899", lime: "#84cc16",
    monochrome: "#71717a",
  };

  // Initialize theme (ext settings if available, else orange default)
  useEffect(() => {
    let hex = "#d95a00";
    let mode: ThemeMode = "dark";

    try {
      const raw = localStorage.getItem("retop-settings");
      if (raw) {
        const parsed = JSON.parse(raw);
        const s = parsed.state?.settings || parsed;
        if (typeof s?.accentHex === "string" && /^#[0-9a-f]{6}$/i.test(s.accentHex)) {
          hex = s.accentHex;
          setAccentHex(hex);
          if (typeof s.accentName === "string" && s.accentName) setAccentName(s.accentName);
          if (typeof s.accentColor === "string" && s.accentColor && !s.accentName) {
            setAccentName(s.accentColor.charAt(0).toUpperCase() + s.accentColor.slice(1));
          }
        } else if (typeof s?.accentColor === "string" && Object.hasOwn(EXT_ACCENT_MAP, s.accentColor)) {
          hex = EXT_ACCENT_MAP[s.accentColor];
          setAccentHex(hex);
          setAccentName(s.accentColor.charAt(0).toUpperCase() + s.accentColor.slice(1));
        }
        if (s?.themeMode === "light" || s?.themeMode === "dark" || s?.themeMode === "amoled") {
          mode = s.themeMode;
          setThemeModeState(mode);
        }
      }
    } catch {}

    applyMaterialTheme(hex, mode);
  }, []);

  const persistSettings = useCallback((patch: Record<string, string>) => {
    try {
      const raw = localStorage.getItem("retop-settings");
      const parsed = raw ? JSON.parse(raw) : {};
      const base = parsed && typeof parsed === "object" ? parsed : {};
      const prevSettings =
        base.state?.settings && typeof base.state.settings === "object"
          ? base.state.settings
          : base && typeof base === "object"
            ? base
            : {};
      localStorage.setItem(
        "retop-settings",
        JSON.stringify({
          ...base,
          state: { ...base.state, settings: { ...prevSettings, ...patch } },
        }),
      );
    } catch {}
  }, []);

  const setThemeMode = useCallback((mode: ThemeMode, event?: React.MouseEvent) => {
    setThemeModeState(mode);
    persistSettings({ themeMode: mode });
    applyMaterialTheme(undefined, mode);
  }, [persistSettings]);

  const setAccent = useCallback((name: string, hex: string, event?: React.MouseEvent) => {
    setIsRandom(false);
    setAccentName(name);
    setAccentHex(hex);
    persistSettings({ accentColor: name.toLowerCase(), accentName: name, accentHex: hex });
    applyMaterialTheme(hex);
  }, [persistSettings]);

  const setRandomAccent = useCallback((event?: React.MouseEvent) => {
    const randomHues = ["#2563eb", "#9333ea", "#ec4899", "#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4"];
    const hex = randomHues[Math.floor(Math.random() * randomHues.length)];
    setIsRandom(true);
    setAccentName("Random");
    setAccentHex(hex);
    persistSettings({ accentColor: "random", accentName: "Random", accentHex: hex });
    applyMaterialTheme(hex);
  }, [persistSettings]);

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        accentHex,
        accentName,
        isRandom,
        setThemeMode,
        setAccent,
        setRandomAccent,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
