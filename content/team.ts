/**
 * The AI team (docs/SITE_CONTENT_V3.md sections 2.1 to 2.3). Status: needs-review.
 * Used by the homepage wheel and cards, /ai-team and the 4 profile pages.
 */
import type { OfferSlug } from "./pricing";

export type TeamSlug = "receptionist" | "lead-responder" | "follow-up-agent" | "reviews-agent";

export type TeamMember = {
  slug: TeamSlug;
  /** Full role, e.g. "AI Receptionist". */
  name: string;
  /** Short label for the wheel and chips. */
  short: string;
  /** Profile page title when it differs from the name. */
  profileName?: string;
  icon: string;
  /** One line on what it does (wheel, menu). */
  line: string;
  /** 3 skills for cards. */
  cardSkills: string[];
  replaces: string;
  seo: { title: string; description: string };
  h1: string;
  job: string;
  skills: string[];
  /** "A day in the life" moments (optional). */
  day?: { time: string; text: string }[];
  never?: string;
  hire: { text: string; offers: OfferSlug[] };
  faqs?: { q: string; a: string }[];
  /** One line under the H1 (20 words or fewer). */
  sub?: string;
  /** The owner's phone on the hero: example notifications that arrive while they work. */
  phone?: AgentPhone;
  /** The page's story: one example lead followed from first message to booked job. */
  story?: AgentStory;
  /** Closing call to action, when the shared one does not fit. */
  cta?: { title: string; body: string };
};

export type AgentIcon = "Instagram" | "Messenger" | "ChatText" | "ChatCircleDots" | "Megaphone" | "Sparkle" | "CalendarCheck" | "Phone" | "PhoneTransfer" | "ArrowsClockwise" | "Star";

/** Example notifications. Names, times and jobs are made up; `alt` says so to screen readers. */
export type AgentPhone = {
  day: string;
  alt: string;
  notes: { icon: AgentIcon; app: string; time: string; title: string; body: string }[];
};

/** Page System v4 (docs/design/PAGE_SYSTEM_V4.md). Everything here is an example scenario and is labeled as one on the page. */
export type AgentStory = {
  /** The same message with and without the AI employee on shift. The second lane is the one it wins. */
  endings: {
    title: string;
    intro: string;
    note: string;
    lanes: { label: string; outcome: string; total: string; won: boolean; events: { time: string; gap?: string; /** The gap that costs the job: shown stronger. */ long?: boolean; text: string }[] }[];
  };
  /** The winning lane, step by step. `step` is the chapter (from 0) at which a message or panel appears. */
  journey: {
    title: string;
    intro: string;
    note: string;
    alt: string;
    channels: { label: string; icon: AgentIcon }[];
    contact: string;
    contactLine: string;
    thread: { from: "lead" | "ai"; text: string; step: number }[];
    panels: { title: string; step: number; empty: string; done: string; rows: { label: string; value: string }[] }[];
    chapters: { time: string; title: string; body: string }[];
  };
  /** The rules it follows, shown as it would say them. */
  rules: {
    title: string;
    intro: string;
    disclose: { title: string; body: string; bubble: string };
    handover: { title: string; body: string; lead: string; ai: string; chip: string };
    optIn: { title: string; body: string };
    prices: { title: string; body: string; yes: string; no: string };
    takeover: { title: string; body: string; label: string; ai: string; you: string };
  };
};

export const team: TeamMember[] = [
  {
    slug: "receptionist",
    name: "AI Receptionist",
    short: "Receptionist",
    icon: "Phone",
    line: "Picks up when you can't, books jobs and transfers emergencies.",
    cardSkills: ["Picks up when you can't", "Books into your calendar", "Transfers urgent calls to you"],
    replaces: "Voicemail and missed calls.",
    seo: {
      title: "AI Receptionist for Service Businesses | Techieficial",
      description: "An AI Receptionist that picks up your business line 24/7, books callers into your calendar, transfers emergencies and sends you a summary.",
    },
    h1: "It picks up when you can't. Even at 2 AM.",
    job: "Answers your business line on the first ring, day and night. Finds out what the caller needs, books them into your calendar and sends you a summary. Urgent calls get transferred to you.",
    skills: [
      "Answers inbound calls 24/7, including weekends and holidays",
      "Qualifies callers: what they need, where they are, how urgent it is",
      "Books appointments into your calendar, with text and email confirmations",
      "Transfers emergencies to you or your on-call number",
      "Takes messages and answers common questions from your knowledge base",
      "Sends you an instant summary of every call",
    ],
    day: [
      { time: "6:58 AM", text: "Books a leak repair before you've had coffee." },
      { time: "12:30 PM", text: "Answers three calls while your team is on jobs." },
      { time: "9:15 PM", text: "Spots \"burst pipe\" and transfers the caller to your on-call tech." },
    ],
    never: "Quote prices you haven't approved, promise times you can't keep, or argue with a customer.",
    hire: { text: "On its own as the AI Receptionist Starter, or as part of the AI Front Office.", offers: ["ai-receptionist-starter", "ai-front-office"] },
    sub: "It picks up your business line day and night, books the job into your calendar and transfers urgent calls to you.",
    phone: {
      day: "Tuesday",
      alt: "Example: the AI Receptionist books a repair at 6:58 AM, answers three calls at lunchtime and transfers an urgent call at 9:15 PM.",
      notes: [
        { icon: "Phone", app: "AI Receptionist", time: "6:58 AM", title: "Call answered", body: "Booked a leak repair for 10:00 AM today." },
        { icon: "Phone", app: "AI Receptionist", time: "12:30 PM", title: "3 calls answered", body: "Your team was out on jobs. Summaries are in your inbox." },
        { icon: "PhoneTransfer", app: "AI Receptionist", time: "9:15 PM", title: "Urgent call transferred", body: "Caller said \"burst pipe\". Sent to your on-call tech." },
      ],
    },
    faqs: [
      { q: "Does it use my existing number?", a: "Yes. We can forward your current number to it or set up a new one." },
      { q: "What languages?", a: "English and Spanish." },
      { q: "Can I listen to calls?", a: "Yes. Every call is recorded and transcribed in your CRM." },
    ],
  },
  {
    slug: "lead-responder",
    name: "AI Lead Responder",
    short: "Leads",
    icon: "ChatCircle",
    line: "Replies to web, ad and social leads within minutes.",
    cardSkills: ["Replies within minutes on SMS, web chat, Facebook and Instagram", "Qualifies leads", "Books them into your calendar"],
    replaces: "Leads waiting hours for a reply.",
    seo: {
      title: "AI Lead Responder | Techieficial",
      description: "Web, ad and social leads get a reply within minutes, day or night. The AI Lead Responder qualifies them and books them into your calendar.",
    },
    h1: "Leads answered in minutes, not hours.",
    job: "Watches every place leads come in: website forms, chat, Facebook and Instagram messages, ad lead forms. Replies within minutes, asks the right questions and books qualified leads into your calendar.",
    skills: [
      "Replies by SMS, web chat, Facebook Messenger and Instagram DMs",
      "Qualifies with your questions: service, location, timing, budget",
      "Books straight into your calendar",
      "Hands the conversation to you whenever you want to step in",
      "Tracks which source each lead came from",
    ],
    never: "Spam people who didn't ask to hear from you. It only messages leads who contacted you or opted in.",
    hire: { text: "It comes as part of the AI Front Office: four AI employees on one setup and one monthly fee.", offers: ["ai-front-office"] },
    sub: "It answers messages from your website, ads and social media, asks your questions and books the job while you work.",
    phone: {
      day: "Tuesday",
      alt: "Example: at 9:42 PM a new lead messages on Instagram. By 9:46 PM the AI Lead Responder has replied, asked its questions and booked the job.",
      notes: [
        { icon: "Instagram", app: "Instagram", time: "9:42 PM", title: "Maria", body: "Hi, do you do AC repair in Plano? Ours stopped blowing cold." },
        { icon: "Sparkle", app: "AI Lead Responder", time: "9:43 PM", title: "Replied to Maria", body: "Confirmed you cover Plano. Asking what the unit is doing." },
        { icon: "CalendarCheck", app: "AI Lead Responder", time: "9:46 PM", title: "Job booked", body: "AC repair, tomorrow at 2:30 PM. Summary is in your inbox." },
      ],
    },
    story: {
      endings: {
        title: "Same message. Two endings.",
        intro: "People who need a job done rarely wait. They message a few businesses and often go with whoever replies first.",
        note: "Example scenario. Names and times are made up.",
        lanes: [
          {
            label: "No one on shift",
            outcome: "Job lost",
            total: "10 h 38 min after her message",
            won: false,
            events: [
              { time: "9:42 PM", text: "Maria messages you on Instagram." },
              { time: "10:10 PM", gap: "28 min later", text: "No reply yet. She messages two other companies." },
              { time: "8:05 AM", gap: "9 h 55 min later", long: true, text: "You see the message and reply." },
              { time: "8:20 AM", gap: "15 min later", text: "She has already booked someone else." },
            ],
          },
          {
            label: "Lead Responder on shift",
            outcome: "Job booked",
            total: "4 min after her message",
            won: true,
            events: [
              { time: "9:42 PM", text: "Maria messages you on Instagram." },
              { time: "9:43 PM", gap: "1 min later", text: "It replies and confirms you cover her area." },
              { time: "9:44 PM", gap: "1 min later", text: "It asks what the unit is doing." },
              { time: "9:46 PM", gap: "2 min later", text: "It books her in for tomorrow at 2:30 PM." },
            ],
          },
        ],
      },
      journey: {
        title: "What happened in those four minutes.",
        intro: "The same conversation, step by step. Every reply follows rules you approve before it goes live.",
        note: "Demo conversation. Names and details are made up.",
        alt: "Demo: a lead messages on Instagram. The AI Lead Responder replies, asks its questions, books the job and sends the owner a summary.",
        channels: [
          { label: "Instagram", icon: "Instagram" },
          { label: "Messenger", icon: "Messenger" },
          { label: "SMS", icon: "ChatText" },
          { label: "Web chat", icon: "ChatCircleDots" },
          { label: "Ad form", icon: "Megaphone" },
        ],
        contact: "Maria",
        contactLine: "Instagram message",
        thread: [
          { from: "lead", step: 0, text: "Hi, do you do AC repair in Plano? Ours stopped blowing cold." },
          { from: "ai", step: 1, text: "Hi Maria, I'm the AI assistant here. Yes, we cover Plano. Is the unit running and blowing warm air, or not turning on at all?" },
          { from: "lead", step: 2, text: "It's running, just warm air." },
          { from: "ai", step: 3, text: "Thanks. A technician can come tomorrow at 9:00 AM or 2:30 PM. Which suits you better?" },
          { from: "lead", step: 3, text: "2:30 works." },
          { from: "ai", step: 3, text: "You're booked for tomorrow at 2:30 PM. You'll get a text confirmation now and a reminder an hour before." },
        ],
        panels: [
          {
            title: "Lead details",
            step: 2,
            empty: "Filled in as it asks your questions.",
            done: "Qualified",
            rows: [
              { label: "Service", value: "AC repair" },
              { label: "Area", value: "Plano" },
              { label: "Problem", value: "Running, warm air" },
            ],
          },
          {
            title: "Your calendar",
            step: 3,
            empty: "Open times come from your calendar.",
            done: "Booked",
            rows: [
              { label: "Tomorrow", value: "2:30 PM" },
              { label: "Job", value: "AC repair, Maria" },
              { label: "Text", value: "Confirmation sent" },
            ],
          },
          {
            title: "Your summary",
            step: 4,
            empty: "Sent when the conversation ends.",
            done: "Sent",
            rows: [
              { label: "Sent", value: "9:46 PM" },
              { label: "Source", value: "Instagram" },
              { label: "To do", value: "Nothing" },
            ],
          },
        ],
        chapters: [
          { time: "9:42 PM", title: "A lead messages you.", body: "It watches the places leads come in: your website form and chat, Facebook Messenger, Instagram, SMS and ad lead forms. Messages from all of them land in one inbox in your CRM." },
          { time: "9:43 PM", title: "It replies while they're still looking.", body: "A friendly reply goes out within minutes, day or night, on the channel they used. It introduces itself as your AI assistant." },
          { time: "9:44 PM", title: "It asks your questions.", body: "Service, area, timing, budget: you decide what makes a good lead. It asks, listens and fills in the answers, so you don't spend evenings on jobs you wouldn't take." },
          { time: "9:46 PM", title: "It books the job.", body: "It offers open times from your calendar, books the one they pick, and sends a confirmation text and a reminder." },
          { time: "9:46 PM", title: "You get the summary.", body: "Who it was, what they need and where they came from. Reply from the CRM app whenever you want to step in, and the AI steps back." },
        ],
      },
      rules: {
        title: "Your rules. It follows them.",
        intro: "Nothing goes live until you have read the replies and approved them.",
        disclose: { title: "It says it's an AI.", body: "It introduces itself as your AI assistant. It never pretends to be a person.", bubble: "Hi Maria, I'm the AI assistant here." },
        handover: {
          title: "It hands over when it should.",
          body: "If a lead asks for a person, or asks something it can't answer, it passes them to your team with the details.",
          lead: "Can I speak to someone?",
          ai: "Of course. I'm passing you to the team now.",
          chip: "Handed to your team, details attached",
        },
        optIn: { title: "It only messages people who contacted you.", body: "No cold outreach and no bought lists." },
        prices: { title: "It sticks to prices you approve.", body: "It shares the ranges you set. Firm quotes stay with you.", yes: "Approved price range", no: "Firm quote" },
        takeover: {
          title: "You can step in at any time.",
          body: "Reply from the CRM inbox or app and it steps back.",
          label: "Take over this conversation",
          ai: "The AI is replying.",
          you: "You're replying. The AI has stepped back.",
        },
      },
    },
    cta: { title: "Your next lead is messaging. Who's replying?", body: "See it handle a lead in the Demo Lab, then book a call to map it to your business." },
    faqs: [
      { q: "Which channels does it cover?", a: "SMS, web chat, Facebook Messenger, Instagram DMs and ad lead forms that are connected to your CRM. Which ones we switch on is agreed on the strategy call." },
      { q: "Will people know they're talking to AI?", a: "Yes. It introduces itself as your AI assistant. It never pretends to be a person." },
      { q: "What if a lead asks something it can't answer?", a: "It hands the conversation to your team, takes a message or offers a callback, following rules you approve. You get the details straight away." },
      { q: "Can I jump into a conversation?", a: "Yes. Reply from the CRM inbox or mobile app at any time and the AI steps back." },
      { q: "Do I need to switch software?", a: "No. It runs in a CRM account we set up and manage for you. What connects to your existing tools is confirmed before you pay." },
    ],
  },
  {
    slug: "follow-up-agent",
    name: "AI Follow-up Agent",
    short: "Follow-up",
    profileName: "AI Follow-up and Reactivation Agent",
    icon: "ArrowsClockwise",
    line: "Chases unbooked leads, open quotes and no-shows.",
    cardSkills: ["Chases unbooked leads and open quotes", "Recovers no-shows", "Wakes up old customers"],
    replaces: "The follow-up nobody has time for.",
    seo: {
      title: "AI Follow-up and Reactivation Agent | Techieficial",
      description: "The follow-up you never have time for, done every day: unbooked leads, quiet quotes, no-shows and past customers.",
    },
    h1: "The follow-up you never have time for, done every day.",
    job: "Chases every lead that didn't book, every quote that went quiet and every no-show. Once a quarter it reaches out to past customers so they come back to you instead of searching again.",
    skills: [
      "14-day follow-up for leads who didn't book (SMS and email)",
      "Quote follow-up until the customer says yes or no",
      "No-show recovery and rebooking",
      "Reactivation campaigns to your past customers and old leads",
      "Stops the moment someone replies, books or opts out",
    ],
    hire: { text: "Part of the AI Front Office. One-time database reactivation is also available as an add-on.", offers: ["ai-front-office"] },
    sub: "It checks in on leads that didn't book, quotes that went quiet and no-shows, on a schedule you set.",
    phone: {
      day: "Thursday",
      alt: "Example: the AI Follow-up Agent checks in on a quiet quote at 9:05 AM, books a site visit at 11:20 AM and invites a no-show back at 4:10 PM.",
      notes: [
        { icon: "ArrowsClockwise", app: "AI Follow-up Agent", time: "9:05 AM", title: "Quote follow-up sent", body: "Checked in on a quote that went quiet on Monday." },
        { icon: "CalendarCheck", app: "AI Follow-up Agent", time: "11:20 AM", title: "Quote accepted", body: "They said yes. Site visit booked for Friday at 10:00 AM." },
        { icon: "ArrowsClockwise", app: "AI Follow-up Agent", time: "4:10 PM", title: "No-show invited back", body: "Yesterday's no-show picked a new time: Monday at 2:00 PM." },
      ],
    },
  },
  {
    slug: "reviews-agent",
    name: "AI Reviews Agent",
    short: "Reviews",
    icon: "Star",
    line: "Asks customers for a review after each completed job.",
    cardSkills: ["Asks for reviews after every job", "Drafts replies", "Catches unhappy customers before they post"],
    replaces: "\"We should really ask for reviews.\"",
    seo: {
      title: "AI Reviews Agent | Techieficial",
      description: "More 5-star reviews, without asking awkwardly. Review requests after every job, with unhappy customers routed to you privately.",
    },
    h1: "More 5-star reviews, without asking awkwardly.",
    job: "After every completed job, it asks your customer how it went. Happy customers get a one-tap link to leave a Google review. Unhappy ones are routed to you privately so you can fix it first.",
    skills: [
      "Sends review requests after every job, automatically",
      "Routes unhappy feedback to you before it goes public",
      "Drafts replies to new reviews for you to approve",
      "Reminds customers who didn't respond, once",
    ],
    hire: { text: "Part of the AI Front Office.", offers: ["ai-front-office"] },
    sub: "It asks customers how the job went after it's done, and sends anything that needs your attention straight to you.",
    phone: {
      day: "Friday",
      alt: "Example: the AI Reviews Agent asks a customer for a review at 4:30 PM, drafts a reply to a new review at 4:52 PM and passes feedback to the owner at 5:15 PM.",
      notes: [
        { icon: "Star", app: "AI Reviews Agent", time: "4:30 PM", title: "Review request sent", body: "Asked today's customer how the job went." },
        { icon: "ChatText", app: "AI Reviews Agent", time: "4:52 PM", title: "New Google review", body: "A reply is drafted and waiting for you to approve." },
        { icon: "Sparkle", app: "AI Reviews Agent", time: "5:15 PM", title: "Feedback for you", body: "A customer raised a problem. Their message is in your inbox." },
      ],
    },
  },
];

export const teamUrl = (slug: TeamSlug) => `/ai-team/${slug}`;

/** The fifth wheel segment: services that bring more leads to the team. */
export const growthAddOns = {
  name: "Growth add-ons",
  short: "Add-ons",
  icon: "Megaphone",
  line: "Paid ads and AI video that bring more leads to your AI team.",
  skills: ["Paid ads with leads sent straight to your CRM", "AI video ad creatives", "Included in the AI Growth Team"],
  href: "/services",
  linkLabel: "See more services",
};

export const teamCopy = {
  worksLabel: "Works",
  works: "24/7",
  replacesLabel: "Replaces",
  viewProfile: "View profile",
  wheelLabel: "Your AI team",
  hub: "Your business",
};

/** /ai-team page (docs/SITE_CONTENT_V3.md 2.2) and profile template labels (2.3). */
export const teamPage = {
  seo: {
    title: "Meet Your AI Team | Techieficial",
    description: "AI Receptionist, Lead Responder, Follow-up Agent and Reviews Agent. Hire one or the whole team, built and managed for you.",
  },
  title: "Four AI employees. One front office that never closes.",
  intro: "Hire one to fix your biggest leak, or hire the whole team and let every lead get answered, followed up and booked.",
  cardsTitle: "The team",
  includedIn: "Included in AI Front Office",
  alsoAlone: "Also sold alone as the AI Receptionist Starter",
  flowTitle: "How they work together",
  flow: [
    "A call or lead comes in.",
    "The AI Receptionist or AI Lead Responder answers.",
    "The booking lands in your calendar.",
    "The AI Follow-up Agent chases anyone who didn't book.",
    "The AI Reviews Agent asks for a review after the job.",
  ],
  flowNote: "Everything is logged in your CRM.",
  comesWithTitle: "What every AI employee comes with",
  comesWith: [
    { title: "Trained on your business", body: "Services, prices policy, hours, service area and FAQs." },
    { title: "Your rules", body: "What to book, what to escalate, what never to say." },
    { title: "A manager", body: "We review conversations every week and keep improving them." },
    { title: "Everything logged in your CRM", body: "So nothing is lost." },
  ],
  hireWholeTeam: "Hire the whole team",
  profile: {
    breadcrumb: "AI Team",
    onShift: "On shift 24/7",
    /** Shown for AI employees whose story is not written yet. */
    whatTitle: "What it does",
    neverTitle: "What it never does",
    onboarding: {
      title: "From first call to first shift.",
      intro: "We do the setup. You approve it before anyone talks to it.",
      steps: [
        { icon: "PhoneCall", who: "Together", title: "Strategy call", body: "We map where your leads come from, what you ask them and how you book jobs." },
        { icon: "Wrench", who: "We do this", title: "Build and train", body: "We train it on your services, area and answers, then connect your channels and calendar." },
        { icon: "SealCheck", who: "You do this", title: "Test and approve", body: "You try it the way a customer would. We fix what you don't like. Nothing goes live without your OK." },
        { icon: "Lightning", who: "We do this", title: "On shift", body: "It starts work. We read the conversations every week and keep improving them." },
      ],
      trust: "Built by a CRM architect who has delivered 13+ client systems across the US, UK, Canada, Australia and New Zealand.",
      trustLink: "About Techieficial",
    },
    hire: {
      title: "Hire it with the rest of the team.",
      here: "This page",
      offerLink: "See everything in the {offer}",
    },
    faqTitle: "Questions owners ask",
    ctaTitle: "Your next lead is calling. Who's answering?",
    ctaBody: "See it handle a lead in the Demo Lab, then book a call to map it to your business.",
  },
};
