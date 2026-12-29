"use client";

import { ButtonGroup, ButtonGroupItem } from "material/react";
import { useTheme } from "@/components/ThemeProvider";
import { Check } from "@nine-thirty-five/material-symbols-react/rounded/700/filled";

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

const SUN_ICON =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm0 17a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1ZM4.22 4.22a1 1 0 0 1 1.42 0l1.41 1.41a1 1 0 1 1-1.41 1.42L4.22 5.64a1 1 0 0 1 0-1.42Zm12.73 12.73a1 1 0 0 1 1.41 0l1.42 1.41a1 1 0 1 1-1.42 1.42l-1.41-1.42a1 1 0 0 1 0-1.41ZM2 12a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1Zm17 0a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1ZM5.64 16.95a1 1 0 0 1 0 1.41l-1.42 1.42a1 1 0 1 1-1.41-1.42l1.41-1.41a1 1 0 0 1 1.42 0ZM19.78 4.22a1 1 0 0 1 0 1.42l-1.42 1.41a1 1 0 1 1-1.41-1.41l1.41-1.42a1 1 0 0 1 1.42 0Z"/></svg>';

const MOON_ICON =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.3 3a9 9 0 1 0 8.7 11.4 7 7 0 0 1-8.7-11.4Z"/></svg>';

export default function ThemesSection() {
  const { themeMode, setThemeMode, accentName, setAccent } = useTheme();
  const activeMode = themeMode === "light" ? "light" : "dark";

  return (
    <section className="relative w-full max-w-6xl px-4 sm:px-6 md:px-12 py-16 md:py-24 z-20">
      <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div className="flex flex-col gap-3 max-w-md">
          <h2 className="font-title-base text-3xl sm:text-4xl md:text-5xl text-(--text-main) leading-tight">
            Pick your theme.
          </h2>
        </div>

        {/* Laid directly on the surface — no heavy card */}
        <div className="flex flex-col gap-6">
          <ButtonGroup
            variant="connected"
            selection="single"
            required
            size="s"
            value={activeMode}
            onChange={(e) => {
              const next = e.detail?.value;
              if (next === "light" || next === "dark") setThemeMode(next);
            }}
          >
            <ButtonGroupItem
              value="light"
              label="Light"
              icon={SUN_ICON}
              selected={activeMode === "light"}
            />
            <ButtonGroupItem
              value="dark"
              label="Dark"
              icon={MOON_ICON}
              selected={activeMode === "dark"}
            />
          </ButtonGroup>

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
