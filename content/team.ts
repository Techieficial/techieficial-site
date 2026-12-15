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

export type AgentIcon = "Instagram" | "Messenger" | "ChatText" | "ChatCircleDots" | "Megaphone" | "Sparkle" | "CalendarCheck" | "Phone" | "PhoneTransfer" | "ArrowsClockwise" | "Star" | "UserCircleCheck" | "Bell";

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
    /** Where it works; the first one is the one this example uses. */
    channels: { label: string; icon?: AgentIcon }[];
    contact: string;
    contactLine: string;
    /** `note` is a line of context in the thread, such as "Quote sent Monday". */
    thread: { from: "lead" | "ai" | "note"; text: string; step: number }[];
    panels: { title: string; step: number; empty: string; done: string; rows: { label: string; value: string }[] }[];
    chapters: { time: string; title: string; body: string }[];
  };
  /** Five rules, each shown the way a customer or the owner would meet it. Order: a big message, an exchange, a short one, a yes/no pair, a switch. */
  rules: { title: string; intro: string; items: AgentRule[] };
};

export type AgentRule = { title: string; body: string } & (
  | { kind: "bubble"; bubble: string }
  | { kind: "exchange"; lead: string; ai: string; chip: string }
  | { kind: "plain"; icon?: AgentIcon }
  | { kind: "chips"; yes: string; no: string }
  /** A working switch. `off` and `on` say what each position means; `accentWhenOn` marks which one is the AI at work. */
  | { kind: "switch"; label: string; off: string; on: string; accentWhenOn?: boolean }
);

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
    job: "Picks up your business line when you can't, day and night. Finds out what the caller needs, books them into your calendar and sends you a summary. Urgent calls get transferred to you.",
    skills: [
      "Answers inbound calls 24/7, including weekends and holidays",
      "Qualifies callers: what they need, where they are, how urgent it is",
      "Books appointments into your calendar, with text and email confirmations",
      "Transfers emergencies to you or your on-call number",
      "Takes messages and answers common questions from your knowledge base",
      "Sends you a summary after each call it takes",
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
      day: "Wednesday",
      alt: "Example: at 2:14 AM a customer calls about a leaking water heater. By 2:17 AM the AI Receptionist has checked it is not an emergency and booked the job for 8:00 AM.",
      notes: [
        { icon: "Phone", app: "AI Receptionist", time: "2:14 AM", title: "Answering a call", body: "James, about a leaking water heater." },
        { icon: "Sparkle", app: "AI Receptionist", time: "2:15 AM", title: "Not an emergency", body: "He has shut the valve off. No need to wake your on-call tech." },
        { icon: "CalendarCheck", app: "AI Receptionist", time: "2:17 AM", title: "Job booked", body: "Water heater leak, today at 8:00 AM. Summary is in your inbox." },
      ],
    },
    story: {
      endings: {
        title: "Same call. Two endings.",
        intro: "Calls that go to voicemail often go to the next business on the list.",
        note: "Example scenario. Names and times are made up.",
        lanes: [
          {
            label: "Straight to voicemail",
            outcome: "Job lost",
            total: "5 h 21 min after his call",
            won: false,
            events: [
              { time: "2:14 AM", text: "James calls about a leaking water heater. You're asleep." },
              { time: "2:15 AM", gap: "1 min later", text: "He gets your voicemail and hangs up." },
              { time: "2:19 AM", gap: "4 min later", text: "He calls the next plumber on the list. They pick up." },
              { time: "7:35 AM", gap: "5 h 16 min later", long: true, text: "You call back. He's already booked." },
            ],
          },
          {
            label: "AI Receptionist on shift",
            outcome: "Job booked",
            total: "3 min after his call",
            won: true,
            events: [
              { time: "2:14 AM", text: "James calls about a leaking water heater. You're asleep." },
              { time: "2:14 AM", gap: "A few rings later", text: "It picks up and says it's an AI assistant." },
              { time: "2:15 AM", gap: "1 min later", text: "It checks whether it's an emergency. The valve is off." },
              { time: "2:17 AM", gap: "2 min later", text: "It books him in for 8:00 AM." },
            ],
          },
        ],
      },
      journey: {
        title: "What happened on that call.",
        intro: "The same call, step by step. Every answer follows a script and rules you approve before it goes live.",
        note: "Demo call. Names and details are made up.",
        alt: "Demo: a customer calls at 2:14 AM about a leaking water heater. The AI Receptionist picks up, finds out what he needs, checks it is not an emergency, books the job and sends the owner a summary.",
        channels: [{ label: "After hours" }, { label: "While you're on a job" }, { label: "Weekends" }, { label: "Holidays" }],
        contact: "James",
        contactLine: "Phone call, 2:14 AM",
        thread: [
          { from: "ai", step: 0, text: "Thanks for calling. I'm the team's AI assistant, and this call may be recorded. How can I help?" },
          { from: "lead", step: 1, text: "It's James. My water heater is leaking into the garage." },
          { from: "ai", step: 1, text: "Sorry to hear that, James. Is water still coming out, or have you been able to shut it off?" },
          { from: "lead", step: 2, text: "I shut the valve off. It's stopped." },
          { from: "ai", step: 3, text: "Good. A plumber can be with you at 8:00 AM or 10:30 AM today. Which works?" },
          { from: "lead", step: 3, text: "8:00, please." },
          { from: "ai", step: 3, text: "You're booked for 8:00 AM. I'll text you a confirmation now." },
        ],
        panels: [
          {
            title: "Call details",
            step: 2,
            empty: "Filled in as the caller answers.",
            done: "Not urgent",
            rows: [
              { label: "Caller", value: "James" },
              { label: "Needs", value: "Water heater leak" },
              { label: "Urgent", value: "No, valve is off" },
            ],
          },
          {
            title: "Your calendar",
            step: 3,
            empty: "Open times come from your calendar.",
            done: "Booked",
            rows: [
              { label: "Today", value: "8:00 AM" },
              { label: "Job", value: "Water heater, James" },
              { label: "Text", value: "Confirmation sent" },
            ],
          },
          {
            title: "Your summary",
            step: 4,
            empty: "Sent when the call ends.",
            done: "Sent",
            rows: [
              { label: "Sent", value: "2:17 AM" },
              { label: "Transcript", value: "In your CRM" },
              { label: "To do", value: "Nothing" },
            ],
          },
        ],
        chapters: [
          { time: "2:14 AM", title: "The phone rings. It picks up.", body: "Forward your number to it, or keep answering and let it take the calls you can't. It says it's an AI assistant at the start of the call." },
          { time: "2:14 AM", title: "It finds out what they need.", body: "It asks what you would ask: what the job is, where they are and how soon they need it. Common questions are answered from the details you give us." },
          {
            time: "2:15 AM",
            title: "It checks how urgent it is.",
            body: "You set the trigger words, such as \"burst pipe\" or \"no heat\". When it hears one, it transfers the call to you or your on-call number. If nobody picks up, it takes the details, tells the caller when to expect a call back and texts you straight away.",
          },
          { time: "2:17 AM", title: "It books the job.", body: "It offers open times from your calendar, books the one they pick and texts a confirmation." },
          { time: "2:17 AM", title: "You wake up to the summary.", body: "Who called, what they need and what's booked. The recording and transcript are in your CRM." },
        ],
      },
      rules: {
        title: "Your rules. It follows them.",
        intro: "Nothing goes live until you have called it yourself and approved how it answers.",
        items: [
          {
            kind: "bubble",
            title: "It says it's an AI at the start of the call.",
            body: "It also says the call may be recorded. Callers who don't want that can ask for a callback from your team.",
            bubble: "I'm the team's AI assistant, and this call may be recorded.",
          },
          {
            kind: "exchange",
            title: "It transfers emergencies.",
            body: "You choose the trigger words. If nobody picks up, it takes the details, tells the caller when to expect a call back and texts you.",
            lead: "Water's coming through the ceiling!",
            ai: "That's urgent. I'm transferring you to the on-call plumber now.",
            chip: "Transferred to your on-call number",
          },
          { kind: "plain", icon: "CalendarCheck", title: "It only books times you have.", body: "Open slots come from your calendar. It doesn't promise a time you can't keep." },
          { kind: "chips", title: "It sticks to prices you approve.", body: "It shares the ranges you set. Firm quotes stay with you.", yes: "Approved price range", no: "Firm quote" },
          {
            kind: "switch",
            title: "You choose when it answers.",
            body: "Forward your number to it, or keep answering and let it take the calls you can't.",
            label: "Let it answer first",
            off: "You answer first. It picks up when you can't.",
            on: "It answers first. Urgent calls still come to you.",
            accentWhenOn: true,
          },
        ],
      },
    },
    faqs: [
      { q: "Will callers know it's an AI?", a: "Yes. It says so at the start of the call, and that the call may be recorded. Callers who don't want that can ask for a callback from your team." },
      {
        q: "What happens in an emergency?",
        a: "You set the trigger words. When it hears one, it transfers the call to you or your on-call number. If nobody picks up, it takes the details, tells the caller when to expect a call back and texts you straight away.",
      },
      { q: "Does it use my existing number?", a: "Yes. Forward your current number to it, or keep answering and let it take the calls you can't. We can also set up a new number." },
      { q: "What if it can't help the caller?", a: "It hands the caller to your team, takes a message or books a callback, following rules you approve. You get the details by text." },
      { q: "What languages?", a: "English." },
      { q: "Can I listen to calls?", a: "Yes. Calls it takes are recorded and transcribed in your CRM." },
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
      title: "Speed to Lead Automation: AI Lead Responder | Techieficial",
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
        items: [
          { kind: "bubble", title: "It says it's an AI.", body: "It introduces itself as your AI assistant. It never pretends to be a person.", bubble: "Hi Maria, I'm the AI assistant here." },
          {
            kind: "exchange",
            title: "It hands over when it should.",
            body: "If a lead asks for a person, or asks something it can't answer, it passes them to your team with the details.",
            lead: "Can I speak to someone?",
            ai: "Of course. I'm passing you to the team now.",
            chip: "Handed to your team, details attached",
          },
          { kind: "plain", icon: "UserCircleCheck", title: "It only messages people who contacted you.", body: "No cold outreach and no bought lists." },
          { kind: "chips", title: "It sticks to prices you approve.", body: "It shares the ranges you set. Firm quotes stay with you.", yes: "Approved price range", no: "Firm quote" },
          {
            kind: "switch",
            title: "You can step in at any time.",
            body: "Reply from the CRM inbox or app and it steps back.",
            label: "Take over this conversation",
            off: "The AI is replying.",
            on: "You're replying. The AI has stepped back.",
          },
        ],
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
    cardSkills: ["Chases unbooked leads and open quotes", "Invites no-shows to rebook", "Wakes up old customers"],
    replaces: "The follow-up nobody has time for.",
    seo: {
      title: "Automated Lead Follow-up: AI Follow-up Agent | Techieficial",
      description: "Follow-up for unbooked leads, quiet quotes and no-shows, on a set schedule until they book, reply or opt out. Built and managed for you.",
    },
    h1: "The follow-up you never have time for.",
    job: "Follows up on leads that didn't book, quotes that went quiet and no-shows, on a set schedule until they book, reply or opt out. Once a quarter it reaches out to past customers so they come back to you instead of searching again.",
    skills: [
      "14-day follow-up for leads who didn't book (SMS and email)",
      "Quote follow-up on a set schedule until they book, reply or opt out",
      "Invites no-shows to pick a new time",
      "Reactivation campaigns to your past customers and old leads",
      "Stops the moment someone replies, books or opts out",
    ],
    hire: { text: "Part of the AI Front Office. One-time database reactivation is also available as an add-on.", offers: ["ai-front-office"] },
    sub: "It checks in on leads that didn't book, quotes that went quiet and no-shows, on a schedule you set.",
    phone: {
      day: "Thursday",
      alt: "Example: at 9:05 AM the AI Follow-up Agent checks in on a quote that has been quiet since Monday. The customer replies at 11:20 AM and the job is booked by 11:24 AM.",
      notes: [
        { icon: "ArrowsClockwise", app: "AI Follow-up Agent", time: "9:05 AM", title: "Checked in with Dan", body: "His roof repair quote has been quiet since Monday." },
        { icon: "ChatText", app: "AI Follow-up Agent", time: "11:20 AM", title: "Dan replied", body: "\"Yes, let's go ahead.\" Offering him your open dates." },
        { icon: "CalendarCheck", app: "AI Follow-up Agent", time: "11:24 AM", title: "Job booked", body: "Roof repair, Monday at 8:00 AM. Summary is in your inbox." },
      ],
    },
    story: {
      endings: {
        title: "Same quote. Two endings.",
        intro: "Most quotes need more than one nudge. On a busy week, the nudge is the first thing to slip.",
        note: "Example scenario. Names and times are made up.",
        lanes: [
          {
            label: "No one follows up",
            outcome: "Job lost",
            total: "8 days after the quote",
            won: false,
            events: [
              { time: "Mon 10:30 AM", text: "You send Dan a quote for a roof repair." },
              { time: "Wed", gap: "2 days later", text: "No reply. You mean to call him, but you're on a roof all day." },
              { time: "Fri", gap: "2 days later", text: "Still quiet. You assume he isn't interested." },
              { time: "Next Tue", gap: "4 days later", long: true, text: "You call. He has already hired another roofer." },
            ],
          },
          {
            label: "Follow-up Agent on shift",
            outcome: "Job booked",
            total: "3 days after the quote",
            won: true,
            events: [
              { time: "Mon 10:30 AM", text: "You send Dan a quote for a roof repair." },
              { time: "Thu 9:05 AM", gap: "3 days later", text: "No reply, so it checks in by text." },
              { time: "Thu 11:20 AM", gap: "2 h 15 min later", text: "Dan replies. He wants to go ahead." },
              { time: "Thu 11:24 AM", gap: "4 min later", text: "It books the repair for Monday at 8:00 AM." },
            ],
          },
        ],
      },
      journey: {
        title: "What happened to that quote.",
        intro: "The same follow-up, step by step. You approve the schedule and the wording before anything is sent.",
        note: "Demo conversation. Names and details are made up.",
        alt: "Demo: a quote goes quiet for three days. The AI Follow-up Agent checks in by text, the customer replies, it books the job and sends the owner a summary.",
        channels: [{ label: "Open quotes" }, { label: "Unbooked leads" }, { label: "No-shows" }, { label: "Past customers" }],
        contact: "Dan",
        contactLine: "Text message",
        thread: [
          { from: "note", step: 0, text: "Quote sent Monday, 10:30 AM" },
          { from: "note", step: 0, text: "No reply for 3 days" },
          { from: "ai", step: 1, text: "Hi Dan, it's the team's AI assistant. Any questions about the roof repair quote we sent on Monday? Reply STOP to opt out." },
          { from: "lead", step: 2, text: "Thanks for the nudge. Yes, let's go ahead." },
          { from: "ai", step: 3, text: "Great. The crew can start Monday or Wednesday at 8:00 AM. Which is better?" },
          { from: "lead", step: 3, text: "Monday." },
          { from: "ai", step: 3, text: "You're booked for Monday at 8:00 AM. You'll get a text confirmation now." },
        ],
        panels: [
          {
            title: "Follow-up",
            step: 2,
            empty: "Runs on the schedule you set.",
            done: "Stopped",
            rows: [
              { label: "Quote", value: "Roof repair" },
              { label: "Check-ins sent", value: "1" },
              { label: "Why it stopped", value: "Dan replied" },
            ],
          },
          {
            title: "Your calendar",
            step: 3,
            empty: "Open times come from your calendar.",
            done: "Booked",
            rows: [
              { label: "Monday", value: "8:00 AM" },
              { label: "Job", value: "Roof repair, Dan" },
              { label: "Text", value: "Confirmation sent" },
            ],
          },
          {
            title: "Your summary",
            step: 4,
            empty: "Sent when the follow-up ends.",
            done: "Sent",
            rows: [
              { label: "Sent", value: "11:24 AM" },
              { label: "Quote", value: "Accepted" },
              { label: "To do", value: "Nothing" },
            ],
          },
        ],
        chapters: [
          { time: "Mon 10:30 AM", title: "A quote goes quiet.", body: "It watches your open quotes, the leads who didn't book and your no-shows in the CRM. When one goes quiet, the follow-up starts on the schedule you set." },
          { time: "Thu 9:05 AM", title: "It checks in, on your schedule.", body: "A short message by text or email, in wording you approve. It says it's an AI assistant and tells them how to opt out." },
          { time: "Thu 11:20 AM", title: "The customer replies.", body: "The follow-up stops as soon as they reply, book or opt out. If they ask something it can't answer, such as a discount, it passes the question to you." },
          { time: "Thu 11:24 AM", title: "It books the next step.", body: "It offers open times from your calendar and books the one they pick. A no-show gets an invitation to pick a new time." },
          { time: "Thu 11:24 AM", title: "You get the summary.", body: "Which quote, what they said and what's booked. If the schedule ends with no reply, it stops and tells you that too." },
        ],
      },
      rules: {
        title: "Your rules. It follows them.",
        intro: "You approve the schedule and every message before the first one goes out.",
        items: [
          { kind: "bubble", title: "It says it's an AI.", body: "Each check-in comes from your AI assistant, in wording you approve. It never pretends to be a person.", bubble: "Hi Dan, it's the team's AI assistant." },
          {
            kind: "exchange",
            title: "It stops when they say stop.",
            body: "Messages tell people how to opt out. If they reply STOP, book or answer, the follow-up ends.",
            lead: "STOP",
            ai: "You're unsubscribed and won't get any more messages from us.",
            chip: "Follow-up ended, no more messages",
          },
          { kind: "plain", icon: "UserCircleCheck", title: "It only follows up with your own leads.", body: "People who asked you for a quote, made an enquiry or booked with you. No bought lists." },
          { kind: "chips", title: "It doesn't negotiate for you.", body: "It can share what's on the quote. Discounts and changes to the job go to you.", yes: "What's on the quote", no: "Discounts" },
          {
            kind: "switch",
            title: "You can take a lead off the list.",
            body: "Already spoke to them, or know they're away? Pause the follow-up for that lead.",
            label: "Pause follow-up for this lead",
            off: "Following up on schedule.",
            on: "Paused. No messages go to this lead.",
          },
        ],
      },
    },
    cta: { title: "Last week's quote is still open. Who's following up?", body: "See the AI team at work in the Demo Lab, then book a call to map it to your business." },
    faqs: [
      { q: "How often does it follow up?", a: "On a schedule you set and approve, for example a few check-ins over 14 days by text and email. It stops as soon as they book, reply or opt out." },
      { q: "Can people opt out?", a: "Yes. Messages tell people how to opt out. If someone replies STOP, the follow-up ends and they aren't messaged again." },
      { q: "Will people know it's an AI?", a: "Yes. It introduces itself as your AI assistant. It never pretends to be a person." },
      { q: "What if they reply with a question?", a: "It answers what you've approved, such as what's on the quote or your next open times. Anything else, like a discount, is passed to you with the conversation." },
      { q: "What happens to no-shows?", a: "They get an invitation to pick a new time. It doesn't rebook anyone automatically." },
      { q: "Can it contact old leads and past customers?", a: "Yes. One-time database reactivation is available as an add-on. It only contacts people who are already your leads or customers." },
    ],
  },
  {
    slug: "reviews-agent",
    name: "AI Reviews Agent",
    short: "Reviews",
    icon: "Star",
    line: "Asks customers for a review after each completed job.",
    cardSkills: ["Checks in after every job", "Sends your Google review link", "Replies to reviews in your voice"],
    replaces: "\"We should really ask for reviews.\"",
    seo: {
      title: "Automated Google Review Requests | Techieficial",
      description: "After every completed job it checks in, sends your Google review link and replies to each review in your brand voice. Every customer gets the same link.",
    },
    h1: "Every job ends with a review request.",
    job: "After every completed job, it checks in with your customer, sends your Google review link and replies to each new review in your brand voice. Every customer gets the same request and the same link. Any problem a customer raises comes straight to you.",
    skills: [
      "Checks in after every completed job to ask how it went",
      "Sends every customer the same review request and the same link",
      "Replies to new Google reviews in your brand voice, automatically",
      "Holds reviews about refunds, legal issues or faults for you to check",
      "Reminds customers who didn't respond, once",
      "Passes problems a customer raises straight to you",
    ],
    hire: { text: "Part of the AI Front Office.", offers: ["ai-front-office"] },
    sub: "After each completed job it checks in, sends your Google review link, reminds once and replies to the review in your voice.",
    phone: {
      day: "Wednesday",
      alt: "Example: at 6:10 PM, two hours after the job, the AI Reviews Agent checks in with a customer. She replies at 6:25 PM and gets the review link, posts a review at 7:15 PM, and a reply in the business's voice goes up at 7:16 PM.",
      notes: [
        { icon: "ChatText", app: "AI Reviews Agent", time: "6:10 PM", title: "Checked in", body: "Thanked Maria for today's AC repair and asked how it went." },
        { icon: "ChatText", app: "AI Reviews Agent", time: "6:25 PM", title: "Review link sent", body: "Maria replied, and your Google review link went out." },
        { icon: "Star", app: "AI Reviews Agent", time: "7:15 PM", title: "New Google review", body: "Maria posted a review on Google." },
        { icon: "Sparkle", app: "AI Reviews Agent", time: "7:16 PM", title: "Reply posted", body: "Thanked Maria on Google in your voice." },
      ],
    },
    story: {
      endings: {
        title: "Same job. Two endings.",
        intro: "Most customers don't leave a review unless asked. After a long day, asking is easy to forget.",
        note: "Example scenario. Names and times are made up.",
        lanes: [
          {
            label: "No one asks",
            outcome: "No review",
            total: "A week later, still not asked",
            won: false,
            events: [
              { time: "4:10 PM", text: "Maria's AC repair is marked complete." },
              { time: "4:15 PM", gap: "5 min later", text: "Your technician heads to the next job. Nobody asks." },
              { time: "9:00 PM", gap: "4 h 45 min later", text: "You mean to text her. You're still writing quotes." },
              { time: "Next week", gap: "7 days later", long: true, text: "You remember. It feels too late to ask." },
            ],
          },
          {
            label: "Reviews Agent on shift",
            outcome: "Review posted",
            total: "The same evening",
            won: true,
            events: [
              { time: "4:10 PM", text: "Maria's AC repair is marked complete." },
              { time: "6:10 PM", gap: "2 h later", text: "It thanks her and asks how the job went." },
              { time: "6:25 PM", gap: "15 min later", text: "She replies, and your Google review link goes out." },
              { time: "7:15 PM", gap: "50 min later", text: "Maria posts her review." },
              { time: "7:16 PM", gap: "1 min later", text: "It replies on Google in your voice." },
            ],
          },
        ],
      },
      journey: {
        title: "What happened after that job.",
        intro: "The same request, step by step. You approve the wording before the first one is sent.",
        note: "Demo conversation. Names and details are made up.",
        alt: "Demo: a job is marked complete. The AI Reviews Agent checks in, the customer replies and gets the review link, she posts a review, and a reply in the business's voice goes up on Google.",
        channels: [{ label: "Text message", icon: "ChatText" }, { label: "Email" }],
        contact: "Maria",
        contactLine: "Text message",
        thread: [
          { from: "note", step: 0, text: "AC repair marked complete, 4:10 PM" },
          { from: "ai", step: 1, text: "Hi Maria, thanks for having us out for your AC repair today. How did everything go? Just reply here. Reply STOP to opt out." },
          { from: "lead", step: 1, text: "Great, thanks for coming out so quickly." },
          { from: "ai", step: 1, text: "Glad to hear it. Would you leave us a Google review? Here's the link." },
          { from: "note", step: 2, text: "Maria posted a Google review, 7:15 PM" },
          { from: "note", step: 3, text: "Reply posted on Google in your voice, 7:16 PM" },
        ],
        panels: [
          {
            title: "New review",
            step: 2,
            empty: "Shows up when a customer posts.",
            done: "Posted",
            rows: [
              { label: "From", value: "Maria" },
              { label: "Where", value: "Google" },
              { label: "Posted", value: "7:15 PM" },
            ],
          },
          {
            title: "Your reply",
            step: 3,
            empty: "Posted when a review comes in.",
            done: "Posted",
            rows: [
              { label: "Written", value: "7:16 PM" },
              { label: "Posted", value: "7:16 PM" },
              { label: "Tone", value: "Friendly" },
            ],
          },
          {
            title: "Your summary",
            step: 4,
            empty: "Sent when there is something for you.",
            done: "Sent",
            rows: [
              { label: "Asked", value: "Maria, 6:10 PM" },
              { label: "Review", value: "Posted" },
              { label: "To do", value: "Nothing" },
            ],
          },
        ],
        chapters: [
          { time: "4:10 PM", title: "A job is marked complete.", body: "When a job is marked complete in your CRM, the request is lined up. Nobody has to remember to ask." },
          { time: "6:10 PM", title: "It checks in, then asks.", body: "Two hours after the job, a thank-you and a quick \"how did everything go?\" by text and email. When they reply, or after a day with no reply, your Google review link follows. Every customer gets the same link, whatever their answer." },
          { time: "7:15 PM", title: "The review comes in.", body: "Most people just need the link in front of them. If there is no review after a few days, it sends one reminder and then stops." },
          { time: "7:16 PM", title: "It replies in your voice.", body: "A short, friendly reply goes up on Google within minutes. Reviews that mention a refund, a legal issue or a fault are held for you to check first." },
          { time: "7:16 PM", title: "You get the summary.", body: "Who was checked in with, who left a review and what it replied. If a customer replies with a problem, their message comes straight to you." },
        ],
      },
      rules: {
        title: "Your rules. It follows them.",
        intro: "You approve the wording and the tone before anything goes out in your name.",
        items: [
          {
            kind: "bubble",
            title: "It asks every customer the same way.",
            body: "Same message, same link, whatever their experience. Google's review rules don't allow asking only the customers you expect to be positive.",
            bubble: "Thanks for having us out today. Would you leave us a Google review?",
          },
          {
            kind: "exchange",
            title: "Problems come straight to you.",
            body: "If a customer replies with a complaint, it doesn't argue or make promises. It passes the message to you.",
            lead: "Honestly, the tech left a mess in the hallway.",
            ai: "I'm sorry about that. I've passed this to the owner, who will be in touch.",
            chip: "Sent to you, job details attached",
          },
          { kind: "plain", icon: "Bell", title: "One reminder, then it stops.", body: "No review after a few days? It nudges once. After that it leaves them alone." },
          { kind: "chips", title: "Replies go out in your voice.", body: "It replies to every new Google review in the tone you pick. Reviews about refunds, legal issues or faults wait for you.", yes: "Friendly reply in minutes", no: "Reviews left unanswered" },
          {
            kind: "switch",
            title: "You can pause it at any time.",
            body: "Going away, or changing your wording? Pause requests and switch them back on when you're ready.",
            label: "Pause review requests",
            off: "Requests go out after each completed job.",
            on: "Paused. No requests are being sent.",
          },
        ],
      },
    },
    cta: { title: "Today's job is done. Who's asking for the review?", body: "See the AI team at work in the Demo Lab, then book a call to map it to your business." },
    faqs: [
      {
        q: "Does it only ask happy customers?",
        a: "No. It checks in with every customer, and every customer gets the same request and the same link, whatever they answer. Google's review rules don't allow asking only the customers you expect to be positive.",
      },
      { q: "Can it offer a discount for a review?", a: "No. Google's review rules don't allow rewards in exchange for reviews, so it only asks." },
      { q: "How does it know a job is finished?", a: "When the job is marked complete in your CRM. If you use other job software, what connects is confirmed before you pay." },
      { q: "How many reminders does it send?", a: "One. If there is still no review, it stops." },
      { q: "Does it reply to reviews by itself?", a: "Yes. Once your Google Business Profile is connected, it replies to new reviews within minutes in the tone you pick. You can switch it to drafts for you to approve at any time." },
      { q: "What if someone leaves a bad review?", a: "It tells you straight away. Reviews that mention a refund, a legal issue or a fault are held for you to check before any reply goes up. It can't remove reviews." },
      { q: "Where do the reviews go?", a: "On your Google Business Profile, through your own review link." },
    ],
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
  intro: "Hire one to fix your biggest leak, or hire the whole team and let your leads get answered, followed up and booked.",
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
