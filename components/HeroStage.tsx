"use client";

import { useCallback, useState, type ReactNode } from "react";
import { XIcon } from "@phosphor-icons/react";
import { HeroDemo, type HeroDemoAgent } from "./HeroDemo";
import type { HeroDemoScene, heroDemo } from "@/content/hero-demo";

/**
 * Full-screen homepage hero: the AI team demo plays first. When its last scene ends, the
 * message card (headline and the demo button) appears over it. Closing the card keeps it
 * closed, and the demo carries on behind. With reduced motion the card shows straight away.
 */
export function HeroStage({
  scenes,
  agents,
  copy,
  closeLabel,
  children,
}: {
  scenes: HeroDemoScene[];
  agents: Record<string, HeroDemoAgent>;
  copy: Omit<typeof heroDemo, "scenes">;
  closeLabel: string;
  /** The message card's content. */
  children: ReactNode;
}) {
  const [card, setCard] = useState<"waiting" | "open" | "closed">("waiting");
  const onCycle = useCallback(() => setCard((c) => (c === "waiting" ? "open" : c)), []);
  const open = card === "open";

  return (
    <div className="relative w-full">
      <div className={`transition duration-700 motion-reduce:transition-none ${open ? "opacity-25 blur-[3px]" : ""}`}>
        <HeroDemo scenes={scenes} agents={agents} copy={copy} onCycle={onCycle} />
      </div>
      <div
        inert={!open}
        className={`absolute inset-0 z-10 flex items-center justify-center transition-[opacity,transform,visibility] duration-500 ease-out motion-reduce:transition-none ${
          open ? "visible scale-100 opacity-100" : "pointer-events-none invisible scale-95 opacity-0"
        }`}
      >
        <div className="relative flex w-full max-w-[680px] flex-col items-center rounded-3xl border border-rule bg-surface/95 px-5 py-8 text-center shadow-[0_40px_120px_-40px_var(--accent)] backdrop-blur sm:px-10 sm:py-10">
          <button
            type="button"
            onClick={() => setCard("closed")}
            aria-label={closeLabel}
            className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full text-muted hover:bg-surface-2 hover:text-ink"
          >
            <XIcon aria-hidden weight="bold" className="size-4" />
          </button>
          {children}
        </div>
      </div>
    </div>
  );
}
