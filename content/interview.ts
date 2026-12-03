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
export type Question = { id: string; label: string; hint?: string; multi?: boolean; options: Option[]; none?: string };

export const interviewQuestions: Question[] = [
  {
    id: "business",
    label: "What kind of business do you run?",
    options: [
      { label: "Home services", points: 2 },
      { label: "Trades or contracting", points: 2 },
      { label: "Rental or letting agency", points: 2 },
      { label: "Gym or studio", points: 2 },
      { label: "Law firm", points: 2 },
      { label: "Other local service business", points: 1 },
      { label: "Something else", points: 0 },
    ],
  },
  {
    id: "volume",
    label: "Roughly how many calls and enquiries do you get a month?",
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
    options: [
      { label: "This month", points: 2 },
      { label: "In the next 3 months", points: 1 },
      { label: "Just exploring", points: 0 },
    ],
  },
];

export const QUALIFIED_SCORE = 7;

export const interviewPage = {
  seo: {
    title: "Interview the AI Team | Techieficial",
    description: "Talk to the AI team before you hire it. Leave your details, interview the AI, answer 5 quick questions and see if it fits your business.",
  },
  title: "Interview your AI team before you hire it.",
  intro: "Leave your details, talk to the AI, then answer 5 quick questions. If it looks like a fit, you can book a call with us straight after.",
  back: "Back to the page you were on",
  stepsLabel: "Interview steps",
  steps: ["Your details", "Talk to the AI", "A few questions", "Next step"],
  details: {
    title: "First, who are we talking to?",
    body: "We use them only for this interview and to follow up with you.",
    submit: "Start my interview",
  },
  call: {
    title: "Now, interview the AI.",
    body: "Call it and talk to it like a customer would. Ask for a booking, say it's urgent, ask a price question, ask if it's a robot.",
    callLabel: "Call the AI now",
    tipsTitle: "Things to try",
    tips: ["Ask for a booking tomorrow morning.", "Say it's an emergency.", "Ask a price question.", "Ask if it's a robot."],
    done: "I've finished my call",
    // Shown until the demo line is live (siteConfig.contact.demoPhone is empty).
    soonTitle: "The live AI interview opens soon.",
    soonBody: "We're switching the demo line on now. Answer the next questions and we'll text you the number as soon as it's live.",
    soonNext: "Continue",
  },
  questions: {
    title: "A few quick questions.",
    body: "So we know whether the AI team fits your business. About a minute.",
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
  sending: "Sending...",
};
