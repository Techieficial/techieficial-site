/**
 * Site-wide settings. Every phone number, link, label and brand color lives here.
 * Leave a value as `undefined` when it is not known yet: anything that depends on it
 * is hidden automatically, so the site never shows a placeholder.
 */

import { validIds } from "./lib/consent";

export type ServiceSlug =
  | "marketing-automation"
  | "paid-ads"
  | "ai-video"
  | "ai-agents"
  | "training";

/**
 * Trims an env value; empty means "not set". Always pass process.env.NEXT_PUBLIC_X written out in full:
 * Next.js only copies public values into browser code when the name appears literally, so a lookup by a
 * variable name would be empty in client components (tests/unit/env.test.ts guards this).
 */
const env = (value: string | undefined) => (value && value.trim() ? value.trim() : undefined);

export const siteConfig = {
  name: "Techieficial",
  /** Second name Google may show for the site (WebSite and Organization schema). */
  alternateName: "techieficial.com",
  /** Canonical host: bare domain, https, no www (next.config.ts redirects www here). */
  url: "https://techieficial.com",
  /** Square raster logo for Organization schema (made from public/brand/logo-mark.svg). */
  logoPng: "/brand/logo-512.png",
  tagline: "Automate with AI",
  mission: "AI agents that automate your business, from marketing and sales to operations and accounting.",
  locale: "en",

  /** Primary and secondary calls to action, used everywhere on the site. */
  cta: {
    /** Owner decision (Dec 3): every buying button goes to the interview first. Calls are booked only after it, by qualified leads. */
    primary: { label: "Interview the AI team", href: "/demo" },
    primaryShort: { label: "Interview the AI", href: "/demo" },
    demo: { label: "Interview the AI team", href: "/demo" },
    pricing: { label: "See pricing", href: "/offers" },
    callAi: { label: "Call the AI" },
    partner: { label: "Book a partner call", href: "/agencies#partner" },
    waitlist: { label: "Join the waitlist", href: "/academy#waitlist" },
  },

  contact: {
    /** The one public email, shown with an icon and no label (owner decision, Dec 3: hello@ is not shown on the site). */
    email: "support@techieficial.com",
    supportEmail: "support@techieficial.com",
    /**
     * Not shown publicly (owner decision, Dec 9, 2026): every demo call costs money, so the live AI line is
     * only given to screened visitors in the interview on /demo. The server reads it from DEMO_PHONE
     * (lib/demoLimits.ts). Pages that showed the number now point to the interview instead.
     */
    demoPhone: undefined as string | undefined,
    /**
     * Main business line, answered 24/7 by Mira, our AI front desk (owner approved showing it on /inside,
     * Dec 15, 2026). Not the demo line.
     */
    mainPhone: "+15103407230",
    /** CRM booking calendars (public widget links, docs/CRM_SETUP.md). An env var overrides each. */
    calendarUrl: env(process.env.NEXT_PUBLIC_CALENDAR_URL) ?? "https://api.leadconnectorhq.com/widget/booking/vanlKYhT08mnXvYIySry",
    testBuildCalendarUrl: env(process.env.NEXT_PUBLIC_TESTBUILD_CALENDAR_URL) ?? "https://api.leadconnectorhq.com/widget/booking/lLQv2kiaIh5gGxwypAky",
  },

  /** Only accounts that exist. Leave out anything that does not. */
  socials: [
    { label: "YouTube", href: "https://www.youtube.com/@techieficial" },
    { label: "Facebook", href: "https://www.facebook.com/techieficial/" },
    { label: "TikTok", href: "https://www.tiktok.com/@techieficial" },
    { label: "Instagram", href: "https://www.instagram.com/techieficial" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/techieficial/" },
    // X: add here once the account's final URL exists.
  ] as { label: string; href: string }[],

  /**
   * Direct checkout through CRM payment links (products under $3,000). Turned on by the owner on
   * Dec 14, 2026 (PayPal connected in the CRM, Live mode). Set to false to show "Checkout opens soon" again.
   */
  checkoutLive: true,

  /** Branch Cloudflare deploys to techieficial.com. Every other branch build is a preview. */
  productionBranch: "claude/techieficial-marketing-site-exbrsa",

  /** Countries served, from real delivery history. */
  countries: ["United States", "United Kingdom", "Canada", "Australia", "New Zealand"],

  /**
   * Founding-client offer (W-T2 1.3 and 6.6, docs/PROOF_PACK.md section 3). Everything founding-related
   * (the /founding page, its announcement bar, the homepage card) stays hidden until the owner approves
   * the discount (`approved: true`) and sets the real number of places left. The count must be real and
   * never reset; at 0 the bar and card hide and the page says the places are taken.
   */
  founding: {
    approved: false,
    placesLeft: undefined as number | undefined,
    barText: "Founding offer: 3 businesses get the AI Front Office at half the setup price. Apply.",
    href: "/founding",
  },

  announcement: {
    /** Shown only when a demo phone number exists. */
    enabled: true,
    text: "New: call our AI receptionist live, no signup.",
  },

  /**
   * Shades of the single brand accent (violet), one per service. Used for the wheel
   * slices and chips. Light and dark shades alternate so neighbouring slices stand apart.
   */
  serviceColors: {
    "marketing-automation": "#6D4AFF",
    "paid-ads": "#B9A9FF",
    "ai-video": "#3A20B0",
    "ai-agents": "#9C86FF",
    training: "#4A2BD6",
  } satisfies Record<ServiceSlug, string>,

  analytics: {
    // Google Tag Manager container (starts with GTM-). When set, configure GA4 inside GTM; the direct GA4 tag is skipped.
    gtm: env(process.env.NEXT_PUBLIC_GTM_ID),
    ga4: env(process.env.NEXT_PUBLIC_GA_ID),
    metaPixel: env(process.env.NEXT_PUBLIC_META_PIXEL_ID),
    clarity: env(process.env.NEXT_PUBLIC_CLARITY_ID),
  },

  turnstileSiteKey: env(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY),
  chatWidgetSrc: env(process.env.NEXT_PUBLIC_CHAT_WIDGET_SRC),
} as const;

/**
 * True on preview builds (Cloudflare branch builds other than production) and in local development.
 * Used for preview-only notes such as "Draft pricing". Cloudflare sets WORKERS_CI_BRANCH during builds.
 */
export const isPreviewBuild =
  process.env.NODE_ENV === "development" ||
  Boolean(process.env.WORKERS_CI_BRANCH && process.env.WORKERS_CI_BRANCH !== siteConfig.productionBranch);

export const hasAnalytics = Object.keys(validIds(siteConfig.analytics)).length > 0;

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** Formats +14155550100 as +1 415 555 0100 for display. Other formats are shown as given. */
export function formatPhone(phone: string) {
  const digits = phone.replace(/[^\d+]/g, "");
  const us = digits.match(/^\+1(\d{3})(\d{3})(\d{4})$/);
  return us ? `+1 ${us[1]} ${us[2]} ${us[3]}` : phone;
}

/** Accent text colour that stays readable in both light and dark themes. */
export const accentText = "var(--accent-text)";

/** Label colour on top of a service shade: dark on light shades, white on dark ones (all 5:1 or better). */
export function onServiceColor(color: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2 ? "#0A0B14" : "#FFFFFF";
}
