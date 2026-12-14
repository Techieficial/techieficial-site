/** Copy for every page other than home, services, industries, blog and legal. Status: needs-review. */

/**
 * Navigation (docs/SITE_CONTENT_V3.md 1.3). Each link names its v3 page in `href`. While that page is
 * not built yet, `fallback` is used instead; with no fallback the link is hidden (see lib/nav.ts).
 */
export type NavLinkDef = { label: string; href: string; fallback?: string };

export const nav = {
  team: {
    label: "AI Team",
    href: "/ai-team",
    menuToggle: "Show the AI team menu",
    cards: [
      { name: "AI Receptionist", line: "Picks up when you can't, books jobs, transfers emergencies.", icon: "Phone", href: "/ai-team/receptionist" },
      { name: "AI Lead Responder", line: "Replies to web, ad and social leads within minutes.", icon: "ChatCircle", href: "/ai-team/lead-responder" },
      { name: "AI Follow-up Agent", line: "Chases unbooked leads, open quotes and no-shows.", icon: "ArrowsClockwise", href: "/ai-team/follow-up-agent" },
      { name: "AI Reviews Agent", line: "Asks for reviews after every job.", icon: "Star", href: "/ai-team/reviews-agent" },
    ],
    wholeTeam: { title: "Hire the whole team", body: "AI Front Office: all 4 AI employees, built and managed for you.", href: "/offers/ai-front-office" },
    allLabel: "Meet the AI team",
  },
  byIndustry: "By industry",
  industries: [
    { label: "Home services", href: "/industries/home-services" },
    { label: "Tradies and contractors", href: "/industries/trades" },
    { label: "Rental agents", href: "/industries/rental-agents" },
    { label: "Gyms and studios", href: "/industries/gyms" },
    { label: "Law firms", href: "/industries/legal" },
    { label: "Agencies (white label)", href: "/agencies" },
  ] as NavLinkDef[],
  moreServices: "More services",
  services: [
    { label: "All services", href: "/services" },
    { label: "Paid ads", href: "/services/paid-ads" },
    { label: "AI video", href: "/services/ai-video" },
    { label: "CRM automation", href: "/services/marketing-automation" },
    { label: "Team training", href: "/services/training" },
  ] as NavLinkDef[],
  company: "Company",
  companyLinks: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ] as NavLinkDef[],
  links: [
    { label: "Demo Lab", href: "/demo" },
    { label: "Offers", href: "/offers" },
    { label: "Inside", href: "/inside" },
    { label: "Academy", href: "/academy" },
  ] as NavLinkDef[],
  themeToggle: "Switch between light and dark mode",
  skipLink: "Skip to content",
};

export const footer = {
  ctaTitle: "Ready to hire your AI team?",
  newsletter: {
    title: "The AI Front Desk: one automation idea every week. Free.",
    inputLabel: "Your email",
    button: "Send me ideas",
    success: "You are subscribed. Look out for the first email.",
  },
  columns: [
    {
      title: "AI Team",
      links: [
        { label: "Meet the team", href: "/ai-team" },
        { label: "Receptionist", href: "/ai-team/receptionist" },
        { label: "Lead Responder", href: "/ai-team/lead-responder" },
        { label: "Follow-up Agent", href: "/ai-team/follow-up-agent" },
        { label: "Reviews Agent", href: "/ai-team/reviews-agent" },
      ],
    },
    {
      title: "Offers",
      links: [
        { label: "AI Front Office", href: "/offers/ai-front-office" },
        { label: "AI Growth Team", href: "/offers/ai-growth-team" },
        { label: "AI Receptionist Starter", href: "/offers/ai-receptionist-starter" },
        { label: "CRM Workspace", href: "/offers/crm-workspace" },
        { label: "Missed-Call Text-Back", href: "/offers/missed-call-text-back" },
        { label: "Playbook", href: "/offers/ai-receptionist-playbook" },
        { label: "Pricing", href: "/offers" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "All services", href: "/services" },
        { label: "CRM automation", href: "/services/marketing-automation" },
        { label: "Paid ads", href: "/services/paid-ads" },
        { label: "AI video", href: "/services/ai-video" },
        { label: "Team training", href: "/services/training" },
      ],
    },
    {
      title: "Industries",
      links: [
        { label: "Home services", href: "/industries/home-services" },
        { label: "Tradies and contractors", href: "/industries/trades" },
        { label: "Rental agents", href: "/industries/rental-agents" },
        { label: "Gyms and studios", href: "/industries/gyms" },
        { label: "Law firms", href: "/industries/legal" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Demo Lab", href: "/demo" },
        { label: "Missed-call calculator", href: "/tools/missed-call-calculator" },
        { label: "Free audit", href: "/audit" },
        { label: "AI team assessment", href: "/assessment" },
        { label: "ROI calculator", href: "/tools/roi-calculator" },
        { label: "Project stories", href: "/work" },
        { label: "Blog", href: "/blog" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Inside", href: "/inside" },
        { label: "Academy", href: "/academy" },
        { label: "Agencies", href: "/agencies" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ] as { title: string; links: NavLinkDef[] }[],
  bottomLine: "AI teams for service businesses. Set up, trained and managed for you inside your CRM.",
  rights: "All rights reserved.",
  legalLinks: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Cookies", href: "/cookies" },
    { label: "SMS terms", href: "/sms-terms" },
    { label: "Accessibility", href: "/accessibility" },
  ],
  cookiePrefs: "Cookie preferences",
};

export const servicesHub = {
  feeds: "feeds",
  seo: {
    title: "Services | Techieficial",
    description: "Paid ads, AI video, CRM automation and team training. Add them to your AI team, or hire them on their own.",
  },
  title: "More ways we grow your business.",
  intro: "Add these to your AI team, or hire them on their own.",
  pairsTitle: "Pairs with your AI team",
  pairsBody: "Leads these services bring in are answered, followed up and booked by your AI team, and logged in your CRM.",
  pairsLink: "Meet the AI team",
  connectTitle: "How the services connect",
  connect: [
    { from: "ai-video", to: "paid-ads", label: "Video feeds your ads with fresh creative." },
    { from: "paid-ads", to: "marketing-automation", label: "Ads send every lead straight into the CRM." },
    { from: "ai-agents", to: "marketing-automation", label: "AI agents answer, qualify and book, then log it in the CRM." },
    { from: "training", to: "marketing-automation", label: "Training hands the system over to your team." },
  ],
  packagesTitle: "Start where you are.",
};

/** Demo Lab, "Interview your AI team" (docs/SITE_CONTENT_V3.md 2.6). Status: needs-review. */
export const demoPage = {
  seo: {
    title: "Demo Lab: Interview Your AI Team | Techieficial",
    description: "Call the AI Receptionist, test the Lead Responder and see what the system does after every call. Or book a test build for your business.",
  },
  title: "Interview your AI team before you hire it.",
  intro: "Call the AI Receptionist, test the Lead Responder and see what the system does after every call.",
  noPhoneButton: "Book a live demo",
  tabsLabel: "Demo Lab",
  tabs: {
    live: "Call the AI Receptionist",
    chat: "Test the Lead Responder",
    watch: "Watch it work",
    build: "Book a test build",
  },
  live: {
    callTitle: "Call the AI Receptionist",
    tipsTitle: "Interview tips",
    tips: ["Ask for a booking tomorrow morning.", "Say it's an emergency.", "Ask a price question.", "Ask if it's a robot."],
    callMeTitle: "Have it call me",
    callMeBody: "Enter your details and the AI Receptionist will call you in a moment.",
    callMeSubmit: "Call me now",
    whatHappened: "What just happened",
    steps: ["The call was logged in the CRM.", "The caller was tagged.", "A confirmation text was sent.", "The owner got a summary."],
  },
  chat: {
    title: "Test the Lead Responder",
    tip: "Pretend you filled in a quote form. See how fast it replies and what it asks.",
    button: "Start the chat",
    loaded: "Chat is open, see the bottom corner",
  },
  watchTitle: "Watch it work",
  build: {
    title: "Book a test build",
    intro: "Want to hear it with your business name and your services? We'll set up a test version for your business.",
    submit: "Send and pick a time",
    calendarTitle: "Test Build Session calendar",
  },
  galleryTitle: "AI video samples",
  galleryAll: "All",
};

/** Labels used on offer cards and price boxes. Page copy for /offers lives in content/offers.ts. */
export const pricingPage = {
  popular: "Most popular",
  draftNote: "Draft pricing",
  checkoutSoon: "Checkout opens soon",
  oneTimeLabel: "One-time",
  includes: "What is included",
  minimumLabel: "Minimum term",
  setup: "Setup from",
  monthly: "Monthly from",
};

/** Project stories (W-T2 6.7). */
export const workPage = {
  seo: {
    title: "CRM Automation Case Studies | Techieficial",
    description: "CRM automation case studies: real systems our founder built and delivered before Techieficial, with walkthrough videos. Shown with permission.",
  },
  title: "Builds we've done.",
  intro: "Real systems, built and delivered by our founder before Techieficial. Each one is shown with the client's permission or described without naming them.",
  filterAll: "All services",
  label: "Founder's past work",
  watch: "Watch the walkthrough",
  crumb: "Project stories",
  whoTitle: "Who",
  beforeTitle: "Before",
  builtTitle: "What was built",
  changedTitle: "What changed",
  videosTitle: "Walkthrough",
  playVideo: "Play video",
  forYouTitle: "What this means for you",
};

export const agenciesPage = {
  seo: {
    title: "White Label AI Receptionist for Agencies | Techieficial",
    description: "White label AI receptionist and CRM automation, delivered under your agency's brand. Sell more services without hiring a build team.",
  },
  title: "Sell AI teams under your brand. We build them.",
  intro: "We deliver AI Receptionists, AI Front Offices, CRM builds and AI video under your brand, with full white-label and NDA. You own the relationship, we do the fulfillment.",
  offerTitle: "What we build for you",
  offer: [
    { title: "CRM builds", body: "Pipelines, automations, booking and reporting for your clients." },
    { title: "AI Receptionists and AI Front Offices", body: "AI teams that answer, follow up and book for each of your clients." },
    { title: "AI video", body: "Ad creatives, UGC-style ads and explainers in your clients' brand." },
  ],
  howTitle: "How it works",
  how: [
    { title: "Partner call", body: "We learn about your agency, your clients and the services you want to offer." },
    { title: "Client brief", body: "You send us a brief for each client project using a simple template." },
    { title: "We build", body: "We build and test the system under your brand, with updates along the way." },
    { title: "You deliver", body: "You present the work to your client. We stay in the background for support." },
  ],
  promiseTitle: "White-label promise",
  promise: [
    "Everything is delivered under your agency's brand.",
    "We never contact your clients unless you ask us to.",
    "We sign an NDA before we see any client details.",
    "Your clients and pricing stay yours.",
  ],
  partnerIntro: "Tell us about your agency and the services you want to offer. We will reply within one business day.",
};

export const academyPage = {
  seo: {
    title: "Learn AI Automation for Business: Academy | Techieficial",
    description: "Learn AI automation for business: courses, mentorship and staff training on working with AI employees, from the people who build them.",
  },
  title: "Your AI team is ready. Is your human team?",
  intro: "Courses, mentorship and corporate training on running a business with AI employees, from the people who build them.",
  comingTitle: "Coming soon",
  coming: [
    { title: "Self-paced course", body: "Step-by-step lessons on CRM automation, AI agents and AI video." },
    { title: "Community", body: "A place to ask questions and share builds with other learners." },
    { title: "1:1 mentorship", body: "Personal guidance while you build your first real projects." },
    { title: "Corporate training", body: "Workshops for teams that want to use AI well at work." },
  ],
  forWho: "For virtual assistants, career switchers, freelancers and teams.",
  waitlistTitle: "Join the waitlist",
  waitlistBody: "Be first to hear when the Academy opens.",
  waitlistSuccess: "You are on the list. We will email you when the Academy opens.",
};

export const aboutPage = {
  seo: {
    title: "About | Techieficial",
    description: "Techieficial builds, trains and manages AI teams for service businesses in the US, UK, Canada, Australia and New Zealand.",
  },
  title: "Built by a builder.",
  intro: "Techieficial builds, trains and manages AI teams for service businesses.",
  /** Founder story (docs/SITE_CONTENT_V3.md 2.13). DRAFT: hidden until the owner approves it and supplies a photo. */
  founderApproved: false,
  founderTitle: "The founder",
  founder: [
    "Techieficial was founded by Abdulmujeeb Iyanda. He started in IT, troubleshooting systems and hardware, then moved into web and funnel design, and for the last 4+ years has specialized in CRM builds and automation.",
    "He has built CRM and automation systems for more than 13 clients across the US, UK, Canada, Australia and New Zealand, each one designed and delivered personally. The same problem came up again and again: good businesses losing leads to missed calls, slow replies and follow-up nobody had time for.",
    "Techieficial packages the fix as an AI team you can hire, built and managed by someone who has done the work by hand.",
  ],
  howTitle: "How we work",
  how: ["We build it ourselves.", "We test before anything goes live.", "We tell you what the AI can't do.", "We report every month."],
  countriesTitle: "Where we work",
  countriesBody: "We have delivered CRM and automation systems for 13+ clients across these countries:",
};

export const contactPage = {
  seo: {
    title: "Contact Techieficial",
    description: "Questions, support or partnerships: send Techieficial a message. To see the AI team at work, interview it in the Demo Lab.",
  },
  title: "Send us a message.",
  intro: "Questions, support or partnerships. Want to see the AI team at work? Interview it first.",
  formTitle: "Your message",
  calendarTitle: "Pick a time for your strategy call",
  otherWays: "Email us",
  selectionTitle: "Your choices",
  submit: "Send message",
  messageLabel: "How can we help?",
  interviewTitle: "Thinking of hiring the AI team?",
  interviewBody: "Talk to it first. It takes about 5 minutes, and if it looks like a fit you can book a call with us straight after.",
};

export const faqPage = {
  seo: {
    title: "FAQ | Techieficial",
    description: "Answers about Techieficial's services, pricing, process, AI and data, and contracts.",
  },
  title: "Frequently asked questions",
  intro: "Cannot find your answer? Send us a message from the contact page.",
};

export const blogPage = {
  seo: {
    title: "Blog | Techieficial",
    description: "Practical guides on CRM automation, AI agents, ads and AI video for service businesses.",
  },
  title: "Blog",
  intro: "Practical guides on answering leads fast, automating follow-up and using AI well.",
  toc: "On this page",
  related: "Related articles",
  minRead: "min read",
};

/** After a payment link purchase (docs/SITE_CONTENT_V3.md 2.16). Point the CRM payment links' success URL here. */
export const purchaseThanks = {
  seo: { title: "Payment Received | Techieficial", description: "Payment received. Welcome to Techieficial. Here is what happens next." },
  title: "Payment received. Welcome to Techieficial.",
  intro: "Here is what happens next.",
  steps: [
    { title: "Onboarding email", body: "Within 1 business day from support@techieficial.com." },
    { title: "Playbook buyers", body: "Check your email for the download link." },
  ],
};

export const thankYouPage = {
  seo: {
    title: "Thank You | Techieficial",
    description: "Thanks for getting in touch with Techieficial. Here is what happens next.",
  },
  title: "You're booked.",
  intro: "Here is what happens next.",
  steps: [
    { title: "Check your email", body: "Your meeting link is on its way." },
    { title: "Have your numbers in mind", body: "Your website and a recent busy week, so we can see where leads slip." },
  ],
  /** Shown only once the demo number exists. */
  callStep: { title: "Call the AI before we meet", body: "Hear what your customers would hear." },
  explore: "Before we meet",
  demoLink: "Interview the AI team in the Demo Lab",
  workLink: "See our work",
  blogLink: "Read the blog",
};

export const notFoundPage = {
  seoTitle: "Page not found | Techieficial",
  title: "This page does not exist.",
  body: "It may have moved, or the link may be wrong. These pages are a good place to start:",
  links: [
    { label: "Services", href: "/services" },
    { label: "Demo Lab", href: "/demo" },
    { label: "Offers", href: "/offers" },
    { label: "Interview the AI team", href: "/demo" },
  ],
};

export const forms = {
  name: "Your name",
  email: "Work email",
  phone: "Mobile number",
  businessType: "Type of business",
  businessTypes: ["Home services", "Trades or contracting", "Rental or letting agency", "Gym or studio", "Law firm", "Real estate", "Agency", "E-commerce", "Other"],
  staff: "Staff",
  staffOptions: ["Just me", "2 to 10", "11 to 50", "Over 50"],
  volume: "Calls or leads a month",
  volumeOptions: ["Under 30", "30 to 99", "100 to 300", "Over 300"],
  goal: "Main goal",
  goals: ["Stop missing leads", "Get more leads", "Make more content", "Train my team", "White-label for my agency"],
  budget: "Monthly budget",
  // Same bands as the interview and the CRM lead scoring (lib/scoring.ts).
  budgets: ["Under $300", "$300 to $1,299", "$1,300 to $2,500", "Over $2,500"],
  message: "Anything else we should know?",
  smsConsent:
    "I agree that Techieficial may call and text me about my enquiry at the number I gave, including with an AI assistant. Consent is not a condition of purchase. Message frequency varies. Message and data rates may apply. Reply STOP to cancel, HELP for help.",
  smsLink: "SMS terms",
  optional: "optional",
  submit: "Send",
  sending: "Sending...",
  errorGeneric: "Your message was not sent. Please try again in a moment.",
  errorRequired: "This field is required.",
  errorEmail: "Enter a valid email address, like you@company.com.",
  errorPhone: "Enter a valid phone number, including country code.",
  success: "Thanks, we have your details.",
  company: "Business name",
  siteUrl: "Website",
  city: "Main city",
  problem: "Biggest problem",
  role: "I'm a...",
  roles: ["Business owner", "Employee", "VA or freelancer", "Agency"],
  // Same wording as the interview timeline question, so the CRM lead scoring reads it (lib/scoring.ts).
  timeline: "When do you want this fixed?",
  timelines: ["This month", "In the next 3 months", "Just exploring"],
  chooseOne: "Choose one",
};

export const cookieBanner = {
  title: "Cookies",
  body: "We use necessary cookies to run the site. With your permission we also use analytics and marketing cookies to improve the site and measure our ads.",
  accept: "Accept all",
  reject: "Reject optional",
  prefs: "Preferences",
  save: "Save choices",
  analytics: "Analytics",
  analyticsBody: "Google Analytics and Microsoft Clarity help us understand how the site is used.",
  marketing: "Marketing",
  marketingBody: "The Meta Pixel measures the results of our ads.",
  necessary: "Necessary",
  necessaryBody: "Required for the site to work. Always on.",
  policy: "Cookie policy",
};

/** Small interface labels used across pages. */
export const ui = {
  allServices: "All services",
  source: "Source",
  opensNewTab: "(opens in a new tab)",
  explore: "Explore",
  readCaseStudy: "Read the case study",
  chooseOne: "Choose one",
  seeDemo: "See the demo",
  painsTitle: "Sound familiar?",
  buildTitle: "What we build",
  demoTitle: "See it working",
  processTitle: "From kickoff to launch",
  resultsTitle: "Results",
  pricingTitle: "Pricing",
  pricingFrom: "Included in the {package}, from {setup} setup and {monthly} a month. Phone, SMS and email usage billed at cost.",
  pricingLink: "See all offers",
  startSmaller: "Want to start smaller? Begin with the AI Receptionist Starter and add the rest of the team later.",
  faqTitle: "Questions about",
  relatedServices: "Related services",
  relatedIndustries: "Industries we build this for",
  workflowTitle: "How the system works",
  recommendedTitle: "Recommended package",
  servicesForTitle: "Services for",
  published: "Published",
  updated: "Updated",
  lastUpdated: "Last updated",
  platforms: "Platforms",
  comingSoon: "coming soon",
  newTab: "(opens in a new tab)",
  sourceLabel: "Source",
  results: "Results",
  whatWeBuilt: "What we built",
  problem: "The problem",
  servicesUsed: "Services used",
  demoCallBody: "Call our AI receptionist and hear it answer, qualify and book.",
  demoLabBody: "Visit the Demo Lab to test the system and book a test build for your business.",
  demoLab: "Demo Lab",
  serviceCtaTitle: "Ready to see {name} working for your business?",
  serviceCtaBody: "Interview the AI team first. If it's a fit, book a call and we'll show you what we would build first.",
  industryCtaTitle: "Ready to build this for your business?",
  answerFirstLabel: "In short",
  neverDoesTitle: "What it never does",
  industryFlowLabel: "A job in your business, step by step",
  industryFlowNote: "How it works for a typical enquiry. Every reply follows rules you approve.",
  industryPainsTitle: "Where jobs slip away today",
  industryRulesTitle: "Set up for how you work",
  industryTeamTitle: "The AI team on your shift",
  industryTeamIntro: "Each AI employee has its own page that follows one example customer from first message to booked job.",
  relatedServicesLabel: "Related services",
  neverDoesIntro: "Those decisions stay with your team.",
  experienceLink: "See the project story",
  industryCtas: {
    audit: { label: "Book a free audit", href: "/audit" },
    tryReceptionist: { label: "Try the AI Receptionist", href: "/demo" },
  },
};

/** Shared copy for every industry page (W-T2 section 6, "Applies to every industry page"). */
export const industryShared = {
  disclosure:
    "Your AI receptionist tells every caller it's an AI assistant at the start of the call. Calls may be recorded and transcribed; callers who don't want that can ask for a callback from your team.",
  faqs: [
    {
      q: "Do I have to switch software?",
      a: "No. Your AI team runs in a CRM account we set up and manage. It can work alongside your existing calendar, job or property software; exactly what connects is confirmed before you pay, not after.",
    },
    {
      q: "What if it can't help?",
      a: "It hands the caller to your team, takes a message, or books a callback, following rules you approve. You get the details by text.",
    },
  ],
};

/** Founding-client offer (W-T2 6.6, copy from docs/PROOF_PACK.md section 3). Hidden until siteConfig.founding.approved. */
export const foundingPage = {
  seo: {
    title: "Founding Client Offer: AI Front Office | Techieficial",
    description: "Be one of our first 3 AI Front Office clients: the full AI team, built and managed for you, at a founding price. Limited places.",
  },
  crumb: "Founding offer",
  title: "Be one of our first 3 AI Front Office clients.",
  intro:
    "Get the full AI Front Office, built and managed for you, at a founding price. In return, we measure the results together and, if you're happy, you tell others.",
  body: "We're opening Techieficial with three founding clients. You get every agent: the AI Receptionist, AI Lead Responder, AI Follow-up Agent and AI Reviews Agent, trained for your trade and checked by a person every week.",
  getTitle: "What you get",
  get: [
    "Setup at half price: {foundingSetup} instead of {setup}",
    "{foundingMonthly} a month for your first {months} months instead of {monthly}",
    "Live in 10 to 14 days",
    "A Revenue Recovered report every week",
  ],
  askTitle: "What we ask",
  ask: [
    "Let us measure before and after",
    "Two short feedback calls, at day 30 and day 90",
    "If you're happy, a short testimonial and permission to share your results",
  ],
  button: "Apply for a founding place",
  underButton: "3 places. Service businesses in the US, UK, Australia and New Zealand.",
  placesLeft: "Places left: {n} of 3",
  full: "All founding places are taken. The AI Front Office is still open at the regular price.",
  fullLink: "See the AI Front Office",
  terms: {
    title: "Founding terms",
    regular: "Regular price",
    regularLine: "{setup} setup + {monthly}/month",
    founding: "Founding price",
    foundingLine: "{foundingSetup} setup + {foundingMonthly}/month for {months} months, then {monthly}/month",
    places: "Places left",
    qualifies: "Who qualifies",
    qualifiesBody: "A service business with 2 to 50 staff and 100 or more calls or leads a month, in the US, UK, Australia or New Zealand.",
    agrees: "What you agree to",
    agreesBody:
      "Share before and after numbers we measure together (calls answered, reply time, booked jobs), a 15-minute feedback call at day 30 and day 90, and, if you're happy, a written testimonial in your own words and permission to publish the case study, named or anonymous, after you approve the draft. You can say no to the testimonial.",
    usage: "Phone, SMS and AI usage billed at cost.",
    /** Hidden until the owner confirms minimum term and cancellation (W-T2 6.6 [OWNER]). */
    termsLine: undefined as string | undefined,
  },
  formTitle: "Apply for a founding place",
  /** Founding price (suggested in docs/PROOF_PACK.md; owner sets the final numbers before approving). */
  price: { setup: 1750, monthly: 997, months: 6 },
  homeCard: { title: "Founding offer: 3 places", body: "The AI Front Office at a founding price, in exchange for honest feedback.", link: "See the founding offer" },
  frontOfficeCallout: "Founding offer: 3 places at a founding price.",
};
