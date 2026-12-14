/**
 * "Interview the AI team" flow on /demo (owner decision, Dec 3, 2026).
 * Every buying button on the site leads here. Steps: your details, talk to the AI, a few questions,
 * then either the strategy-call calendar (qualified) or a thank-you (nurtured in the CRM).
 *
 * Questions and points reuse the approved assessment (T2 v3.2, section 4.1): business type, volume,
 * pain, budget and timeline. Qualified = 7 or more out of 10 AND at least one pain point AND not "Just exploring".
 * A lead that would qualify but is "Just exploring" gets no calendar and is tagged lead-hot-nurture (intensive nurture).
 * Status: needs-review.
 */

export type Option = { label: string; points: number };
/**
 * `stage`: "screen" questions are asked with the contact details, before the live demo, so the live AI
 * line is only shown to real prospects (owner decision, Dec 9, 2026: every demo call costs money).
 * "after" questions are asked once the visitor has talked to the AI.
 */
export type Question = { id: string; label: string; hint?: string; multi?: boolean; options: Option[]; none?: string; stage: "screen" | "after" };

export const interviewQuestions: Question[] = [
  {
    id: "business",
    label: "What kind of business do you run?",
    stage: "screen",
    // Niche line-up of Dec 3, 2026 (legal, dental and med spa on hold).
    options: [
      { label: "Home services", points: 2 },
      { label: "Trades or building", points: 2 },
      { label: "Property: sales, rentals or management", points: 2 },
      { label: "Gym, studio or fitness", points: 2 },
      { label: "Auto services", points: 2 },
      { label: "Other local service business", points: 1 },
      { label: "Something else", points: 0 },
    ],
  },
  {
    id: "role",
    label: "What is your role in the business?",
    stage: "screen",
    // Not scored: used only to decide who gets the live demo (lib/demoGate.ts).
    options: [
      { label: "Owner or partner", points: 0 },
      { label: "Manager", points: 0 },
      { label: "Staff member", points: 0 },
      { label: "Agency or freelancer", points: 0 },
      { label: "Student or just curious about AI", points: 0 },
    ],
  },
  {
    id: "volume",
    label: "Roughly how many calls and enquiries do you get a month?",
    stage: "screen",
    options: [
      { label: "Under 30", points: 0 },
      { label: "30 to 99", points: 1 },
      { label: "100 to 300", points: 2 },
      { label: "Over 300", points: 2 },
    ],
  },
  {
    id: "pain",
    label: "Where are leads slipping away today?",
    stage: "after",
    hint: "Pick all that apply.",
    multi: true,
    // Points for this question come from how many are ticked: 2 or more = 2, one = 1 (see qualify()).
    options: [
      { label: "Calls go to voicemail", points: 1 },
      { label: "Slow replies to website and social enquiries", points: 1 },
      { label: "Quotes and no-shows don't get followed up", points: 1 },
      { label: "We rarely ask for reviews", points: 1 },
    ],
    none: "None of these",
  },
  {
    id: "budget",
    label: "What could you invest each month to fix this?",
    stage: "after",
    options: [
      { label: "Under $300", points: 0 },
      { label: "$300 to $1,299", points: 1 },
      { label: "$1,300 to $2,500", points: 2 },
      { label: "Over $2,500", points: 2 },
      { label: "Not sure yet", points: 0 },
    ],
  },
  {
    id: "timeline",
    label: "When do you want this fixed?",
    stage: "screen",
    options: [
      { label: "This month", points: 2 },
      { label: "In the next 3 months", points: 1 },
      { label: "Just exploring", points: 0 },
    ],
  },
];

export const QUALIFIED_SCORE = 7;

export const screenQuestions = interviewQuestions.filter((q) => q.stage === "screen");
export const afterQuestions = interviewQuestions.filter((q) => q.stage === "after");

/**
 * Who gets the live AI demo line (lib/demoGate.ts). Everyone else gets a next step that costs nothing.
 * Daily cap and one-demo-per-person limits are set on the server (DEMO_DAILY_CAP, default 25).
 */
export const demoGate = {
  /** Roles that may run a live demo. */
  roles: ["Owner or partner", "Manager"],
  /** Lowest score on the business question that may run a live demo (1 = other local service business). */
  minBusinessPoints: 1,
  /** Volume answers that do not get a live demo. */
  blockedVolume: ["Under 30"],
  /**
   * Hot lead at step 1 (owner decision, Dec 14, 2026): points from business + volume + timeline (max 6).
   * Hot leads are offered a 30-minute call by Mira on the demo call; everyone else finishes on the page.
   */
  hotScreenPoints: 5,
  /**
   * The owner's own test numbers (Dec 14, 2026): they skip the one-demo-per-number and per-IP limits so the
   * founder can test Mira again and again. Techieficial's own numbers only, never a lead's.
   */
  testPhones: ["+15103407230"],
  /**
   * Outbound AI calls only go out 8 AM to 8 PM in the visitor's time zone, and only to US numbers (CRM and US
   * calling rules). Outside that, approved visitors are shown the demo line to call Mira themselves, 24/7.
   */
  callHours: { from: 8, to: 20 },
};

/** The demo AI's name (owner decision, Dec 14, 2026). Also set in the CRM agent's greeting and prompt. */
export const DEMO_AI_NAME = "Mira";

export const interviewPage = {
  seo: {
    title: "Interview the AI Team | Techieficial",
    description: "Talk to the AI team before you hire it. Leave your details, interview the AI, answer 5 quick questions and see if it fits your business.",
  },
  title: "Interview your AI team before you hire it.",
  intro: "Tell us about your business, talk to the AI, then answer 2 quick questions. If it looks like a fit, you can book a call with us straight after.",
  back: "Back to the page you were on",
  stepsLabel: "Interview steps",
  steps: ["Your details", "Talk to the AI", "A few questions", "Next step"],
  details: {
    title: "First, tell us about your business.",
    body: "The live AI line is for business owners and managers who want to see it handle their customers. We use your details only for this interview and to follow up with you.",
    company: "Business name",
    siteUrl: "Business website",
    submit: "Start my interview",
    required: "Please answer this question.",
    callConsent: "Call me for my live demo. I agree that Techieficial's AI assistant may call this number about this demo. Calls may be recorded.",
    callConsentError: "Please tick this box so Mira can call you.",
  },
  /** Step 2 when the AI calls the visitor (owner decision, Dec 14, 2026). */
  calling: {
    title: "Mira is calling you now.",
    body: "Keep your phone close and your line open. Answer like you're picking up for your business, then play a customer: ask for a booking, say it's urgent, ask if she's a robot.",
    status: {
      calling: "Calling your phone...",
      ended: "Call finished. Moving you on...",
    },
    tipsTitle: "Things to try",
    tips: ["Ask for a booking tomorrow morning.", "Say it's an emergency.", "Ask a price question.", "Ask if she's a robot."],
    retryTitle: "Didn't get the call?",
    retryBody: "Check the number below is right and your phone can take calls, then we'll try once more.",
    retry: "Call me again",
    retrying: "Calling again...",
    retried: "We're calling you again now.",
    retryUsed: "We've already tried twice. Continue below and the team will follow up.",
    done: "I've finished my call",
    doneHint: "Call over and the page hasn't moved?",
  },
  /** Last step when the visitor booked the strategy call on the demo call. */
  booked: {
    title: "You're booked. Talk soon.",
    body: "Mira booked your 30-minute strategy call. The confirmation is on its way to your email. Before the call, think about where leads slip today and what you'd want the AI to handle first.",
    linksTitle: "While you wait",
  },
  /** Shown instead of the live line when the visitor does not get a live demo. Keyed by lib/demoGate.ts reasons. */
  declined: {
    title: "Thanks, here is your best next step.",
    reasons: {
      agency: { body: "The live demo line is set up for service businesses. For agencies and freelancers we have a white-label partner program.", link: { label: "See the partner program", href: "/agencies" } },
      curious: { body: "The live demo line is reserved for business owners testing it for their own customers. You can still see how the AI team works and read our practical guides.", link: { label: "Meet the AI team", href: "/ai-team" } },
      fit: { body: "From your answers, the live line is not the best fit for your business right now. We'll email you a short walkthrough and practical ideas instead, and you can reply any time.", link: { label: "Meet the AI team", href: "/ai-team" } },
      exploring: { body: "Since you're still exploring, we'll email you a short walkthrough of the AI team at work. When you're ready to fix it, come back and the live line will be waiting.", link: { label: "Meet the AI team", href: "/ai-team" } },
      used: { body: "You've already had a live demo with this phone number or email. If you'd like to go further, reply to our email and we'll set up a call.", link: { label: "See pricing", href: "/offers" } },
      full: { body: "Today's live demo slots are all taken. We'll text or email you as soon as a slot opens, usually the next business day.", link: { label: "Meet the AI team", href: "/ai-team" } },
    },
  },
  call: {
    title: "Now, interview the AI.",
    body: "Call it and talk to it like a customer would. Ask for a booking, say it's urgent, ask a price question, ask if it's a robot.",
    callLabel: "Call the AI now",
    tipsTitle: "Things to try",
    tips: ["Ask for a booking tomorrow morning.", "Say it's an emergency.", "Ask a price question.", "Ask if it's a robot."],
    done: "I've finished my call",
    // Shown until the demo line is live (siteConfig.contact.demoPhone is empty).
    afterHoursTitle: "Call Mira now. She answers 24/7.",
    afterHoursBody: "It's outside calling hours where you are, so Mira can't call you right now. Call her instead, from the number you just gave us, and talk to her like a customer would.",
    soonTitle: "The live AI interview opens soon.",
    soonBody: "We're switching the demo line on now. Answer the next questions and we'll text you the number as soon as it's live.",
    soonNext: "Continue",
  },
  questions: {
    title: "A few quick questions.",
    body: "Two more, so we know what to show you next. About 30 seconds.",
    submit: "See my next step",
    required: "Please answer this question.",
  },
  hot: {
    title: "It looks like a fit. Let's talk.",
    body: "Pick a time for a 30-minute strategy call. We'll map where your leads slip today and show you what we'd build first.",
    calendarTitle: "Pick a time for your strategy call",
  },
  warm: {
    title: "Thanks, that's everything we need.",
    body: "From your answers, a call isn't the best next step yet. We'll email you practical ideas for your business, and you can reply any time with a question.",
    linksTitle: "While you're here",
    links: [
      { label: "Meet the AI team", href: "/ai-team" },
      { label: "See pricing", href: "/offers" },
      { label: "Read the blog", href: "/blog" },
    ],
  },
  error: "Your answers were not sent. Please try again in a moment.",
  errorLimited: "Too many tries in a short time. Please wait a minute, then try again.",
  sending: "Sending...",
};
