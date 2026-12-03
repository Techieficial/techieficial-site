import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";

type Variant = "primary" | "secondary" | "ghost" | "inverse" | "inverseOutline";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "btn-pulse bg-electric text-on-accent shadow-[0_10px_30px_-14px_var(--glow)] hover:shadow-[0_14px_36px_-14px_var(--glow)]",
  secondary: "btn-glow border border-rule bg-surface/60 text-ink hover:border-accent-hover hover:bg-surface-2",
  ghost: "text-ink hover:text-accent-text",
  /* On a solid accent block. */
  /* On a solid accent block: the pulse ring is white so it shows on violet. */
  inverse: "btn-pulse btn-pulse-inverse bg-on-accent text-accent-hover shadow-[0_10px_30px_-14px_var(--shadow)] hover:bg-on-accent/90",
  inverseOutline: "btn-glow btn-glow-inverse border border-on-accent/45 text-on-accent hover:bg-on-accent/10",
};

/* The trailing arrow sits in its own circle, flush with the button's inner edge. */
const arrowWrap: Record<Size, string> = { md: "-mr-3 size-7", lg: "-mr-4 size-8" };
const arrowTone: Partial<Record<Variant, string>> = { primary: "bg-on-accent/15", inverse: "bg-accent/10" };

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-14 px-7 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold transition-[transform,box-shadow,background-color,border-color,color] duration-300 ease-out-expo active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${extra}`;
}

/** Link styled as a button. External or tel links render a plain anchor. */
export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = variant === "primary" || variant === "inverse",
  className = "",
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  "data-event"?: string;
}) {
  const content = (
    <>
      {children}
      {arrow && (
        <span
          aria-hidden
          className={`flex shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-out-expo group-hover:-translate-y-px group-hover:translate-x-0.5 ${arrowWrap[size]} ${arrowTone[variant] ?? "bg-ink/10"}`}
        >
          <ArrowUpRightIcon weight="bold" className="size-4" />
        </span>
      )}
    </>
  );
  const cls = buttonClass(variant, size, className);
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Section({
  id,
  children,
  className = "",
  tone = "default",
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Page rhythm: default (plain bg), grid (bg with the grid layer), raised (surface). */
  tone?: "default" | "grid" | "raised";
  labelledBy?: string;
}) {
  const toneClass = tone === "raised" ? "section-raised bg-surface" : tone === "grid" ? "section-grid bg-grid" : "";
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`section py-20 md:py-28 ${toneClass} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

/** Small cyan label above a heading. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow text-sm font-semibold uppercase tracking-[0.14em] ${className}`}>{children}</p>;
}

/** One section header on every page: optional cyan eyebrow, bold H2, short intro, 640px wide, left aligned. */
export function SectionHeader({
  title,
  intro,
  eyebrow,
  id,
  align = "left",
  as: Tag = "h2",
  action,
}: {
  title: ReactNode;
  intro?: ReactNode;
  eyebrow?: ReactNode;
  id?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  action?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <div className={`mb-12 flex flex-col gap-6 md:mb-16 ${centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className="max-w-[640px]">
        {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
        <Tag
          id={id}
          className={`${Tag === "h1" ? "text-[length:var(--text-h1)]" : "text-[length:var(--text-h2)]"} font-bold leading-[1.05] tracking-[-0.03em]`}
        >
          {title}
        </Tag>
        {intro && <p className="mt-4 max-w-[640px] text-[length:var(--text-lead)] leading-relaxed text-muted">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export function Glow({ color, className = "" }: { color: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute -z-10 rounded-full blur-3xl ${className}`}
      style={{ background: `radial-gradient(closest-side, ${color}55, transparent)` }}
    />
  );
}

export function Tag({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface/70 px-3.5 py-1.5 text-sm font-medium text-ink"
    >
      <span aria-hidden className="size-2 rounded-full" style={{ background: color ?? "var(--accent-2)" }} />
      {children}
    </span>
  );
}
