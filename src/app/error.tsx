"use client";

import React, { useEffect } from "react";
import { Button } from "material/react";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] w-full flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-2xl bg-(--mtrl-sys-color-error-container) text-(--mtrl-sys-color-on-error-container) flex items-center justify-center text-lg font-bold">
          !
        </div>
        <h2 className="text-xl font-bold text-(--text-main)">Something went wrong</h2>
        <p className="text-sm text-(--text-muted) leading-relaxed">
          {error?.message || "An unexpected error occurred while loading this section."}
        </p>
        <Button variant="filled" label="Try again" onClick={() => reset()} />
      </div>
    </div>
  );
}
