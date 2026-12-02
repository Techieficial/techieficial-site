# Page System v4: How Techieficial pages are built

Dec 2, 2026 · Status: direction approved by the owner (Dec 2). All four AI employee pages are built on branch `design/page-system`. Not live yet: the owner says when · Applies to the live site (branch `claude/techieficial-marketing-site-exbrsa`). Never push live without the owner's go-ahead.

## 1. Why this exists

The owner's review (Dec 2) of the live inner pages:
- The footer looked messy and unaligned.
- In dark mode, sections ran into each other.
- Pages listed facts but did not sell: no clear offer, purpose, process or reason to buy. They felt like one long page split into URLs.
- He asked for motion that demonstrates the process and for text that builds confidence.

Two earlier attempts were rejected:
1. A standard "eyebrow label, card grid, numbered steps" layout. Rejected: too close to vahubpro.com, which was a reference for organisation only.
2. A "personnel file" look (ID badge, ruled lists, tables). Rejected: too dry, the content was still presented as lists.

**Lesson: show the product working. Do not present features as lists.**

## 2. The direction: follow one lead

Every AI employee page follows **one example lead from first message to booked job**. The story is the structure, and each section shows a real moment instead of describing a feature.

Design rules:
- **One headline and one short line per section.** No small label above headings (at most the one pill in the hero).
- **Each section has its own layout.** No layout is used twice on a page.
- **One accent** (violet #6D4AFF). **Cyan #22D3EE only for "live" and "done" signals.** No multi-colour gradients.
- **Motion only where it tells the story:** the hero notifications, the two lanes playing at different speeds, the stage that follows the reader's scroll, the steps arriving in order, the working switch. No blanket fade-ins. Everything respects `prefers-reduced-motion`.
- **Frames:** main visuals sit in a "tray and screen" frame (`Bezel` in `components/agent/parts.tsx`). Buttons and chips are pills, cards are 16 to 24px, frames are 32px.
- **Honesty:** example content says so once in its section ("Example scenario", "Demo conversation"). No invented stats, clients or reviews. Wording follows T2 v3.2 (no "every call", "under a minute", "never misses").
- **All copy lives in `content/`.** Light and dark themes both pass axe.
- Hero rule: headline of 2 lines or fewer, one line under it of 20 words or fewer, 2 buttons, nothing else.

## 3. AI employee page: the 8 sections

Built in `app/ai-team/[slug]/page.tsx` from `content/team.ts`. Sections without content are left out.

| # | Section | What the visitor sees | Component | Content field |
| --- | --- | --- | --- | --- |
| 1 | Hero | Pill with the employee's name and "On shift 24/7", outcome headline, one line, 2 buttons. On the right, the owner's phone: example notifications arrive one by one and the clock keeps up | `LockScreen` | `h1`, `sub`, `phone` |
| 2 | Same message. Two endings. | Two lanes on one panel: "No one on shift" (the lead goes cold overnight) and "On shift" (booked in minutes). The lanes play at different speeds | `Endings` | `story.endings` |
| 3 | What happened in those minutes | Scroll story. Chapters on the left; on wide screens a stage on the right stays in view and builds the conversation, the lead details, the calendar and the summary as each chapter is reached. On small screens each chapter shows its own piece | `Story`, `StoryController` | `story.journey` |
| 4 | Your rules. It follows them. | Five rules, each shown the way a customer or the owner meets it. Five kinds, always in this order: `bubble` (what it says), `exchange` (a short back-and-forth with its result), `plain` (icon and two lines), `chips` (what it will and won't do), `switch` (a working control) | `Rules`, `RuleSwitch` | `story.rules.items` |
| 5 | From first call to first shift | Four steps on one line (who does each), then the founder's track-record line | `Onboarding` | `teamPage.profile.onboarding` |
| 6 | Hire it with the rest of the team | The four AI employees with this one marked, next to the offer and its price from `content/pricing.ts` | `Hire` | `hire` |
| 7 | Questions owners ask | 5 or 6 questions, FAQPage schema | `FAQAccordion` | `faqs` |
| 8 | Closing call to action | One solid violet block, 2 buttons | `AccentCTA` | `cta` |

AI employees whose `story` is not written yet show a simpler "What it does" section in place of sections 2 to 4. All four have one today.

### The four stories

Each page follows one example customer. The hero phone previews the same story, so the page reads as one piece.

| Page | Example | Lost lane | Won lane |
| --- | --- | --- | --- |
| AI Receptionist | James calls at 2:14 AM about a leaking water heater | Voicemail, he books another plumber before the owner wakes up | Picked up, checked it is not an emergency, booked for 8:00 AM, 3 minutes |
| AI Lead Responder | Maria messages on Instagram at 9:42 PM about AC repair | Reply the next morning, she has booked someone else | Replied, qualified and booked in 4 minutes |
| AI Follow-up Agent | Dan's roof repair quote goes quiet on Monday | Nobody follows up, he hires another roofer | One check-in on Thursday, he says yes, job booked |
| AI Reviews Agent | Maria's AC repair is marked complete | Nobody asks, no review | Asked 30 minutes later, review posted that evening, reply drafted for approval |

Rules for writing a story:
- Both lanes have **4 moments** and start with the same one. Each `gap` must add up to the lane's `total`.
- 5 chapters. A chapter shows either the messages or the panel that share its `step`.
- Thread lines can be `lead`, `ai` or `note` (a line of context such as "Quote sent Monday").
- The Reviews Agent asks every customer the same way. Never write copy that sends only happy customers to Google or holds unhappy ones back: Google's review rules do not allow selective requests or rewards for reviews (Maps contribution policy, "Fake engagement", checked Dec 2, 2026).
- A phone call is disclosed as AI at the start and says it may be recorded (T2 v3.2 disclosure line).
- Example text messages that follow up or ask for something include "Reply STOP to opt out".

**Buttons, same wording everywhere:** "Book a strategy call" (primary) and "Interview the AI team" (Demo Lab).

## 4. Global changes in this pass

- **Footer:** brand, tagline and emails on the left, newsletter and socials on the right, then link columns on one aligned grid, then one bottom row for copyright and legal links.
- **Sections:** alternate the page background and a solid raised tone, with a hairline between them, so sections stay distinct in dark mode.
- **Buttons:** the trailing arrow sits in its own circle. Two new variants for use on a solid violet block (`inverse`, `inverseOutline`).
- **Wording:** "under a minute" replaced with "within minutes" site-wide. The AI Receptionist's lines now say "picks up when you can't".

## 5. Rollout

1. ~~Owner approves the Lead Responder pilot.~~ Done Dec 2 ("go ahead with your plan").
2. ~~Write `story` content for the AI Receptionist, the Follow-up Agent and the Reviews Agent.~~ Done Dec 2 on `design/page-system`. The rules section became data-driven (`story.rules.items`) so each employee has its own five rules.
3. **Next:** apply the same "follow one lead" approach to offer pages (AI Front Office first), then industry pages with the T2 v3.2 copy, then the Services hub, About, Demo Lab, Contact and FAQ. The offer copy still has wording T2 v3.2 retired ("Never miss a call again", "answers every call", "never misses a lead" in `content/pricing.ts` and `content/offers.ts`); it is rewritten in that step. Until then the AI Receptionist Starter card on the receptionist page still shows its old tagline.
4. Still open from T2: remove dental and med spa from the nav, footer and sitemap (owner approved Dec 2), and replace the remaining "every call" wording on the homepage, menu, Demo Lab, calculator and blog.

Each step: `npm run check`, a preview, and a short note for the owner (Done, Check, Need from you, Next).

## 6. Working with the other sessions

- This work lives on branch `design/page-system`, built on top of the live branch. It changes `content/team.ts`, `components/agent/*`, `app/ai-team/[slug]/page.tsx`, `components/layout/Footer.tsx`, `components/ui.tsx` and `app/globals.css`.
- Until the owner pushes it live, other sessions should not restyle the AI team pages or edit `content/team.ts` on another branch: the two sets of changes would collide. Wording fixes for those pages belong on this branch.
- Offer and industry page layouts are next on this branch. New pages from W-A7 (trades, rental agents, gyms, law firms) should bring their content and routes; their layout comes from this system.
- Removing dental and med spa (owner approved Dec 2) is separate and small. It does not collide with this work.
