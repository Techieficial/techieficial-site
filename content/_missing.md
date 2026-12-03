# Missing facts (owner to supply)

Every item below is something only you can give us. Until it arrives, the part of the site that needs it stays **hidden automatically**. Nothing fake is shown in its place.

Send items in any order. Each one is a small edit once we have it.

## Unlocks the most (send these first)

| # | Item | Where it goes | What is hidden until then |
|---|---|---|---|
| 1 | **Demo phone number** (US number with the AI Receptionist live) | Cloudflare build variable `NEXT_PUBLIC_DEMO_PHONE` | "Call the AI" in the nav, the announcement bar, the mobile call button, every demo-call block and the Demo Lab "Call the AI" tab |
| 2 | **PayPal Business connected in the CRM, plus one test payment** | Then set `checkoutLive: true` in `site.config.ts` | Every "Buy now" and "Get started" button shows "Checkout opens soon" |
| 3 | **Price approval** (all prices are DRAFT) | `content/pricing.ts` | Prices show with a "Draft pricing" note on previews; Offer schema stays off |
| 4 | **Cloudflare Turnstile keys** (free, in the Cloudflare dashboard) | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (build) + `TURNSTILE_SECRET_KEY` (secret) | Spam check on forms is off. The honeypot and rate limit still run |
| 5 | **Google Calendar or Zoom connected** to the Strategy Call calendar, booking hours widened | In the CRM | Bookings have no meeting link |

Supplied on Nov 24, 2026 (docs/CRM_SETUP.md): business emails (hello@, support@), both CRM booking calendars, both CRM webhooks (stored as Cloudflare secrets), payment links, and the YouTube, Facebook, TikTok and Instagram links.

## Brand

- [x] Final logo as SVG: `public/brand/logo.svg`, `logo-dark.svg`, `logo-mark.svg`, `favicon.svg` (added Dec 1, 2026).

## Proof (never invented)

- [ ] **Hero stats**: 3 real numbers with a short label each (for example, leads handled or clients served). Hero stat chips are hidden.
- [ ] **Client logos**, only with each client's permission. The trust strip shows the countries you serve instead.
- [ ] **Testimonials**: quote, name, role, company, and permission to publish.
- [ ] **Case studies** (2 to 3): client or an anonymous description, industry, country, the problem, what we built, screenshots, result numbers, a testimonial if you have one. **The Work pages and every "Results" section are hidden until the first one is added.**

## Media

- [ ] **Recorded AI receptionist call** (audio file) for the home page demo block.
- [x] **Homepage hero visual**: done Dec 2, 2026. The wheel under the hero headline is replaced by the AI team demo (`components/HeroDemo.tsx`, copy in `content/hero-demo.ts`). It is drawn live, so no video file or poster is needed. Owner to review the example names, times and jobs.
- [ ] **3 walkthrough videos** (YouTube or Vimeo links + a poster image each) for Demo Lab, "Watch it work" tab (hidden).
- [ ] **AI video samples** (links + poster + category: Ad creative, Product launch, Review, Training, Infographic) for the Demo Lab gallery (hidden).

## About and Academy

- [ ] Founder photo, and approval of the drafted founder story in `content/pages.ts` (`aboutPage.founder`). Set `founderApproved: true` to show it. Decide whether to mention being Nigerian and based in the Philippines.
- [ ] Instructor bio and photo for the Academy page (hidden).
- [ ] Founding-member offer for the Academy waitlist: what it is, the price, and the deadline (hidden).

## Pricing

- [ ] **Confirm or change the offer prices** in `content/pricing.ts` (AI Front Office $3,500 + $1,297/mo, AI Growth Team from $7,500 + $2,500/mo, AI Receptionist Starter $1,497 + $497/mo, CRM Workspace $197/mo, Missed-Call Text-Back $297, Playbook $97). Price schema stays off until you confirm (`pricesFinal`).
- [x] Add-on prices: supplied in docs/SITE_CONTENT_V3.md (DRAFT). They appear on /offers in Phase 4.

## Legal

- [ ] Review the drafted Privacy, Terms, Cookies, SMS terms and Accessibility pages with your lawyer, or send your own text. Add your business name and address as registered.

## Accounts and tracking

- [ ] LinkedIn company URL and X account (the other socials are live).
- [ ] GA4 measurement ID, Meta Pixel ID, Microsoft Clarity ID. The cookie banner only appears once at least one is set.
- [ ] Chat agent widget script URL (`NEXT_PUBLIC_CHAT_WIDGET_SRC`) for the Demo Lab (button hidden).

## v3 items to confirm (hidden until confirmed)

- [ ] **Guarantee** wording and terms ("Live in 14 days or your setup fee back"). Not shown.
- [ ] **Upgrade credit** terms (setup fee counts toward a bigger plan within 60 days). Not shown.
- [ ] **Free audit turnaround** (draft: "within 3 business days"). The audit thank-you page leaves it out.
- [ ] **Homepage stat** from Nextiva (vendor blog): approve or replace. Not used; the problem section uses the 411 Locals and Harvard Business Review stats instead.
- [ ] **Experience line** on the home services page ("We've built CRM and lead systems for builders and HVAC businesses"). Not shown.
- [ ] **Customer data FAQ** ("Is my customer data safe?"): confirm against the privacy policy. Not shown.
- [ ] **Paid ads standalone price** (or "quote"). The page says "Included in the AI Growth Team".
- [ ] **Kickoff call calendar link** for the purchase thank-you page.
- [ ] **CRM payment links: success URL.** Point each one at https://techieficial.com/thank-you/purchase.
- [ ] **Playbook download files** for each niche.
- [ ] **Legal business name and address** for the legal pages and footer (for example EYANDA IT SOLUTIONS trading as Techieficial).

## Later pages

- [ ] Real estate industry page (menu link hidden until the page exists).

## W-T2 v3.2 (Dec 2, 2026): hidden until you answer

- [ ] **Project stories: client naming.** Confirm which of ARC London, SBG Atlanta, Elite Property Marketing and Artillery Philippines can be named (or should be anonymous), check each Loom for visible client data, then set `draft: false` in `content/work/<story>.md`. Until at least one story is live, `/work`, the homepage "See builds we've done" button, the footer "Project stories" link and the "Founder's past work" lines on the gyms and rental pages stay hidden.
- [ ] **Stories, "Before" line:** SBG Atlanta, Elite Property Marketing and Artillery use your general note "The work was done manually." Confirm or give the specifics.
- [ ] **Elite Property Marketing: country** (left out until you say).
- [ ] **Trades page experience line** (Queensland builder) links to the DJ Development Group story, which needs a "before" line and one confirmed result first. Hidden until that story is published.
- [ ] **Founding offer: approve the discount** (suggested $1,750 setup, $997/month for 6 months) in `content/pages.ts` (`foundingPage.price`), then set `siteConfig.founding.approved: true` and the real `placesLeft`. Until then `/founding`, its announcement bar and the homepage card stay hidden. The CRM also needs the tag `founding-client` (new form source `founding`).
- [ ] **Founding offer: minimum term and cancellation** for the terms box (`foundingPage.terms.termsLine`). Hidden until filled.
- [ ] **Founding copy conflicts to settle before approving:** the Proof Pack says "Live in 10 to 14 days" but the homepage FAQ says the AI Front Office takes 14 to 21 days; it promises "A Revenue Recovered report every week" but the monthly fee covers "a monthly report".
- [ ] **Law firms: practice areas** for the sub line (W-T2 6.4). Hidden until named.
- [ ] **Rental agents: tenant data FAQ** needs you to confirm who owns the CRM account and data export on cancellation (W-T2 6.2). Hidden until confirmed.

