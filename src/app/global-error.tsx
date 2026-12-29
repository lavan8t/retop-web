"use client";

import React from "react";
import { Button } from "material/react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" data-theme="dark" data-theme-mode="dark" className="dark-theme">
      <body className="bg-[#0a0a0a] text-white flex min-h-screen flex-col items-center justify-center p-6 text-center font-sans antialiased">
        <div className="max-w-md w-full flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-(--mtrl-sys-color-error-container) text-(--mtrl-sys-color-on-error-container) flex items-center justify-center text-xl font-bold">
            !
          </div>
          <h2 className="text-2xl font-bold">Something went wrong</h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            {error?.message || "An unexpected error occurred in the application."}
          </p>
          <Button variant="filled" label="Try again" onClick={() => reset()} />
        </div>
      </body>
    </html>
  );
}
