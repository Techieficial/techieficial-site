# Drafted copy for owner review

These files were drafted from the build brief. They contain **no invented facts** (no stats, clients or results), but the wording is ours. Please read each one and reply with changes, or "approved".

Each file is marked `status: needs-review` at the top. Change it to `status: approved` once you are happy.

## Services
- `content/services/marketing-automation.md`
- `content/services/paid-ads.md`
- `content/services/ai-video.md`
- `content/services/ai-agents.md`
- `content/services/training.md`

## Industries (W-T2 v3.2, copy approved Dec 2, 2026)
- `content/industries/home-services.md`: narrowed to US home services; answer-first summary added; "answers every call" wording replaced.
- `content/industries/trades.md`, `rental-agents.md`, `gyms.md`: new, copy from W-T2 6.1 to 6.3. The pain points and workflow steps are split into short cards; the wording is W-T2's.
- `content/industries/legal.md`: rewritten from W-T2 6.4 (renamed "Law firms").
- `content/industries/dental-medspa.md`: unpublished (`draft: true`), on hold for the CRM's HIPAA add-on. Not marketed.

## Project stories (W-T2 6.7, facts from docs/PROOF_PACK.md)
- `content/work/arc-london.md`, `sbg-atlanta.md`, `elite-property-marketing.md`, `artillery-philippines.md`: all `draft: true` until you confirm naming (see `_missing.md`).

## Founding offer (W-T2 6.6)
- `foundingPage` in `content/pages.ts`: Proof Pack copy, with the agent names changed to match the site (AI Receptionist, AI Lead Responder, AI Follow-up Agent, AI Reviews Agent). Hidden until you approve the discount.

## v3 copy (from docs/SITE_CONTENT_V3.md, adapted where the site rules required)
- `content/team.ts`: the AI team cards, /ai-team and the 4 profiles. Dec 2: all four pages now follow one example customer (two endings, the step-by-step conversation, five rules, onboarding steps, FAQs). Please read the three new stories: the AI Receptionist (a 2:14 AM call), the AI Follow-up Agent (a quiet roof quote) and the AI Reviews Agent (a review request after a job). Changed on purpose: the Follow-up headline lost "done every day", no-shows are "invited to rebook", and the Reviews Agent no longer says it sends happy customers to Google and holds unhappy ones back (it asks every customer the same way). Its card on the homepage and /ai-team changed with it. The same review wording was corrected where it appeared elsewhere: the homepage "Follow one lead" steps (`content/home.ts`), the AI Front Office "What you get" list (`content/offers.ts`), the CRM automation service page, one published blog post and the hidden reviews blog draft. Reason: Google's review rules do not allow asking only customers you expect to be positive.
- `content/offers.ts`: /offers, the Team Builder and the 6 product pages.
- `content/tools.ts`: /inside, the missed-call calculator and the free audit.
- `content/emails/newsletter-welcome.md`: 3 welcome emails to paste into the CRM.

## Blog (3 launch posts, please approve the topics too)
- `content/blog/what-missed-calls-cost.md`
- `content/blog/ai-receptionist-vs-answering-service.md`
- `content/blog/what-a-crm-automation-build-includes.md`
- Drafts, hidden until approved (set `draft: false`): `content/blog/ai-receptionist-emergency-call.md`, `content/blog/speed-to-lead.md`, `content/blog/more-google-reviews.md`

## Legal (drafts only, need a legal check)
- `content/legal/privacy.md`
- `content/legal/terms.md`
- `content/legal/cookies.md`
- `content/legal/sms-terms.md`
- `content/legal/accessibility.md`

## Site-wide copy
- `content/home.ts`: home page. The 3 problem stats are real and linked to their sources (411 Locals 2016, Harvard Business Review 2011, Gartner 2024).
- `content/hero-demo.ts`: homepage hero demo (phone and week calendar). All names, times and jobs are examples; the on-page caption says so. Check the four scenes and business types.
- `content/pages.ts`: every other page, form labels, menu and footer.
- `content/faq.ts`: all FAQs.
- `content/pricing.ts`: packages, what the monthly fee covers, pricing FAQs, Engine Builder rules.
- `site.config.ts`: buttons ("Book a strategy call"), countries, service colors, announcement text.
