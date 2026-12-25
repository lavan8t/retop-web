"use client";

import { useTheme } from "@/components/ThemeProvider";
import {
  Check,
  DarkMode,
  WbSunny,
} from "@nine-thirty-five/material-symbols-react/rounded/700/filled";

// Same accent palette as the retop extension and Android app
const COLORS = [
  { id: "grey",   hex: "#71717a", label: "Monochrome" },
  { id: "red",    hex: "#ef4444", label: "Red" },
  { id: "orange", hex: "#f97316", label: "Orange" },
  { id: "yellow", hex: "#eab308", label: "Yellow" },
  { id: "green",  hex: "#22c55e", label: "Green" },
  { id: "blue",   hex: "#3b82f6", label: "Blue" },
  { id: "indigo", hex: "#6366f1", label: "Indigo" },
  { id: "purple", hex: "#a855f7", label: "Purple" },
  { id: "pink",   hex: "#ec4899", label: "Pink" },
  { id: "cyan",   hex: "#06b6d4", label: "Cyan" },
  { id: "lime",   hex: "#84cc16", label: "Lime" },
];

const THEME_OPTIONS = [
  { id: "light", label: "Light", Icon: WbSunny },
  { id: "dark",  label: "Dark",  Icon: DarkMode },
] as const;

export default function ThemesSection() {
  const { themeMode, setThemeMode, accentName, setAccent } = useTheme();

  return (
    <section className="relative w-full max-w-6xl px-4 sm:px-6 md:px-12 py-16 md:py-24 z-20">
      <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div className="flex flex-col gap-3 max-w-md">
          <h2 className="font-title-base text-3xl sm:text-4xl md:text-5xl text-(--text-main) leading-tight">
            Pick your theme.
          </h2>
          <p className="text-(--text-muted) text-sm sm:text-base leading-relaxed">
            Same accent colors as the extension and app, with light and dark modes.
          </p>
        </div>

        {/* Laid directly on the surface — no heavy card */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            {THEME_OPTIONS.map(({ id, label, Icon }) => {
              const isActive =
                themeMode === id || (id === "dark" && themeMode !== "light");
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setThemeMode(id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer border transition-colors ${
                    isActive
                      ? "bg-(--accent) text-(--on-accent) border-(--accent)"
                      : "bg-transparent border-white/15 text-(--text-muted) hover:text-(--text-main)"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2.5 max-w-sm">
            {COLORS.map((c) => {
              const isActive = accentName.toLowerCase() === c.id || (c.id === "orange" && accentName === "Orange");
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setAccent(c.label, c.hex)}
                  aria-label={c.label}
                  title={c.label}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                    isActive
                      ? "ring-2 ring-offset-2 ring-offset-(--bg-surface) ring-(--text-main) scale-105"
                      : "opacity-85 hover:opacity-100 hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.hex }}
                >
                  {isActive && <Check className="w-4 h-4 text-white" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
