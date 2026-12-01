import Link from "next/link";
import { siteConfig } from "@/site.config";

/**
 * Brand mark: the slanted "T" (final logo, Dec 1, 2026). The top bar follows the text colour so it
 * reads on light and dark themes; the stem is the signature cyan and the small piece is the accent violet.
 * Static files live in /public/brand (logo.svg, logo-dark.svg, logo-mark.svg, favicon.svg).
 */
export function LogoMark({ className = "h-[22px] w-[30px]" }: { className?: string }) {
  return (
    <svg viewBox="0 5 110 81" className={className} aria-hidden>
      <path d="M0 30 L17 5 H110 L100 20 H48 L30 40 H0Z" fill="currentColor" />
      <path d="M51 29 H74 L40 86 H17Z" fill="var(--brand-cyan)" />
      <path d="M83 29 H105 L92 51 H69Z" fill="var(--accent)" />
    </svg>
  );
}

export function Logo({ showTagline = true }: { showTagline?: boolean }) {
  return (
    <Link href="/" className="inline-flex min-h-11 items-center gap-2.5" aria-label={`${siteConfig.name} home`}>
      <LogoMark />
      <span className="inline-flex flex-col items-center leading-none">
        <span className="font-display text-[19px] font-bold tracking-[-0.02em]">
          Techie<span className="text-logo-accent">ficial</span>
        </span>
        {showTagline ? (
          <span className="mt-1 text-[10.5px] font-medium tracking-[0.02em] text-muted">{siteConfig.tagline}</span>
        ) : null}
      </span>
    </Link>
  );
}
