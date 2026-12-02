"use client";

import { useState } from "react";

/**
 * A working switch inside a rule: flip it to see what changes. `accentWhenOn` says which state is the
 * AI employee at work (shown in the accent colour).
 */
export function RuleSwitch({ label, off, on, accentWhenOn = false }: { label: string; off: string; on: string; accentWhenOn?: boolean }) {
  const [checked, setChecked] = useState(false);
  const accent = checked === accentWhenOn;
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => setChecked((v) => !v)}
        className={`relative h-11 w-[76px] shrink-0 rounded-full p-1 ring-1 transition-colors duration-500 ease-out-expo ${accent ? "bg-accent ring-accent" : "bg-surface-2 ring-rule"}`}
      >
        <span aria-hidden className={`block size-9 rounded-full bg-on-accent shadow-[0_2px_8px_var(--shadow)] transition-transform duration-500 ease-out-expo ${checked ? "translate-x-8" : ""}`} />
      </button>
      <p aria-live="polite" className="font-medium">
        {checked ? on : off}
      </p>
    </div>
  );
}
