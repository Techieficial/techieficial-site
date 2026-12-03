"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { ArrowRightIcon, CaretDownIcon, CheckIcon } from "@phosphor-icons/react";

export type ModuleRow = {
  title: string;
  /** Short plain description, shown on the left when the row is open. */
  description?: string;
  /** Checklist with cyan ticks, shown on the right. */
  checklist?: string[];
  /** Optional "See how it works" link under the checklist. */
  link?: { href: string; label: string };
};

/**
 * Checklist whose items slide in one after another the first time it is in view.
 * Items render visible on the server; the hidden start state is only applied in the browser,
 * and never with reduced motion, so content is never lost without JavaScript.
 */
export function Checklist({ items, className = "" }: { items: string[]; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [state, setState] = useState<"idle" | "armed" | "in">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    // Arm in a frame so the hidden state applies before the observer reveals the list.
    const raf = requestAnimationFrame(() => setState((s) => (s === "idle" ? "armed" : s)));
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          requestAnimationFrame(() => setState("in"));
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const cls = state === "idle" ? "" : state === "armed" ? "armed" : "armed in";
  return (
    <ul ref={ref} className={`reveal-list space-y-3 ${cls} ${className}`}>
      {items.map((item, i) => (
        <li key={item} className="flex gap-3" style={{ "--i": i } as CSSProperties}>
          <CheckIcon weight="bold" aria-hidden className="mt-1 size-4 shrink-0" style={{ color: "var(--cyan-tick)" }} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Blueprint card: dashed cyan border, category eyebrow, title, one-line description, then an accordion
 * of numbered rows. One row open at a time, the first open by default.
 */
export function ModuleCard({
  eyebrow,
  title,
  description,
  rows,
  titleId,
  headingLevel = 2,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  rows: ModuleRow[];
  titleId?: string;
  headingLevel?: 2 | 3;
}) {
  const [open, setOpen] = useState(0);
  const base = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const RowHeading = headingLevel === 2 ? "h3" : "h4";

  // Up/Down/Home/End move between row headers, as in the WAI-ARIA accordion pattern.
  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = rows.length - 1;
    const to = e.key === "ArrowDown" ? (i === last ? 0 : i + 1) : e.key === "ArrowUp" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (to < 0) return;
    e.preventDefault();
    buttons.current[to]?.focus();
  }

  return (
    <div className="rounded-2xl border-[1.5px] border-dashed border-[rgba(34,211,238,0.35)] bg-surface p-5 sm:p-7">
      <div className="max-w-[640px]">
        {eyebrow && <p className="eyebrow text-sm font-semibold uppercase tracking-[0.14em]">{eyebrow}</p>}
        <Heading id={titleId} className="mt-2 text-[length:var(--text-h3)] font-bold leading-tight tracking-[-0.02em] md:text-3xl">
          {title}
        </Heading>
        {description && <p className="mt-2 text-muted">{description}</p>}
      </div>

      <div className="mt-6 divide-y divide-rule border-t border-rule">
        {rows.map((row, i) => {
          const isOpen = open === i;
          const btnId = `${base}-b${i}`;
          const panelId = `${base}-p${i}`;
          const hasList = !!row.checklist?.length;
          const twoCol = hasList && !!row.description;
          return (
            <div key={row.title}>
              <RowHeading className="m-0">
                <button
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className="flex w-full items-center gap-4 py-4 text-left font-display text-lg font-semibold transition-colors hover:text-accent-text"
                >
                  <span
                    aria-hidden
                    className="grid size-7 shrink-0 place-items-center rounded-full font-sans text-sm font-bold"
                    style={{ background: "var(--brand-cyan)", color: "#0A0B14" }}
                  >
                    {i + 1}
                  </span>
                  <span className="flex-1">{row.title}</span>
                  <CaretDownIcon
                    aria-hidden
                    weight="bold"
                    className={`size-5 shrink-0 text-muted transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
              </RowHeading>
              <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen} className="pb-6 pl-11">
                <div className={`grid gap-6 ${twoCol ? "md:grid-cols-2 md:gap-10" : ""}`}>
                  {row.description && <p className="max-w-[60ch] leading-relaxed text-muted">{row.description}</p>}
                  {(hasList || row.link) && (
                    <div>
                      {hasList && <Checklist items={row.checklist!} />}
                      {row.link && (
                        <Link
                          href={row.link.href}
                          className="mt-5 inline-flex items-center gap-1.5 font-medium text-accent-text hover:text-ink"
                        >
                          {row.link.label} <ArrowRightIcon aria-hidden className="size-4" />
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
