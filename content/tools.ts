/** Inside Techieficial, the missed-call calculator and the free audit (docs/SITE_CONTENT_V3.md 2.7, 2.8). Status: needs-review. */

export const insidePage = {
  seo: {
    title: "Inside: We Run on Our Own AI Team | Techieficial",
    description: "No slides, no promises. See what's actually running Techieficial today: the same CRM, booking and email setup we build for clients.",
  },
  title: "We run Techieficial on the same AI team we sell.",
  intro: "No slides, no promises. Our own phone line, inbox and follow-up are handled by the AI team you would hire. Don't take our word for it: call it.",

  /** The live front desk on our main business line (owner approved showing the number, Dec 15, 2026). */
  callNow: {
    eyebrow: "Live right now",
    title: "Call our front desk. Mira picks up.",
    body: "This is our real business line, not a demo number. Mira, our AI front desk, answers every call, day or night, and books strategy calls straight into our calendar.",
    tryTitle: "Things to try",
    tryItems: [
      "Ask what an AI receptionist costs.",
      "Say you run a plumbing company and missed three calls last week.",
      "Ask her to book you a call for Thursday afternoon.",
      "Ask if she is a real person. She will tell you the truth.",
    ],
    note: "Calls may be recorded. US number, standard call rates apply.",
  },

  rosterTitle: "Our AI team, on the clock",
  rosterIntro: "Every agent below works for Techieficial today. Where something is not live yet, we say so.",
  roster: [
    {
      name: "Front desk",
      status: "live" as const,
      body: "Answers our main line 24/7. Qualifies new enquiries, books strategy calls, logs support issues and flags anything urgent to the team.",
    },
    {
      name: "Speed-to-lead caller",
      status: "live" as const,
      body: "Calls new website enquiries who asked for a call within about a minute, during calling hours in their time zone. No answer? It tries again later that day and the next day.",
    },
    {
      name: "Follow-up caller",
      status: "live" as const,
      body: "Checks back with interested callers who did not book, on day 2 and day 5. Stops the moment they book or ask us not to call.",
    },
    {
      name: "Missed-call callback",
      status: "live" as const,
      body: "If a call drops or goes to voicemail, the caller gets a call back within minutes.",
    },
    {
      name: "Chat and DM responder",
      status: "live" as const,
      body: "Answers website chat, Facebook Messenger and Instagram DMs with the same knowledge as the front desk.",
    },
    {
      name: "Text message replies",
      status: "soon" as const,
      body: "Switches on as soon as our US carrier registration for business texting is approved.",
    },
  ],
  statusLabel: { live: "Live", soon: "Switching on soon" },

  journeyTitle: "Follow one enquiry through our system",
  journeyIntro: "What happens when a business owner fills in a form on this site and asks for a call.",
  journey: [
    { time: "0:00", title: "Form sent", body: "The enquiry lands in our CRM with every answer saved, tagged by where it came from." },
    { time: "0:01", title: "Scored and routed", body: "It gets a lead score and joins our sales pipeline. Hot enquiries alert the team." },
    { time: "~1 min", title: "Mira calls", body: "Our AI calls them back, answers questions and offers a strategy call with a real person." },
    { time: "Same call", title: "Booked", body: "The call goes straight into our calendar, with confirmation and reminders sent automatically." },
    { time: "Day 2 and 5", title: "Not ready yet?", body: "Mira checks back, then a short email nurture keeps us in touch without pestering." },
  ],

  humanTitle: "What a real person still does",
  humanBody: "AI handles the first conversation and the follow-up. Our team runs every strategy call, scopes and builds every client system, and signs off anything that touches your money or your customers.",

  /** Real numbers only, pulled from our CRM. Leave empty and the stats strip stays hidden (no placeholders). */
  stats: [] as { value: string; label: string }[],

  liveTitle: "Also running our business",
  live: [
    { title: "Lead intake", body: "Every form on this site goes into our CRM in seconds, tagged by source, with every answer saved on the contact." },
    { title: "Booking", body: "Our strategy calls and test builds are booked through the same CRM calendar you'll get." },
    { title: "Email", body: "Our emails go out from our own verified sending domain, the same setup we do for clients." },
  ],
  /** Shown only when live (the demo line needs the demo number). The other "coming online" items stay hidden until they exist. */
  demoLine: { title: "Our demo line", body: "Our AI Receptionist answers our demo line, the same way it would answer yours." },
  closing: "Want it answering your phone? Try the full demo, then decide.",
};

export const calculatorPage = {
  seo: {
    title: "Missed Call Cost Calculator | Techieficial",
    description: "A missed call cost calculator: put in your calls per week, missed calls, booking rate and job value to see what missed calls may cost you.",
  },
  title: "How much are missed calls costing you?",
  intro: "Put in your own numbers. Everything is worked out in your browser.",
  inputs: {
    calls: "Calls per week",
    missed: "Calls you miss (%), your best guess",
    booking: "Answered callers who book (%)",
    jobValue: "Average job value ($)",
  },
  resultTitle: "Your estimate",
  perMonth: "per month",
  perYear: "per year",
  result: "You could be losing about {amount} a month to missed calls. An AI Receptionist picks up when you can't.",
  empty: "Fill in all four numbers to see your estimate.",
  note: "This is an estimate from your numbers, not a promise.",
  starter: "See the AI Receptionist Starter",
  emailTitle: "Email me this result",
  emailButton: "Send it",
  emailSent: "Sent. Check your inbox.",
  formula: "Monthly lost revenue = calls per week x 4.3 x missed % x booking % x average job value.",
};

export const auditPage = {
  seo: {
    title: "Free Lead Response Audit | Techieficial",
    description: "A free lead response audit: we call, fill in your web form and message your social pages like a customer, then send a video of what to fix.",
  },
  title: "Find out where your leads are slipping away. Free.",
  intro: "We'll call your business, submit your website form and message your social pages like a real customer would. Then we send you a 15-minute video showing what happened and what to fix.",
  formTitle: "Request your free audit",
  submit: "Request my audit",
};

export const auditThanks = {
  seo: { title: "Your Audit Is on Its Way | Techieficial", description: "Thanks for requesting a free lead-leak audit from Techieficial." },
  title: "Your audit is on its way.",
  intro: "We'll call your business, submit your website form and message your social pages like a real customer would, then send you a short video of what to fix.",
};
