# W-T2: Sitemap v3.1, Keyword Map, New Page Copy, Assessment and ROI Logic

Nov 29, 2026 · Status: APPROVED by owner Dec 2, 2026 (W-M6, T2 part). Two inputs still open, see section 8. Covers launch-plan tasks 09-001, 09-003, 09-005 to 09-011 and 09-025.

**How this fits:** `docs/SITE_CONTENT_V3.md` stays the source of truth for every page it already covers (home, AI team, offers, product pages, Demo Lab, Inside, services, home services, agencies, academy, about, contact, FAQ, blog, legal). This file adds only what is new or changed since then: the active-niche update, new pages, the keyword map, the assessment and the ROI calculator. Where this file and SITE_CONTENT_V3 disagree, this file wins once the owner approves it.

**Rules applied:** no em dashes; "CRM" in all public copy; no invented metrics, clients or testimonials; demo content labeled as demo; dental and med spa not marketed.

---

## 1. Sitemap v3.1 (09-001)

### 1.1 What changes from SITE_CONTENT_V3

| Change | Why |
| --- | --- |
| **Dental and med spa removed from the nav, footer, mega-menu and sitemap.** `/industries/dental-medspa` set to `draft: true` (404 in production, no redirect) | On hold: needs the CRM's HIPAA add-on. The live site still links to it today, so this is the first fix to ship |
| **New industry pages:** `/industries/trades`, `/industries/rental-agents`, `/industries/gyms`. `/industries/legal` promoted to a full page | Matches the 5 active niches |
| `/industries/home-services` narrows to US home services (HVAC, plumbing, electrical, roofing, cleaning) | Trades page carries the AU, NZ and UK "tradie" audience with its own words |
| **New:** `/founding` (founding-client offer) | From the Proof Pack, T4 |
| **New:** `/assessment` (8-question AI team assessment) | Lead magnet and qualifier, section 4 below |
| **New:** `/tools/roi-calculator` | Second calculator for owners comparing cost, section 5 below |
| `/work` goes live with project stories (Founder's past work), not hidden | Proof Pack T3 gives real, labeled stories. `/case-studies` 301-redirects to `/work` |
| **New, priority 2:** `/portal` (client login) | Ships if Sprint 2 allows (PRD F17) |
| Not adding `/integrations` and `/resources` at launch | Thin pages hurt SEO; the blog and FAQ cover them. Revisit after 10 posts |

### 1.2 Full launch sitemap

| URL | Page | Primary CTA | Conversion goal | Status |
| --- | --- | --- | --- | --- |
| `/` | Home | Interview the AI team | Demo test, strategy call | Exists |
| `/ai-team` + 4 profiles | Meet the AI Team | Interview the AI team | Demo test | Exists |
| `/offers` + 6 product pages | Offers and products | Book a strategy call / Buy | Call ($3k+), checkout (under $3k) | Exists |
| `/founding` | Founding-client offer | Apply for a founding place | Application (tag founding-client) | **New** |
| `/demo` | Demo Lab | Call the AI / Call me | Demo test | Exists |
| `/inside` | We run on it | Interview the AI team | Trust, demo test | Exists |
| `/assessment` | AI team assessment | Get my results | Qualified lead (tag engine-builder) | **New** |
| `/tools/missed-call-calculator` | Missed-call calculator | Call the AI | Lead magnet | Exists |
| `/tools/roi-calculator` | ROI calculator | Book a strategy call | Lead magnet, call | **New** |
| `/audit` | Free lead-leak audit | Request my audit | Audit request (tag audit) | Exists |
| `/industries/home-services` | US home services | Call the AI | Demo test | Update |
| `/industries/trades` | Tradies and contractors (AU, NZ, UK) | Book a free audit | Audit request | **New** |
| `/industries/rental-agents` | Rental and letting agents | Book a strategy call | Call | **New** |
| `/industries/gyms` | Gyms and studios | Try the AI Receptionist | Demo test | **New** |
| `/industries/legal` | Law firms | Book a strategy call | Call | Update |
| `/work`, `/work/[slug]` | Project stories | Book a strategy call | Trust, call | Update (go live) |
| `/services` + 4 pages | More services (add-ons) | Book a strategy call | Call | Exists |
| `/agencies` | White label | Book a partner call | Partner call (tag agency-partner) | Exists |
| `/academy` | Academy waitlist | Join the waitlist | Waitlist | Exists |
| `/about`, `/contact`, `/faq`, `/blog` | Company | Book a strategy call | Call | Exists |
| Legal pages, thank-you pages | | | | Exists (noindex on thank-you) |
| `/portal` | Client portal | Log in | Retention | Priority 2 |

### 1.3 Navigation changes

- **AI Team mega-menu, "By industry" column:** Home services, Tradies and contractors, Rental agents, Gyms and studios, Law firms, Agencies (white label). No dental or med spa.
- **Resources (footer):** add AI team assessment, ROI calculator, Project stories.
- **Founding offer:** a closable announcement bar while places remain: "Founding offer: 3 businesses get the AI Front Office at half the setup price. Apply." Controlled by `site.config.ts` (`foundingPlacesLeft`, hidden at 0).

### 1.4 Redirects to add

| From | To | Type |
| --- | --- | --- |
| `/case-studies`, `/case-studies/*` | `/work`, `/work/*` | 301 |
| `/industries/dental-medspa` | none (unpublished; returns 404) | |
| `/industries/tradies` | `/industries/trades` | 301 |

---

## 2. Homepage wireframe (09-003)

Keep the 12-section order in SITE_CONTENT_V3 section 2.1, with three edits:

1. **Section 5 "We run on it":** link to `/inside` and `/work` ("See builds we've done").
2. **Section 6 "Offers preview":** add a fourth card, "Founding offer: 3 places", linking to `/founding` while places remain.
3. **Under the hero buttons:** replace "Trusted by service businesses in the US, UK, Canada, Australia and New Zealand" with **"Built by a CRM architect who has delivered 13+ client systems across the US, UK, Canada, Australia and New Zealand."** The old line implies Techieficial already has those clients; the new one is the founder's verified track record.

**Brand (final, owner decision Dec 1, 2026):** dark #0A0B14; primary violet #6D4AFF (buttons, fills, white text on it); signature cyan #22D3EE (logo accent, small highlights, data); violet text on dark backgrounds #A99BFF. No violet-to-cyan gradient on buttons or the logo; show violet and cyan side by side. Lime #A3E635 is retired. This replaces both the gradient spec and the single-violet note.

---

## 3. Keyword map (09-025)

One primary keyword per page, so pages don't compete with each other. **Search volumes are not included:** they were not checked. Validate the primaries in Google Keyword Planner (free with a Google Ads account) before final copy, then track them in Search Console after launch.

| Page | Primary keyword | Secondary keywords | Intent | Market |
| --- | --- | --- | --- | --- |
| `/` | AI receptionist and follow-up for service businesses | AI front office, AI team for small business | Commercial | US first |
| `/ai-team/receptionist` | AI receptionist | AI phone answering, virtual receptionist AI, after-hours answering | Commercial | All |
| `/ai-team/lead-responder` | speed to lead automation | instant lead response, reply to web leads automatically | Commercial | All |
| `/ai-team/follow-up-agent` | automated lead follow-up | quote follow-up, database reactivation | Commercial | All |
| `/ai-team/reviews-agent` | automated Google review requests | get more Google reviews, review management | Commercial | All |
| `/offers/ai-front-office` | done-for-you AI receptionist and follow-up | managed AI receptionist | Transactional | All |
| `/offers/ai-receptionist-starter` | AI receptionist for small business | AI receptionist pricing | Transactional | All |
| `/offers/missed-call-text-back` | missed call text back | missed call auto reply | Transactional | US |
| `/industries/home-services` | AI receptionist for HVAC | AI answering service for plumbers, home services answering service | Commercial | US |
| `/industries/trades` | AI receptionist for tradies | missed calls tradie, answering service for builders | Commercial | AU, NZ, UK |
| `/industries/rental-agents` | AI receptionist for letting agents | property management answering service, tenant enquiry automation | Commercial | UK, US |
| `/industries/gyms` | AI receptionist for gyms | gym lead follow-up, fitness studio trial booking | Commercial | US, AU |
| `/industries/legal` | AI intake for law firms | law firm answering service, legal intake automation | Commercial | US |
| `/tools/missed-call-calculator` | missed call cost calculator | cost of missed calls | Informational | All |
| `/tools/roi-calculator` | AI receptionist ROI calculator | AI receptionist vs receptionist cost | Commercial | All |
| `/assessment` | AI readiness assessment for small business | lead leak checklist | Informational | All |
| `/audit` | free lead response audit | mystery shop my business | Commercial | All |
| `/agencies` | white label AI receptionist | white label CRM automation | Commercial | US, UK, AU |
| `/academy` | learn AI automation for business | AI training for small business staff | Informational | All |
| `/work` | AI automation case studies | CRM automation examples | Commercial | All |
| Blog post 1 | cost of missed calls | missed calls statistics | Informational | All |
| Blog post 2 | AI receptionist vs answering service | answering service alternatives | Commercial | All |
| Blog post 3 | CRM automation for small business | what is CRM automation | Informational | All |

**On-page rules for every page:** primary keyword in the title (under 60 characters, "Page | Techieficial"), H1 or first paragraph, meta description (under 155 characters) and URL where natural. One H1. An "answer first" summary of 2 to 3 sentences at the top of every industry and AI team page for AI search.

---

## 4. Assessment (`/assessment`)

**SEO title:** AI Team Assessment for Service Businesses | Techieficial

**H1:** Where are your leads slipping away?

**Sub:** 8 quick questions. Get a score for answering, speed, follow-up and reviews, plus the AI employee that would help you most. Takes about 2 minutes.

### 4.1 Questions and scoring

Each answer adds points to a **leak score** (how much the business is losing, used for the result) and to the **qualification score** (0 to 10, from the Offers Pack, used for routing and the CRM tag).

| # | Question | Answers (leak points / qualification points) |
| --- | --- | --- |
| 1 | What kind of business do you run? | Home services; Trades or contracting; Rental or letting agency; Gym or studio; Law firm (all: 0 / 2 fit) · Other local service business (0 / 1) · Something else (0 / 0) |
| 2 | Roughly how many calls and enquiries do you get a month? | Under 30 (0 / 0) · 30 to 99 (0 / 1) · 100 to 300 (0 / 2) · Over 300 (0 / 2) |
| 3 | What happens when you can't answer the phone? | Someone always answers (Answering 0) · It goes to voicemail and we call back (Answering 2) · It goes to voicemail and we often don't call back (Answering 3) · Not sure (Answering 2) |
| 4 | How fast do you usually reply to website and social enquiries? | Within 5 minutes (Speed 0) · Within an hour (Speed 1) · Same day (Speed 2) · Next day or later (Speed 3) |
| 5 | What happens to quotes or enquiries that don't book straight away? | We follow up several times (Follow-up 0) · We follow up once (Follow-up 1) · We rarely follow up (Follow-up 3) |
| 6 | How do you ask happy customers for reviews? | Automatically after every job (Reviews 0) · Sometimes, by hand (Reviews 1) · We don't really ask (Reviews 3) |
| 7 | What could you invest each month to fix this? | Under $300 (qual 0) · $300 to $999 (qual 1) · $1,000 to $2,500 (qual 2) · Over $2,500 (qual 2) |
| 8 | When do you want this fixed? | This month (qual 2) · In the next 3 months (qual 1) · Just exploring (qual 0) |

**Pain points for qualification:** if 2 or more of Answering, Speed, Follow-up or Reviews score 2 or more, add 2; if only 1 does, add 1; else 0. Total qualification = Q1 + Q2 + pain + Q7 + Q8 (maximum 10).

### 4.2 Result screen

Show 4 bars (Answering, Speed, Follow-up, Reviews) as **Low, Medium or High leak** (0 = Low, 1 to 2 = Medium, 3 = High). Then one recommendation:

| Rule (first match wins) | Recommendation | Next step |
| --- | --- | --- |
| Q1 = "Something else" | Newsletter and Playbook | "Get the AI Receptionist Playbook" |
| Q7 under $300 or Q2 under 30 | AI Receptionist Playbook ($97) or Missed-Call Text-Back ($297) | Product page |
| Only Answering is High, Q7 $300 to $999 | AI Receptionist Starter | "Call the AI" then product page |
| 2+ areas Medium or High and Q7 $1,000 or more | AI Front Office | Demo Lab, then "Book a strategy call" |
| Q7 over $2,500 and the visitor ticks "I also want more leads from ads" (optional checkbox on the result screen) | AI Growth Team | "Apply for a strategy call" |
| Anything else | AI Receptionist Starter | "Call the AI" |

**Result copy template:** "Your biggest leak is **[highest area]**. [One line per area from the table below]. The AI employee that would help most: **[recommendation]**."

| Area | High-leak line |
| --- | --- |
| Answering | "Calls that go to voicemail often go to the next business on the list. Your AI Receptionist answers every one, day or night." |
| Speed | "The longer a lead waits, the colder it gets. Your Lead Responder replies in under a minute." |
| Follow-up | "Most quotes need more than one nudge. Your Follow-up Agent keeps going until they book or say no." |
| Reviews | "Happy customers rarely leave reviews unless asked. Your Reviews Agent asks after every job." |

**Note under the result:** "This is a guide based on your answers, not a promise of results."

### 4.3 Lead capture and CRM

Show the full result first, then: "Want this sent to you with a short plan?" Fields: first name, email, phone (optional), SMS consent (unchecked). POST to `/api/lead` with `source: assessment`, `tag: engine-builder`, `business_type` (Q1), `main_goal` (highest leak area), `budget_range` (Q7), `selected_services` (recommendation), `product_interest` (recommendation), plus UTMs. Qualification 7 or more also adds tag `lead-qualified`; 3 or less adds `lead-unqualified`. No personal data is stored before the visitor submits.

---

## 5. ROI calculator (`/tools/roi-calculator`)

**SEO title:** AI Receptionist ROI Calculator | Techieficial

**H1:** What would an AI team pay back?

**Sub:** Compare the revenue you're losing to missed calls and slow replies with the cost of fixing it.

### 5.1 Inputs (all blank by default, no pre-filled assumptions)

| Input | Notes |
| --- | --- |
| Calls per week | Number |
| % of calls you miss | Your best guess, 0 to 100 |
| Web and social enquiries per month | Number |
| % of those you think you lose to slow replies | Your best guess, 0 to 100 |
| % of answered enquiries that book | Your booking rate, 0 to 100 |
| Average job or client value | Currency selector: US$, A$, NZ$, £ |
| Optional: receptionist cost per hour and hours per week | To compare with hiring |

### 5.2 Formulas

```
missed_calls_month   = calls_per_week x 4.33 x missed_pct
lost_from_calls      = missed_calls_month x booking_pct x avg_value
lost_from_slow_reply = web_leads_month x slow_loss_pct x booking_pct x avg_value
at_risk_month        = lost_from_calls + lost_from_slow_reply
plan_cost_month      = 1297 (AI Front Office monthly, from content/pricing.ts) + usage note
setup_cost           = 3500 (from content/pricing.ts)
jobs_to_break_even   = ceil(plan_cost_month / avg_value)
payback_months       = setup_cost / max(at_risk_month x recovery_share - plan_cost_month, 0)
receptionist_month   = hourly_cost x hours_per_week x 4.33 (only if both filled)
```

- **recovery_share** is a slider the visitor sets (default 50%, labeled "How much of that could you win back? Your guess"). We do not claim a recovery rate.
- If `payback_months` cannot be computed (the plan costs more than the estimate), show: "On these numbers, start smaller with the AI Receptionist Starter," and link it.
- Prices are read from `content/pricing.ts`, never hardcoded, so a price change updates the calculator.

### 5.3 Result copy

"You could have about **$[at_risk_month] a month** at risk. The AI Front Office costs $1,297 a month plus usage, which **[jobs_to_break_even] booked jobs** would cover. [If receptionist filled:] A receptionist for the same hours costs about $[receptionist_month] a month and still misses nights and weekends."

Buttons: "Book a strategy call", "Call the AI". Optional "Email me this result" (tag `calculator`, same as the missed-call calculator).

**Note under the result:** "An estimate from your numbers, not a promise. Phone, SMS and email usage is billed at cost."

---

## 6. New page copy

### 6.1 Trades (`/industries/trades`)

**SEO title:** AI Receptionist for Tradies and Contractors | Techieficial
**Meta:** You're on the tools, not the phone. Your AI team answers every call, chases every quote and books the job. For builders, sparkies, plumbers and more.

**H1:** You're on the tools. Your AI team is on the phone.

**Answer first:** Techieficial gives tradies and contractors an AI receptionist and follow-up team that answers every call, takes job details, books site visits and chases quotes until they're won or lost. It's built, trained and managed for you, and it tells callers it's an AI assistant when asked.

**Sub:** For builders, landscapers, renovators, electricians, plumbers and other trades in Australia, New Zealand and the UK.

**Pains:** missed calls while you're up a ladder; quotes that never get a second nudge; tyre-kickers eating your evenings; no time to ask for reviews.

**The workflow:** a call comes in, the AI Receptionist takes the job details, checks your service area, books a site visit or quote call into your calendar and texts a confirmation. You get a summary. The Follow-up Agent chases open quotes. After the job, the Reviews Agent asks for a review.

**Built for trades:** service-area checks by postcode; price ranges only, never firm quotes, unless you approve one; urgent-job transfer to your mobile; works with your existing number.

**Recommended:** AI Receptionist Starter for small crews. AI Front Office when you want quotes chased and reviews coming in too.

**Experience line (after owner approval):** "We've built lead systems for builders, including an 8-phase lead scoring and nurture system for a Queensland builder." Link to `/work`.

**FAQ:**
- **Will it give prices?** Only the ranges you approve. Firm quotes stay with you.
- **Can I keep my number?** Yes. Forward it, or keep answering and let the AI catch what you miss.
- **What if it's urgent?** You set the trigger words. It transfers to your mobile straight away.

### 6.2 Rental and letting agents (`/industries/rental-agents`)

**SEO title:** AI Receptionist for Letting and Rental Agents | Techieficial
**Meta:** Viewing requests, maintenance calls and landlord updates handled 24/7. An AI team for letting agents, built and managed for you.

**H1:** Viewings booked. Maintenance logged. Landlords updated.

**Answer first:** Techieficial gives letting and rental agencies an AI team that answers enquiries about listings, books viewings, logs maintenance requests and keeps landlords updated, all inside your CRM. It hands anything it can't answer to your team.

**Sub:** For letting agents, property managers and guaranteed-rent operators in the UK and US.

**Pains:** the phone rings non-stop with "is it still available?"; maintenance calls arrive after hours; landlords chase you for updates; follow-ups slip when the team is out on viewings.

**The workflow:** an enquiry comes in by phone, web or social. The AI answers from your listings, books a viewing, and sends a confirmation and reminder. Maintenance calls are logged and routed by urgency. Landlord onboarding, contract steps and updates run through automated pipelines.

**Proof:** "Founder's past work: we automated a London guaranteed-rent operation with 11 workflows and 5 pipelines, from landlord onboarding to SLA escalation, in 6 weeks." Link to the ARC London story on `/work` (after naming is approved).

**Never does:** approve applications, promise a property, or give legal or financial advice.

**Recommended:** AI Front Office.

**FAQ:**
- **We already use property software. Does this replace it?** No. It answers, books and follows up, and logs everything in the CRM. Connections to other software are scoped on the strategy call.
- **What about tenant data?** It stays in your CRM account. We don't sell or share it.
- **Can it handle emergencies like a leak at 2 am?** Yes. You set the emergency rules and it transfers or alerts your on-call contact.

### 6.3 Gyms and studios (`/industries/gyms`)

**SEO title:** AI Receptionist for Gyms and Fitness Studios | Techieficial
**Meta:** Every trial enquiry answered and booked, no-shows followed up, members kept engaged. An AI team for gyms, built and managed for you.

**H1:** More trials booked. Fewer no-shows.

**Answer first:** Techieficial gives gyms and studios an AI team that answers membership questions, books free trials, follows up no-shows and keeps members engaged with nurture messages. It runs in your CRM and hands anything personal to your staff.

**Sub:** For gyms, martial arts academies, boxing, yoga and fitness studios.

**Pains:** trial enquiries come in while you're coaching; trial no-shows never get rebooked; leads from ads go cold; members drift away quietly.

**The workflow:** a trial enquiry comes in, the AI answers membership questions, books a trial class and sends reminders. If they don't show, the Follow-up Agent rebooks them. New members get onboarding and nurture messages. After a good month, the Reviews Agent asks for a review.

**Proof:** "Founder's past work: booking with no-show follow-up, nurture and a member community for a martial arts gym with about 1,500 members and around 50 courses." Link to the SBG Atlanta story on `/work` (after naming is approved).

**Recommended:** AI Receptionist Starter, or AI Front Office for multi-location gyms.

**FAQ:**
- **Won't members miss the human touch?** The AI handles booking and reminders so your staff spend their time with members, not the phone.
- **Can it book into our class schedule?** It books into your CRM calendar. Connections to class booking software are scoped on the strategy call.
- **Does it handle cancellations?** Yes. Members can cancel or reschedule by text, and you see it in the CRM.

### 6.4 Law firms (`/industries/legal`, update)

**SEO title:** AI Intake and Receptionist for Law Firms | Techieficial
**Meta:** Answer every enquiry, take intake basics and book consultations 24/7. The AI never gives legal advice. Built and managed for you.

**H1:** Every enquiry answered. Every consultation booked.

**Answer first:** Techieficial gives small law firms an AI receptionist that answers every call, takes intake basics, books consultations and routes urgent matters to your team. It never gives legal advice and says it's an AI assistant.

**Sub:** For small firms in [OWNER: practice areas to name, e.g. personal injury, family law].

**Pains:** potential clients call other firms when you don't pick up; intake takes up paralegal time; after-hours calls go to voicemail.

**The workflow:** a call comes in, the AI takes contact details and basic matter type, runs a conflict-check handoff if you use one, books a consultation and sends a confirmation. Urgent matters transfer to the on-call contact.

**Never does:** give legal advice, assess a case, quote fees you haven't approved, or promise outcomes.

**Disclosure:** some US states require AI disclosure on certain calls. The AI says it's a virtual assistant at the start of every call for law firms.

**Recommended:** AI Front Office.

**FAQ:**
- **Is client information confidential?** It stays in your CRM account. Review your own confidentiality obligations before go-live; we configure what the AI may and may not collect.
- **Can it screen out matters we don't take?** Yes. You list the matter types you accept and it politely refers out the rest.
### 6.5 US home services (`/industries/home-services`, update)

Keep SITE_CONTENT_V3 section 2.10, with these edits: the sub now reads "For HVAC, plumbing, electrical, roofing and cleaning businesses in the US." Add the answer-first summary: "Techieficial gives home service businesses an AI receptionist and follow-up team that answers every call, triages emergencies, books jobs and chases quotes. It's built, trained and managed for you." Link the trades audience to `/industries/trades`.

### 6.6 Founding-client offer (`/founding`)

Use the page copy in `docs/PROOF_PACK.md` section 3 as written, after the owner approves the discount. Add: SEO title "Founding Client Offer: AI Front Office | Techieficial", `noindex` (the offer is temporary), and the announcement bar in section 1.3.

### 6.7 Project stories (`/work`, 09-011)

**Framework:**
- **Index H1:** Builds we've done.
- **Sub:** Real systems, built and delivered by our founder before Techieficial. Each one is shown with the client's permission or described without naming them.
- **Card:** industry, country, headline, 3 tags (what was built), "Watch the walkthrough".
- **Story page template:** label "Founder's past work"; who (named or anonymous); before; what was built; what changed (confirmed facts only); Loom video (lite embed, click to play); "What this means for you" (link to the matching industry page and offer); CTA "Book a strategy call".
- **Rules:** no quotes or star ratings; no numbers the owner hasn't confirmed; client data blurred in videos; Review schema never used. Content from `docs/PROOF_PACK.md` section 2.
- **Launch set:** the 4 ready stories (ARC London, SBG Atlanta, Elite Property Marketing, Artillery PH), each only after the owner confirms naming. Unconfirmed stories stay `draft: true`.

### 6.8 About (09-005)

Use SITE_CONTENT_V3 section 2.13. One addition under "How we work": "Every build on our project stories page was designed and delivered by our founder, personally." Founder section stays hidden until the owner approves it and adds a photo.

### 6.9 Contact and booking (09-009, 09-010)

Use SITE_CONTENT_V3 section 2.14, plus:
- **Working hours:** "We reply Monday to Friday, [OWNER: hours and time zone, e.g. 9 am to 6 pm US Eastern]. Your AI team answers 24/7." Hidden until the owner fills it in.
- **Public address:** hidden until the owner decides (Legal pages, 2.19). No home address.
- **Booking (09-010):** the Strategy Call calendar embed sits under a 4-field qualification form (business type, calls per month, biggest problem, budget range). Submitting the form reveals the calendar with the answers passed as hidden fields. The calendar link works without the form for visitors who skip it.

### 6.10 Flagship and receptionist pages (09-007, 09-008)

Already written in SITE_CONTENT_V3 sections 2.5 (AI Front Office) and the AI Receptionist Starter page. Two additions:
- **AI Front Office:** add a "Founding offer" callout linking to `/founding` while places remain.
- **AI Receptionist Starter (demo disclosure):** above the "Call the AI" button: "This is a demo line. It shows how your AI Receptionist would sound and behave. Calls may be recorded."

---

## 7. For Claude Code (implementation notes)

1. First, as a separate small change: remove dental and med spa from nav, mega-menu, footer, sitemap and llms.txt, and unpublish `/industries/dental-medspa`. **Owner approved this removal on Dec 2, 2026.** Ship it to the live branch as its own small change, after a green check and a preview the owner has seen.
2. Build order for W-B1 (session B): `/assessment` (section 4), then `/tools/roi-calculator` (section 5). Both read prices from `content/pricing.ts` and post to `/api/lead` with the existing payload keys in `docs/CRM_SETUP.md`.
3. New industry pages use the existing industry template; copy in section 6.
4. Add the redirects in 1.4 and the keyword targets in section 3 to each page's metadata.
5. Everything marked [OWNER] stays hidden in production until filled.

## 8. Owner approvals (W-M6)

Approved Dec 2, 2026:
- [x] Sitemap changes (section 1), including removing dental and med spa from the live site (ships with the v3 release; the live branch still needs the owner's go-ahead at release time)
- [x] Brand: final palette from Dec 1 (see section 2)
- [x] New hero trust line (section 2)
- [x] Assessment scoring and recommendation rules (section 4)
- [x] ROI calculator: "recovery share" as a visitor-set slider with no default claim

Still needed from the owner (keep these sections hidden until supplied):
- [ ] Law firms: list the practice areas to name
- [ ] Working hours and time zone for the contact page
