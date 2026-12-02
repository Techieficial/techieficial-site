import type { ReactNode } from "react";

/** Section heading on AI employee pages: one headline, one short line under it. No label above. */
export function Head({ id, title, intro, className = "" }: { id: string; title: string; intro?: string; className?: string }) {
  return (
    <div className={className}>
      <h2 id={id} className="max-w-[20ch] font-display text-[length:var(--text-h2)] font-bold leading-[1.05] tracking-[-0.03em]">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-[54ch] text-[length:var(--text-lead)] leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

/** A tray with a screen set into it: the frame for the page's main visuals. */
export function Bezel({ children, className = "", core = "" }: { children: ReactNode; className?: string; core?: string }) {
  return (
    <div className={`rounded-[2rem] bg-ink/[0.04] p-2 ring-1 ring-ink/10 ${className}`}>
      <div className={`rounded-[1.5rem] bg-bg ring-1 ring-rule ${core}`}>{children}</div>
    </div>
  );
}
