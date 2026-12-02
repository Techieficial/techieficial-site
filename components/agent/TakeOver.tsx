"use client";

import { useState } from "react";

/** A working switch: flip it to see what happens when the owner steps into a conversation. */
export function TakeOver({ label, ai, you }: { label: string; ai: string; you: string }) {
  const [mine, setMine] = useState(false);
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <button
        type="button"
        role="switch"
        aria-checked={mine}
        aria-label={label}
        onClick={() => setMine((v) => !v)}
        className={`relative h-11 w-[76px] shrink-0 rounded-full p-1 ring-1 transition-colors duration-500 ease-out-expo ${mine ? "bg-surface-2 ring-rule" : "bg-accent ring-accent"}`}
      >
        <span
          aria-hidden
          className={`block size-9 rounded-full bg-on-accent shadow-[0_2px_8px_var(--shadow)] transition-transform duration-500 ease-out-expo ${mine ? "translate-x-8" : ""}`}
        />
      </button>
      <p aria-live="polite" className="font-medium">
        {mine ? you : ai}
      </p>
    </div>
  );
}
