# W-T2: Sitemap v3.2, Keyword Map, New Page Copy, Assessment and ROI Logic

Dec 1, 2026 · v3.2 (W-G2 fixes applied, see section 9) · Status: APPROVED by owner Dec 2, 2026 (W-M6, T2 part). Open decisions and inputs are listed in section 8; anything they cover stays hidden until supplied. Covers launch-plan tasks 09-001, 09-003, 09-005 to 09-011 and 09-025.

**How this fits:** `docs/SITE_CONTENT_V3.md` stays the source of truth for every page it already covers (home, AI team, offers, product pages, Demo Lab, Inside, services, home services, agencies, academy, about, contact, FAQ, blog, legal). This file adds only what is new or changed since then: the active-niche update, new pages, the keyword map, the assessment and the ROI calculator. Where this file and SITE_CONTENT_V3 disagree, this file wins.

**Rules applied:** no em dashes; "CRM" in all public copy; no invented metrics, clients or testimonials; demo content labeled as demo; dental and med spa not marketed; no absolute promises ("every call", "never misses"); AI disclosed at the start of every call.

---

## 1. Sitemap v3.2 (09-001)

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
| Not adding `/integrations` and `/resources` at launch | Thin pages hurt SEO. Instead, every industry page gets a "Works with your tools" FAQ (section 6). Revisit a compatibility page after launch (owner decision, section 8) |

### 1.2 Full launch sitemap

| URL | Page | Primary CTA | Conversion goal | Status |
| --- | --- | --- | --- | --- |
| `/` | Home | Interview the AI team (owner decision, section 8) | Demo test, strategy call | Exists |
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
| `/industries/legal` | Law firms | Book a strategy call | Call | Update (owner decision, section 8) |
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
- **Founding offer:** a closable announcement bar while places remain: "Founding offer: 3 businesses get the AI Front Office at half the setup price. Apply." Controlled by `site.config.ts` (`foundingPlacesLeft`, hidden at 0). The count must be real and never reset. The `/founding` page shows the regular price next to the founding price, who qualifies and what the founding client agrees to.

### 1.4 Redirects to add

| From | To | Type |
| --- | --- | --- |
| `/case-studies`, `/case-studies/*` | `/work`, `/work/*` | 301 |
| `/industries/dental-medspa` | none (unpublished; returns 404) | |
| `/industries/tradies` | `/industries/trades` | 301 |

---

## 2. Homepage wireframe (09-003)

Keep the 12-section order in SITE_CONTENT_V3 section 2.1, with four edits:

1. **Section 5 "We run on it":** link to `/inside` and `/work` ("See builds we've done").
2. **Section 6 "Offers preview":** add a fourth card, "Founding offer: 3 places", linking to `/founding` while places remain.
3. **Under the hero buttons:** replace "Trusted by service businesses in the US, UK, Canada, Australia and New Zealand" with **"Built by a CRM architect who has delivered 13+ client systems across the US, UK, Canada, Australia and New Zealand."** The old line implies Techieficial already has those clients; the new one is the founder's track record.
4. **Under the hero sub (new):** one plain line so a cold visitor knows what is sold before the metaphor: "We set up, run and improve AI agents inside your CRM, starting with answering, follow-up and reviews." Keeps the wider "Automate with AI" positioning (more agents to come) while naming what ships today.

**Brand (resolved Dec 1, 2026):** dark #0A0B14, primary violet #6D4AFF, signature cyan #22D3EE shown side by side, no violet-to-cyan gradient on buttons or the logo. Full spec in `ops/TECHIEFICIAL_WEBSITE_TASKS.md` and `ops/TECHIEFICIAL_EMAIL_TEMPLATES.md`.

---

## 3. Keyword map (09-025)

One primary keyword per page, so pages don't compete with each other. **Search volumes are not included:** they were not checked. Validate the primaries in Google Keyword Planner (free with a Google Ads account) before final copy, then track them in Search Console after launch. Pages with similar terms (home, receptionist profile, Starter, AI Front Office) must each answer a different intent: home = managed outcome, profile = what the agent does, Starter = small-business pricing, AI Front Office = fully managed package.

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
| `/industries/home-services` | AI receptionist for home services | AI receptionist for HVAC, AI answering service for plumbers | Commercial | US |
| `/industries/trades` | AI receptionist for tradies | missed calls tradie, answering service for builders | Commercial | AU, NZ, UK (validate UK wording) |
| `/industries/rental-agents` | AI receptionist for letting agents | property management answering service, tenant enquiry automation | Commercial | UK, US |
| `/industries/gyms` | AI receptionist for gyms | gym lead follow-up, fitness studio trial booking | Commercial | US, AU, UK, NZ |
| `/industries/legal` | law firm answering service | AI receptionist for law firms, after-hours legal intake | Commercial | US |
| `/tools/missed-call-calculator` | missed call cost calculator | cost of missed calls | Informational | All |
| `/tools/roi-calculator` | AI receptionist ROI calculator | AI receptionist vs receptionist cost | Commercial | All |
| `/assessment` | lead leak assessment for service businesses | missed lead checklist, lead response check | Informational | All |
| `/audit` | free lead response audit | mystery shop my business (only with the owner's written OK) | Commercial | All |
| `/agencies` | white label AI receptionist | white label CRM automation | Commercial | US, UK, AU |
| `/academy` | learn AI automation for business | AI training for small business staff | Informational | All |
| `/work` | CRM automation case studies | CRM automation examples | Commercial | All |
| Blog post 1 | how to work out the cost of missed calls | missed calls statistics | Informational | All (links to the calculator, doesn't compete with it) |
| Blog post 2 | AI receptionist vs answering service | answering service alternatives | Commercial | All |
| Blog post 3 | CRM automation for small business | what is CRM automation | Informational | All |

**On-page rules for every page:** primary keyword in the title (under 60 characters, "Page | Techieficial"), H1 or first paragraph, meta description (under 155 characters) and URL where natural. One H1. An "answer first" summary of 2 to 3 sentences at the top of every industry and AI team page for AI search.

---

## 4. Assessment (`/assessment`)

**SEO title:** Lead Leak Assessment for Service Businesses | Techieficial

**H1:** Where are your leads slipping away?

**Sub:** 8 quick questions. Get a score for answering, speed, follow-up and reviews, plus what would help most, even if that's nothing from us. Takes about 2 minutes.

### 4.1 Questions and scoring

Each answer adds points to a **leak score** per area (shown to the visitor) and to the **qualification score** (0 to 10, internal, used for routing and the CRM tag). Questions 1 to 6 are the diagnosis; 7 and 8 are about fit and can be answered "Not sure yet".

| # | Question | Answers (leak points / qualification points) |
| --- | --- | --- |
| 1 | What kind of business do you run? | Home services; Trades or contracting; Rental or letting agency; Gym or studio; Law firm (all: 0 / 2 fit) · Other local service business (0 / 1) · Something else (0 / 0) |
| 2 | Roughly how many calls and enquiries do you get a month? | Under 30 (0 / 0) · 30 to 99 (0 / 1) · 100 to 300 (0 / 2) · Over 300 (0 / 2) |
| 3 | What happens when you can't answer the phone? | Someone always answers (Answering 0) · It goes to voicemail and we call back (Answering 2) · It goes to voicemail and we often don't call back (Answering 3) · Not sure (Answering shown as "Unknown", 0 points) |
| 4 | How fast do you usually reply to website and social enquiries? | Within 5 minutes (Speed 0) · Within an hour (Speed 1) · Same day (Speed 2) · Next day or later (Speed 3) · We don't get these (Speed "Not applicable", 0) |
| 5 | What happens to quotes or enquiries that don't book straight away? | We follow up several times (Follow-up 0) · We follow up once (Follow-up 1) · We rarely follow up (Follow-up 3) |
| 6 | How do you ask customers for reviews after a job? | Automatically after every completed job (Reviews 0) · Sometimes, by hand (Reviews 1) · We don't really ask (Reviews 3) |
| 7 | What could you invest each month to fix this? | Under $300 (qual 0) · $300 to $1,299 (qual 1) · $1,300 to $2,500 (qual 2) · Over $2,500 (qual 2) · Not sure yet (qual 0) |
| 8 | When do you want this fixed? | This month (qual 2) · In the next 3 months (qual 1) · Just exploring (qual 0) |

**Pain points for qualification:** if 2 or more of Answering, Speed, Follow-up or Reviews score 2 or more, add 2; if only 1 does, add 1; else 0. Total qualification = Q1 + Q2 + pain + Q7 + Q8 (maximum 10).

### 4.2 Result screen

Show 4 bars (Answering, Speed, Follow-up, Reviews) as **Low, Medium or High leak** (0 = Low, 1 to 2 = Medium, 3 = High), or **Unknown / Not applicable** where answered that way. Then one recommendation:

| Rule (first match wins) | Recommendation | Next step |
| --- | --- | --- |
| Q1 = "Something else" | Newsletter and Playbook | "Get the AI Receptionist Playbook" |
| No area is Medium or High | **No urgent leak found** | "Your basics look covered. Keep doing what you're doing." Optional link to the free newsletter. No paid offer |
| Q7 under $300, or Q2 under 30 | AI Receptionist Playbook ($97) or Missed-Call Text-Back ($297) | Product page |
| Q7 over $2,500 and the visitor ticks "I also want more leads from ads" (optional checkbox on the result screen) | AI Growth Team | "Apply for a strategy call" |
| 2+ areas Medium or High and Q7 $1,300 or more | AI Front Office | Demo Lab, then "Book a strategy call". Show "from $3,500 setup + $1,297/month plus usage" next to it |
| Q7 "Not sure yet" | Recommendation by leak only (Starter if 1 area, Front Office if 2+), with "See pricing" before any call CTA | Pricing, then "Call the AI" |
| Anything else | AI Receptionist Starter | "Call the AI" then product page. [OWNER: confirm Starter's monthly price fits the $300 to $1,299 band] |

**Ties:** if two or more areas share the highest score, name them all ("Your biggest leaks are answering and follow-up"). Display order: Answering, Speed, Follow-up, Reviews.

**Result copy template:** "Your biggest leak is **[highest area(s)]**. [One line per Medium or High area from the table below]. What would help most: **[recommendation]**."

| Area | High-leak line |
| --- | --- |
| Answering | "Calls that go to voicemail often go to the next business on the list. Your AI Receptionist picks up when you can't, day or night." |
| Speed | "The longer a lead waits, the colder it gets. Your Lead Responder replies within minutes, day or night." |
| Follow-up | "Most quotes need more than one nudge. Your Follow-up Agent follows up on a set schedule until they book, reply or opt out." |
| Reviews | "Most customers don't leave a review unless asked. Your Reviews Agent asks every customer after a completed job." |

**Note under the result:** "This is a guide based on your answers, not a promise of results. Your scores are self-reported, not measured."

### 4.3 Lead capture and CRM

Show the full result first, then: "Want this sent to you with a short plan?" Fields: first name, email, phone (optional), marketing consent and SMS consent (both separate, both unchecked; sending the requested result does not need either). POST to `/api/lead` with `source: assessment`, `tag: engine-builder`, `business_type` (Q1), `main_goal` (highest leak area), `budget_range` (Q7), `selected_services` (recommendation), `product_interest` (recommendation), plus UTMs. Tag `lead-qualified` only when qualification is 7 or more **and** pain is 1 or more; 3 or less adds `lead-unqualified`. No personal data is stored before the visitor submits.

**Test cases for W-B1 (must pass):** all four areas Low → "No urgent leak found"; 2 Medium areas + $300 to $1,299 → Starter, not Front Office; 2 Medium + over $2,500 + ads ticked → Growth Team; tie between two areas → both named; "Not sure" on Q3 → Unknown bar, no points; qualification 8 with zero pain → no `lead-qualified` tag.

---

## 5. ROI calculator (`/tools/roi-calculator`)

**SEO title:** AI Receptionist ROI Calculator | Techieficial

**H1:** Would an AI team pay for itself?

**Sub:** Put in your own numbers. See what missed calls and slow replies may cost you in profit, and whether fixing it covers the cost. Sometimes the honest answer is no.

### 5.1 Inputs (all blank by default, no pre-filled assumptions)

| Input | Notes |
| --- | --- |
| Calls per week | Number. Helper: "Count each caller once, not repeat calls or spam." |
| % of calls you miss | Your best guess, 0 to 100 |
| Web and social enquiries per month | Number. Helper: "Don't count people who also called." |
| % of those you think you lose to slow replies | Your best guess, 0 to 100 |
| % of answered enquiries that turn into a paid job | Your rate, 0 to 100 |
| Average job or client value | Number |
| Profit margin per job (%) | Required. Revenue isn't profit |
| How much of the lost work could you win back? (%) | Slider, starts empty. "Your guess. We don't claim a recovery rate." |
| Optional: expected monthly usage (US$) | Phone, SMS and email usage. If blank, results say "before usage" |
| Optional: receptionist cost per hour and hours per week | To compare with hiring |

All Techieficial prices are shown in **US$** with the currency code on every line. Visitor values (job value, receptionist cost) use the currency the visitor picks (US$, A$, NZ$, £); the result notes "Our prices are in US$. Convert at today's rate to compare."

### 5.2 Formulas

```
missed_calls_month   = calls_per_week x 4.33 x missed_pct
lost_jobs_calls      = missed_calls_month x paid_job_pct
lost_jobs_web        = web_leads_month x slow_loss_pct x paid_job_pct
profit_per_job       = avg_value x margin_pct
profit_at_risk_month = (lost_jobs_calls + lost_jobs_web) x profit_per_job
profit_recovered     = profit_at_risk_month x recovery_pct
monthly_fee          = 1297 (AI Front Office monthly, from content/pricing.ts) + usage (0 if blank)
setup_cost           = 3500 (from content/pricing.ts)
net_month            = profit_recovered - monthly_fee
jobs_to_cover_fee    = ceil(monthly_fee / profit_per_job)       (only if profit_per_job > 0)
payback_months       = setup_cost / net_month                   (only if net_month > 0)
first_year_cost      = setup_cost + 12 x monthly_fee
receptionist_month   = hourly_cost x hours_per_week x 4.33      (only if both filled)
```

- Percentages are entered 0 to 100 and divided by 100. Reject negatives and blanks in required fields with a clear message.
- Prices are read from `content/pricing.ts`, never hardcoded, so a price change updates the calculator.
- Profit and fees are only compared when the visitor picks US$; otherwise show both side by side with the conversion note.

### 5.3 Result copy

If `net_month > 0`: "On your numbers, about **[profit_at_risk_month] a month** in profit is at risk, and you think you could win back **[profit_recovered]**. The AI Front Office costs US$1,297 a month [plus usage / including your usage estimate] and US$3,500 to set up. About **[jobs_to_cover_fee] extra paid jobs** a month cover the monthly fee, and setup pays back in about **[payback_months] months**. First-year cost: US$[first_year_cost] [before usage]."

If `net_month <= 0`: "On these numbers, the AI Front Office wouldn't pay for itself. That's a useful answer. You could look at a smaller option, fix your follow-up by hand, or keep things as they are." Links: "Compare all offers" (no push to a specific product).

If receptionist filled: "For comparison, a receptionist for [hours_per_week] hours a week costs about [receptionist_month] a month."

Buttons (only when `net_month > 0`): "Book a strategy call", "Call the AI". Optional "Email me this result" (tag `calculator`, same as the missed-call calculator).

**Note under the result:** "An estimate from your own numbers, not a promise."

---

## 6. New page copy

**Applies to every industry page:**
- **Disclosure line** (near the demo or call button): "Your AI receptionist tells every caller it's an AI assistant at the start of the call. Calls may be recorded and transcribed; callers who don't want that can ask for a callback from your team."
- **"Works with your tools" FAQ:** "**Do I have to switch software?** No. Your AI team runs in a CRM account we set up and manage. It can work alongside your existing calendar, job or property software; exactly what connects is confirmed before you pay, not after."
- **"What if it can't help?" FAQ:** "It hands the caller to your team, takes a message, or books a callback, following rules you approve. You get the details by text."

### 6.1 Trades (`/industries/trades`)

**SEO title:** AI Receptionist for Tradies and Contractors | Techieficial
**Meta:** You're on the tools, not the phone. Your AI team picks up when you can't, chases quotes and books the job. For builders, sparkies, plumbers and more.

**H1:** You're on the tools. Your AI team is on the phone.

**Answer first:** Techieficial gives tradies and contractors an AI receptionist and follow-up team that picks up when you can't, takes job details, books site visits and follows up on quotes. It's set up, trained and managed for you, and it tells callers up front that it's an AI assistant.

**Sub:** For builders, landscapers, renovators, electricians, plumbers and other trades in Australia, New Zealand and the UK.

**Pains:** missed calls while you're up a ladder; quotes that never get a second nudge; tyre-kickers eating your evenings; no time to ask for reviews.

**The workflow:** a call comes in, the AI Receptionist takes the job details, checks your service area, books a site visit or quote call into your calendar and texts a confirmation. You get a summary. The Follow-up Agent follows up on open quotes on a schedule you set. After the job, the Reviews Agent asks for a review.

**Built for trades:** service-area checks by postcode; price ranges only, never firm quotes, unless you approve one; urgent-job transfer to your mobile; works with your existing number.

**Recommended:** AI Receptionist Starter for small crews. AI Front Office when you want quotes followed up and reviews requested too.

**Experience line (after owner approval):** "Founder's past work: lead scoring and nurture for a Queensland builder, so new enquiries were sorted and followed up without the owner chasing them." Link to `/work`.

**FAQ:**
- **Will it give prices?** Only the ranges you approve. Firm quotes stay with you.
- **Can I keep my number?** Yes. Forward it, or keep answering and let the AI catch what you miss.
- **What if it's urgent?** You set the trigger words and it transfers to your mobile. If you don't pick up, it takes the details, tells the caller when to expect a call back and texts you straight away.

### 6.2 Rental and letting agents (`/industries/rental-agents`)

**SEO title:** AI Receptionist for Letting and Rental Agents | Techieficial
**Meta:** Viewing requests, maintenance calls and landlord updates handled around the clock. An AI team for letting agents, set up and managed for you.

**H1:** Viewings booked. Maintenance logged. Landlords updated.

**Answer first:** Techieficial gives letting and rental agencies an AI team that answers enquiries about listings, books viewings, logs maintenance requests and keeps landlords updated, all inside your CRM. It hands anything it can't answer to your team.

**Sub:** For letting agents, property managers and guaranteed-rent operators in the UK and US.

**Pains:** the phone rings non-stop with "is it still available?"; maintenance calls arrive after hours; landlords chase you for updates; follow-ups slip when the team is out on viewings.

**The workflow:** an enquiry comes in by phone, web or social. The AI answers from the listing details you approve, books a viewing, and sends a confirmation and reminder. Maintenance calls are logged and routed by urgency. Landlord onboarding, contract steps and updates run through automated pipelines.

**Proof:** "Founder's past work: we automated a London guaranteed-rent operation with 11 workflows and 5 pipelines, from landlord onboarding to SLA escalation, in 6 weeks." Link to the ARC London story on `/work` (after naming is approved).

**Never does:** approve or screen applications, promise a property, or give legal or financial advice. Those decisions stay with your team.

**Recommended:** AI Front Office.

**FAQ:**
- **We already use property software. Does this replace it?** No. Your property software stays the main record. The AI answers, books and follows up, and logs everything in the CRM. What connects to your software is confirmed before you pay.
- **What about tenant data?** It's stored in the CRM account we manage for you. Call audio and messages are processed by the CRM's phone and AI providers to run the service. We don't sell it or use it for anything else. Details are in our privacy policy. [OWNER: confirm account ownership and data export on cancellation]
- **Can it handle emergencies like a leak at 2 am?** Yes. You set the emergency rules and it transfers to your on-call contact. If they don't answer, it moves to the next contact on your list and logs every attempt.

### 6.3 Gyms and studios (`/industries/gyms`)

**SEO title:** AI Receptionist for Gyms and Fitness Studios | Techieficial
**Meta:** Trial enquiries answered and booked, no-shows invited back, members kept engaged. An AI team for gyms, set up and managed for you.

**H1:** More trials booked. More no-shows back on the mat.

**Answer first:** Techieficial gives gyms and studios an AI team that answers membership questions, books free trials, invites no-shows to rebook and keeps members engaged with nurture messages. It runs in your CRM and hands anything personal, like injuries or billing, to your staff.

**Sub:** For gyms, martial arts academies, boxing, yoga and fitness studios.

**Pains:** trial enquiries come in while you're coaching; trial no-shows never get rebooked; leads from ads go cold; members drift away quietly.

**The workflow:** a trial enquiry comes in, the AI answers membership questions, books a trial class and sends reminders. If they don't show, the Follow-up Agent invites them to pick a new time. New members get onboarding and nurture messages. After a good month, the Reviews Agent asks for a review. Anyone can opt out by replying STOP.

**Proof:** "Founder's past work: booking with no-show follow-up, nurture and a member community for a martial arts gym with about 1,500 members and around 50 courses." Link to the SBG Atlanta story on `/work` (after naming is approved).

**Recommended:** AI Receptionist Starter, or AI Front Office when you also want no-show and ad lead follow-up.

**FAQ:**
- **Won't members miss the human touch?** The AI handles booking and reminders so your staff spend their time with members, not the phone.
- **Can it book into our class schedule?** It books into your CRM calendar with class limits you set. What connects to your class booking software is confirmed before you pay.
- **Does it handle cancellations?** Yes. Members can cancel or reschedule by text, and you see it in the CRM.

### 6.4 Law firms (`/industries/legal`, update)

**Owner decision first (section 8):** publish this page at launch, or hold it until intake rules and data terms are reviewed by a lawyer.

**SEO title:** Law Firm Answering Service with AI | Techieficial
**Meta:** Answer more enquiries, capture intake basics and book consultations around the clock. The AI never gives legal advice. Set up and managed for you.

**H1:** Fewer enquiries lost to voicemail. Consultations booked on your rules.

**Answer first:** Techieficial gives small law firms an AI receptionist that answers calls, takes contact details and basic matter type, books consultations under your rules and routes urgent matters to your team. It never gives legal advice and tells callers at the start that it's an AI assistant.

**Sub:** For small firms in [OWNER: practice areas to name, e.g. personal injury, family law].

**Pains:** potential clients call other firms when you don't pick up; intake takes up paralegal time; after-hours calls go to voicemail.

**The workflow:** a call comes in, the AI says it's an AI assistant, takes contact details and basic matter type only (no case facts), and either books a consultation or, if your firm runs conflict checks, holds the booking until your team clears it. Urgent matters transfer to the on-call contact.

**Never does:** give legal advice, assess a case, collect case facts beyond what you approve, quote fees you haven't approved, or promise outcomes.

**Recommended:** AI Front Office.

**FAQ:**
- **Is client information confidential?** Only the basics you approve are collected, and they're stored in the CRM account we manage for you. Call audio and messages are processed by the CRM's phone and AI providers to run the service. Check your own professional obligations before go-live; we'll set what the AI may and may not ask.
- **Can it screen out matters we don't take?** Yes. You list the matter types you accept and it politely refers out the rest.

### 6.5 US home services (`/industries/home-services`, update)

Keep SITE_CONTENT_V3 section 2.10, with these edits: the sub now reads "For HVAC, plumbing, electrical, roofing and cleaning businesses in the US." Add the answer-first summary: "Techieficial gives home service businesses an AI receptionist and follow-up team that picks up when you can't, flags emergencies to your on-call tech, books jobs into open slots and follows up on quotes. It's set up, trained and managed for you." Replace any "answers every call" wording on the existing page with "picks up when you can't". Add the urgent-call FAQ from 6.1 (transfer, then message and text if no answer). Link the trades audience to `/industries/trades`.

### 6.6 Founding-client offer (`/founding`)

Use the page copy in `docs/PROOF_PACK.md` section 3 as written, after the owner approves the discount. Add: SEO title "Founding Client Offer: AI Front Office | Techieficial", `noindex` (the offer is temporary), the announcement bar in section 1.3, and a terms box: regular price, founding price, number of places left (real), who qualifies, what the founding client agrees to (for example a feedback call and, if happy, a case study), minimum term and cancellation [OWNER].

### 6.7 Project stories (`/work`, 09-011)

**Framework:**
- **Index H1:** Builds we've done.
- **Sub:** Real systems, built and delivered by our founder before Techieficial. Each one is shown with the client's permission or described without naming them.
- **Card:** industry, country, headline, 3 tags (what was built), "Watch the walkthrough".
- **Story page template:** label "Founder's past work" at the top; who (named or anonymous); before; what was built (say which parts were automation and which used AI); what changed (confirmed facts only); Loom video (lite embed, click to play); "What this means for you" (link to the matching industry page and offer); CTA "Book a strategy call".
- **Rules:** no quotes or star ratings; no numbers the owner hasn't confirmed; client data blurred in videos; Review schema never used. Content from `docs/PROOF_PACK.md` section 2.
- **Launch set:** the 4 ready stories (ARC London, SBG Atlanta, Elite Property Marketing, Artillery PH), each only after the owner confirms naming. Unconfirmed stories stay `draft: true`.

### 6.8 About (09-005)

Use SITE_CONTENT_V3 section 2.13. One addition under "How we work": "Every build on our project stories page was designed and delivered by our founder, personally." Founder section stays hidden until the owner approves it and adds a photo. Recommended: approve it before launch; a named founder with a photo is the strongest trust signal a new agency has.

### 6.9 Contact and booking (09-009, 09-010)

Use SITE_CONTENT_V3 section 2.14, plus:
- **Working hours:** "We reply Monday to Friday, [OWNER: hours and time zone, e.g. 9 am to 6 pm US Eastern]. Your AI team answers around the clock." Hidden until the owner fills it in. Must be filled before taking payments.
- **Public address:** hidden until the owner decides (Legal pages, 2.19). No home address.
- **Booking (09-010):** the Strategy Call calendar shows straight away, with an optional 4-field form above it (business type, calls per month, biggest problem, budget range). Answers, if given, pass as hidden fields. Skipping the form never blocks booking. One line explains why we ask: "Optional. Helps us prepare so the call is useful."

### 6.10 Flagship and receptionist pages (09-007, 09-008)

Already written in SITE_CONTENT_V3 sections 2.5 (AI Front Office) and the AI Receptionist Starter page. Additions:
- **AI Front Office:** add a "Founding offer" callout linking to `/founding` while places remain.
- **AI Front Office, "What you get" table (new):** split into "We do" (discovery, scripts you approve, routing rules, setup and testing before go-live, monitoring, monthly tuning, support), "The CRM provides" (phone, SMS, email, AI voice and chat, calendar) and "You do" (approve scripts and rules, answer transfers, give feedback). [OWNER: confirm support hours, response time, minimum term, cancellation and data export]
- **AI Front Office, price box:** "US$3,500 setup + US$1,297/month. Phone, SMS and email usage billed at cost." plus one worked example labeled "Example only" once real usage rates are confirmed.
- **AI Receptionist Starter (demo disclosure):** above the "Call the AI" button: "This is a demo line. It shows how your AI Receptionist would sound and behave. Calls may be recorded."

---

## 7. For Claude Code (implementation notes)

1. First, as a separate small change: remove dental and med spa from nav, mega-menu, footer, sitemap and llms.txt, and unpublish `/industries/dental-medspa`. **Owner approved this removal on Dec 2, 2026.** Ship it to the live branch as its own small change, after a green `npm run check` and a preview the owner has seen.
2. Build order for W-B1 (session B): `/assessment` (section 4, including the test cases in 4.3), then `/tools/roi-calculator` (section 5). Both read prices from `content/pricing.ts` and post to `/api/lead` with the existing payload keys in `docs/CRM_SETUP.md`.
3. New industry pages use the existing industry template; copy in section 6, including the 3 shared FAQ items at the top of section 6.
4. Add the redirects in 1.4 and the keyword targets in section 3 to each page's metadata.
5. Everything marked [OWNER] stays hidden in production until filled. Items still open in section 8 stay hidden or use the default noted there.
6. Search the whole site copy for "every call", "every enquiry", "never misses", "under a minute" and "virtual assistant" and apply the section 9 replacements.

## 8. Owner approvals (W-M6)

**Approved Dec 2, 2026:**
- [x] Sitemap changes (section 1), including removing dental and med spa from the live site
- [x] New hero trust line and the plain "what we do" line (section 2)
- [x] Assessment scoring and recommendation rules (section 4)
- [x] ROI calculator: profit-based model, blank recovery slider, honest "doesn't pay for itself" result (section 5)
- [x] All new page copy in section 6 and the W-G2 fixes in section 9
- [x] Brand: resolved Dec 1 (section 2)

**Still open (build with the default; anything without a default stays hidden):**
- [ ] Homepage CTA: keep "Interview the AI team" as the main button, or lead with "Try the live demo". Default: as written; A/B test in W-A9
- [ ] Law firms: publish at launch, or hold until a lawyer reviews intake rules and data terms. If publishing, list the practice areas to name. Default: page stays `draft: true`
- [ ] Working hours and time zone for the contact page (needed before taking payment). Default: hidden
- [ ] Commercial terms for the AI Front Office page: minimum term, cancellation, refunds, support hours and response time, who owns the CRM account and number, data export on exit. Default: hidden
- [ ] Starter monthly price fits the assessment's $300 to $1,299 band
- [ ] "AI Front Office" name: Avoca (avoca.ai) uses "The AI Front Office for Service Businesses". Keep, rename or differentiate before copy is final
- [ ] Compatibility page after launch (yes/no)

## 9. W-G2 changes log (Dec 1, 2026)

Source: "W-G2 Skeptical Buyer Critique - Techieficial" (Google Drive, ChatGPT, Nov 29). Each point was checked against this doc.

**Applied in v3.2**
- Absolute promises removed: "answers every call/every one" → "picks up when you can't"; "replies in under a minute" → "replies within minutes"; "keeps going until they book or say no" → "follows up on a set schedule until they book, reply or opt out"; law H1 no longer promises "every consultation booked".
- AI disclosure: always at the start of the call (trades said "when asked"; law said "virtual assistant"). Unverified legal claim "some US states require AI disclosure" removed.
- Reviews: neutral wording ("asks every customer after a completed job"), no "happy customers" selection.
- Gyms: no-shows are invited to rebook, not rebooked automatically; STOP opt-out stated.
- Assessment: zero-leak result now says no action needed (was a paid Starter recommendation); Growth Team rule moved above Front Office (it could never fire); budget bands realigned so Front Office ($1,297/month) isn't recommended under its price; ties and "Not sure" defined; `lead-qualified` now needs real pain; separate marketing and SMS consent; test cases added.
- ROI calculator: profit, not revenue (margin input); usage input; setup and first-year cost shown; recovery slider starts empty (v3.1 had a 50% default that contradicted its own approval note); payback only when positive; honest "doesn't pay for itself" result with no product push; receptionist line no longer claims "misses nights and weekends"; currency labels.
- Data and integration answers: no more "It stays in your CRM account" as a full answer; processing by the CRM's providers stated; "confirmed before you pay" replaces "scoped on the strategy call"; emergency fallback chain when nobody answers.
- Booking form is optional and never blocks the calendar.
- Keywords: home services primary broadened beyond HVAC; law and assessment primaries narrowed to what the pages actually offer; blog post 1 no longer competes with the calculator; `/work` keyword now "CRM automation case studies".
- Founding offer: real count, regular price shown, terms box.

**Sent to the owner (section 8):** homepage CTA, law firm timing, commercial terms, Starter price band, "AI Front Office" name, compatibility page.

**Not applied, with reason**
- Rewrite the homepage around receptionist and follow-up only: conflicts with the owner's Dec 1 positioning ("Automate with AI" = AI agents across the whole business). Added one plain line naming what ships today instead.
- Move budget and urgency out of the assessment entirely: kept, because routing needs them; "Not sure yet" added so nobody is forced to give a number.
- Remove academy, white label and add-ons from the buyer journey: they are already secondary (mega-menu and footer), not in the main path.
- Full data-flow map, DPA, incident process: belongs in the legal pages (Legal Drafts, lawyer review), not page copy.
- Review of W-T1 docs and SITE_CONTENT_V3: they weren't supplied to ChatGPT, so the critique couldn't check them. Re-run W-G2 on those once T1 is in hand, if wanted.
