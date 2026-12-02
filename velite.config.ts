import rehypeSlug from "rehype-slug";
import { defineCollection, defineConfig, s } from "velite";

const status = s.enum(["approved", "needs-review"]).default("needs-review");
const serviceSlug = s.enum(["marketing-automation", "paid-ads", "ai-video", "ai-agents", "training"]);
const faq = s.object({ q: s.string(), a: s.string() });
const card = s.object({ title: s.string(), body: s.string() });

const services = defineCollection({
  name: "Service",
  pattern: "services/*.md",
  schema: s
    .object({
      slug: serviceSlug,
      order: s.number(),
      name: s.string(),
      navName: s.string(),
      icon: s.string(),
      outcome: s.string().max(90),
      headline: s.string(),
      who: s.string(),
      seoTitle: s.string().max(60),
      description: s.string().max(155),
      pains: s.array(card).length(3),
      deliverables: s.array(card).min(6).max(9),
      highlights: s.array(s.string()).length(3),
      platforms: s.array(s.object({ name: s.string(), soon: s.boolean().default(false) })).default([]),
      note: s.string().optional(),
      demo: s.enum(["call", "gallery", "video", "none"]).default("none"),
      process: s.array(s.object({ title: s.string(), when: s.string(), body: s.string() })).min(3),
      pricingKey: s.string(),
      faqs: s.array(faq).length(5),
      related: s.array(serviceSlug),
      industries: s.array(s.string()),
      status,
      draft: s.boolean().default(false),
      body: s.markdown(),
    })
    .transform((data) => ({ ...data, url: `/services/${data.slug}` })),
});

const industries = defineCollection({
  name: "Industry",
  pattern: "industries/*.md",
  schema: s
    .object({
      slug: s.slug("industries"),
      name: s.string(),
      navName: s.string(),
      headline: s.string(),
      /** Sub line under the H1 (who the page is for). Leave out to hide it. */
      intro: s.string().optional(),
      /** "Answer first" summary of 2 to 3 sentences at the top of the page, for AI search (W-T2 section 3). */
      answerFirst: s.string().optional(),
      /** Primary call to action for this niche (W-T2 sitemap 1.2). */
      cta: s.enum(["strategy", "audit", "callAi", "tryReceptionist"]).default("strategy"),
      /** Optional pointer to a sibling niche page, shown under the hero. */
      seeAlso: s.object({ text: s.string(), label: s.string(), href: s.string() }).optional(),
      seoTitle: s.string().max(60),
      description: s.string().max(155),
      pains: s.array(s.object({ title: s.string(), body: s.string().optional() })).min(3).max(4),
      workflow: s.array(card).min(4).max(6),
      /** Optional "Built for ..." list of niche features. */
      builtFor: s.object({ title: s.string(), items: s.array(s.string()).min(2) }).optional(),
      /** Things the AI never does in this niche. */
      neverDoes: s.array(s.string()).optional(),
      /**
       * "Founder's past work" line. Shown only while the project story it links to is published
       * (a story stays draft until the owner confirms the client can be named).
       */
      experience: s.object({ text: s.string(), story: s.string() }).optional(),
      packageKey: s.string(),
      packageWhy: s.string(),
      /** Optional smaller starting offer, shown next to the recommended one. */
      startSmallKey: s.string().optional(),
      services: s.array(serviceSlug).min(2),
      /** Niche FAQs. The 2 shared industry FAQs (ui.industryFaqs) are added after these. */
      faqs: s.array(faq).min(2),
      status,
      draft: s.boolean().default(false),
    })
    .transform((data) => ({ ...data, url: `/industries/${data.slug}` })),
});

/**
 * Project stories (W-T2 6.7, docs/PROOF_PACK.md section 2): builds the founder delivered before Techieficial.
 * No quotes, star ratings or unconfirmed numbers. A story stays `draft: true` until the owner confirms the client
 * can be named (or approves the anonymous wording) and the videos are checked for client data.
 */
const work = defineCollection({
  name: "CaseStudy",
  pattern: "work/*.md",
  schema: s
    .object({
      slug: s.slug("work"),
      /** Story headline. */
      title: s.string(),
      seoTitle: s.string().max(60),
      /** Named client, or an anonymous description such as "US HVAC business". */
      client: s.string(),
      industry: s.string(),
      /** Leave out when the owner has not stated it. */
      country: s.string().optional(),
      summary: s.string().max(155),
      /** 3 short tags: what was built. */
      tags: s.array(s.string()).length(3),
      before: s.string().optional(),
      built: s.array(s.string()).min(1),
      /** Which parts were automation and which used AI. */
      automationVsAi: s.string().optional(),
      /** Confirmed facts only. */
      changed: s.array(s.string()).min(1),
      /** Loom walkthroughs (share links). Played only on click. */
      videos: s.array(s.object({ title: s.string(), url: s.string().url() })).default([]),
      /** "What this means for you": the matching industry page and offer. */
      forYou: s.object({ body: s.string(), links: s.array(s.object({ label: s.string(), href: s.string() })).min(1) }),
      services: s.array(serviceSlug).min(1),
      status,
      draft: s.boolean().default(false),
    })
    .transform((data) => ({ ...data, url: `/work/${data.slug}` })),
});

const blog = defineCollection({
  name: "Post",
  pattern: "blog/*.md",
  schema: s
    .object({
      slug: s.slug("blog"),
      title: s.string(),
      seoTitle: s.string().max(60),
      description: s.string().max(155),
      date: s.isodate(),
      updated: s.isodate().optional(),
      author: s.string(),
      services: s.array(serviceSlug).default([]),
      status,
      draft: s.boolean().default(false),
      metadata: s.metadata(),
      toc: s.toc(),
      body: s.markdown(),
    })
    .transform((data) => ({ ...data, url: `/blog/${data.slug}` })),
});

const legal = defineCollection({
  name: "Legal",
  pattern: "legal/*.md",
  schema: s
    .object({
      slug: s.enum(["privacy", "terms", "cookies", "sms-terms", "accessibility"]),
      title: s.string(),
      description: s.string().max(155),
      updated: s.isodate(),
      status,
      draft: s.boolean().default(false),
      body: s.markdown(),
    })
    .transform((data) => ({ ...data, url: `/${data.slug}` })),
});

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: { services, industries, work, blog, legal },
  markdown: { gfm: true, rehypePlugins: [rehypeSlug] },
});
