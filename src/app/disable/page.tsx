"use client";

import { useEffect, useState } from "react";
import { Button, Radio, Radios, TextField } from "material/react";
import {
  Check,
  PowerSettingsNew,
} from "@nine-thirty-five/material-symbols-react/rounded/700/filled";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useExtensionDetection } from "@/hooks/useExtensionDetection";
import { CHROME_STORE_URL, FIREFOX_ADDON_URL } from "@/lib/constants";

// Google Form storing answers directly without a custom backend.
const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdPrhMvznGEPaU09e2xO36Dnn8hpI45ChBMDGzzVfzraOS_og/formResponse";
const ENTRY = "entry.534874022";

// Values must match the Google Form option text exactly.
const REASONS = [
  { label: "Login did not work", value: "Login did not work" },
  { label: "The captcha is always filled wrongly", value: "captcha always filled wrongly" },
  { label: "I do not like retop", value: "i dont like retop" },
  { label: "I am not a student", value: "i am not a student" },
  { label: "Something else", value: "Other" },
];

const ICON_POWER =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 3h-2v10h2V3Zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12a7 7 0 1 1-11.41-5.41L6.17 5.17A8.93 8.93 0 0 0 3 12a9 9 0 1 0 14.83-6.83Z"/></svg>';
const ICON_SEND =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 20.85 12.92a1 1 0 0 0 0-1.84L3.4 3.6a1 1 0 0 0-1.39 1.09L3.5 10l9.5 2-9.5 2-1.49 5.31a1 1 0 0 0 1.39 1.09Z"/></svg>';

export default function DisablePage() {
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [sent, setSent] = useState(false);
  const [restored, setRestored] = useState(false);
  const isExtInstalled = useExtensionDetection();

  useEffect(() => {
    document.title = "retop is off";
  }, []);

  const submitFeedback = (e: React.FormEvent) => {
    e.preventDefault();

    const value = reason === "Other" && details.trim() ? details.trim() : reason;
    if (!value) return;

    const target = document.createElement("form");
    target.method = "POST";
    target.action = FORM_URL;
    target.target = "retop-feedback-frame";
    target.style.display = "none";

    const answer = document.createElement("input");
    answer.type = "hidden";
    answer.name = ENTRY;
    answer.value = value;
    target.appendChild(answer);

    if (reason === "Other") {
      const other = document.createElement("input");
      other.type = "hidden";
      other.name = `${ENTRY}_otherResponse`;
      other.value = details.trim();
      target.appendChild(other);
    }

    document.body.appendChild(target);
    target.submit();
    setTimeout(() => target.remove(), 3000);
    setSent(true);
  };

  const turnRetopBackOn = () => {
    window.postMessage({ type: "RETOP_ENABLE_AGAIN" }, "*");
    setRestored(true);
  };

  return (
    <main id="main-content" className="relative w-full flex flex-col items-center">
      <div
        className="fixed inset-0 w-full h-lvh -z-50 pointer-events-none"
        style={{ background: "var(--retop-gradient)" }}
      />
      <Navbar chromeStoreUrl={CHROME_STORE_URL} firefoxAddonUrl={FIREFOX_ADDON_URL} animate={false} />

      <section className="relative w-full max-w-3xl px-4 sm:px-6 md:px-10 pt-28 sm:pt-36 md:pt-44 pb-20 sm:pb-28 z-20 flex flex-col gap-6 text-(--text-main)">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1
            className="font-hero-base text-4xl sm:text-5xl leading-none"
            style={{
              fontVariationSettings:
                '"wdth" 125, "wght" 800, "GRAD" 100, "ROND" 100, "slnt" -10',
            }}
          >
            retop is off.
          </h1>
          <p className="text-(--text-muted) text-sm sm:text-base leading-relaxed max-w-xl">
            VTOP is back to the default view. Nothing was deleted — your cached
            timetable, attendance, and marks are still on this device.
          </p>
        </div>

        {/* Re-enable */}
        <div className="rounded-3xl bg-(--bg-card) p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-full bg-(--mtrl-sys-color-primary-container) text-(--mtrl-sys-color-on-primary-container) flex items-center justify-center shrink-0">
                <PowerSettingsNew className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex flex-col gap-0.5">
                <h2 className="text-base sm:text-lg font-semibold text-(--text-main) leading-snug">
                  Want retop back?
                </h2>
                <p className="text-sm text-(--text-muted) leading-relaxed">
                  Re-enable it with one tap, or from your browser&apos;s extensions page.
                </p>
              </div>
            </div>
            <div className="shrink-0">
              <Button
                variant="filled"
                icon={ICON_POWER}
                label="Turn retop back on"
                onClick={turnRetopBackOn}
              />
            </div>
          </div>

          {restored && (
            <div
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-medium"
              style={{
                backgroundColor: "var(--mtrl-sys-color-primary-container)",
                color: "var(--mtrl-sys-color-on-primary-container)",
              }}
            >
              <Check className="w-4 h-4 shrink-0" />
              <span>
                {isExtInstalled
                  ? "retop is back on. Reload your VTOP tab."
                  : "Install the retop extension, then reload your VTOP tab."}
              </span>
            </div>
          )}
        </div>

        {/* Feedback */}
        <form
          onSubmit={submitFeedback}
          className="rounded-3xl bg-(--bg-card) p-5 sm:p-6 flex flex-col gap-5 min-w-0"
        >
          <div className="flex flex-col gap-1">
            <h2 className="text-base sm:text-lg font-semibold text-(--text-main) leading-snug">
              What went wrong?
            </h2>
            <p className="text-sm text-(--text-muted)">
              One tap is enough. It goes straight to us.
            </p>
          </div>

          <Radios
            aria-label="Reason for turning retop off"
            direction="column"
            value={reason}
            onChange={(e: CustomEvent<{ value: string | null }>) => {
              if (typeof e.detail?.value === "string") setReason(e.detail.value);
            }}
          >
            {REASONS.map((r) => (
              <Radio key={r.value} value={r.value} label={r.label} />
            ))}
          </Radios>

          <TextField
            variant="outlined"
            type="multiline"
            rows={3}
            label="Details (optional)"
            value={details}
            onInput={(e: CustomEvent<{ value?: string }>) => {
              setDetails(String(e.detail?.value ?? ""));
            }}
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            {sent ? (
              <div
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl text-sm font-medium"
                style={{
                  backgroundColor: "var(--mtrl-sys-color-primary-container)",
                  color: "var(--mtrl-sys-color-on-primary-container)",
                }}
              >
                <Check className="w-4 h-4 shrink-0" />
                <span>Thanks, we got it.</span>
              </div>
            ) : (
              <span />
            )}
            <Button
              variant="filled"
              type="submit"
              disabled={!reason}
              icon={ICON_SEND}
              label={sent ? "Send again" : "Send feedback"}
            />
          </div>
        </form>

        <iframe
          name="retop-feedback-frame"
          title="Feedback submission target"
          className="hidden"
          aria-hidden="true"
        />
      </section>

      <Footer chromeStoreUrl={CHROME_STORE_URL} firefoxAddonUrl={FIREFOX_ADDON_URL} />
    </main>
  );
}
