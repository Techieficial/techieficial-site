import * as z from "zod/mini";

/** Where a lead came from, and the CRM tag it gets. */
export const leadSources = {
  contact: "contact-form",
  /** Interview flow, step 1: details before talking to the AI. */
  interview: "demo-interview",
  /** Interview flow, last step: answers. Tag is lead-qualified or lead-nurture (lib/crm.ts). */
  "interview-result": "lead-qualified",
  "demo-callme": "demo-callme",
  "test-build": "test-build",
  newsletter: "newsletter",
  academy: "academy-waitlist",
  agency: "agency-partner",
  audit: "audit",
  calculator: "calculator",
  founding: "founding-client",
} as const;

export type LeadSource = keyof typeof leadSources;

const text = (max: number) => z.optional(z.string().check(z.trim(), z.maxLength(max)));

const phone = z.string().check(z.trim(), z.regex(/^\+?[\d\s().-]{7,20}$/, "phone"));

// zod/mini keeps the browser bundle small; the same schema runs on the server.
export const leadSchema = z
  .object({
    source: z.enum(Object.keys(leadSources) as [LeadSource, ...LeadSource[]]),
    name: text(120),
    company: text(120),
    email: z.string().check(z.trim(), z.toLowerCase(), z.email("email"), z.maxLength(254)),
    phone: z.optional(z.union([phone, z.literal("")])),
    businessType: text(80),
    goal: text(120),
    budget: text(60),
    message: text(4000),
    smsConsent: z._default(z.boolean(), false),
    /** Interview step 1: the visitor agreed that the AI may call them for the live demo. */
    callConsent: z._default(z.boolean(), false),
    /** Interview step 1: the visitor's local hour (0 to 23), so the server knows if Mira may call out right now. */
    localHour: z.optional(z.number().check(z.int(), z.gte(0), z.lte(23))),
    answers: z.optional(z.record(z.string(), z.string().check(z.maxLength(1000)))),
    selection: z.optional(z.record(z.string(), z.string().check(z.maxLength(300)))),
    page: text(500),
    /** Honeypot. Real people never fill this in. */
    website: z.optional(z.string().check(z.maxLength(0))),
    turnstileToken: text(4096),
  })
  .check(
    z.superRefine((data, ctx) => {
      // Email-only forms (newsletter, calculator result) do not ask for a name.
      if (data.source !== "newsletter" && data.source !== "calculator" && !data.name) ctx.addIssue({ code: "custom", path: ["name"], message: "required", input: data.name });
      if ((data.source === "audit" || data.source === "test-build" || data.source === "founding") && !data.company) {
        ctx.addIssue({ code: "custom", path: ["company"], message: "required", input: data.company });
      }
      if ((data.source === "demo-callme" || data.source === "interview" || data.source === "audit") && !data.phone) {
        ctx.addIssue({ code: "custom", path: ["phone"], message: "required", input: data.phone });
      }
      if (data.source === "interview" && !data.callConsent) ctx.addIssue({ code: "custom", path: ["callConsent"], message: "required", input: data.callConsent });
    }),
  );

export type LeadInput = z.input<typeof leadSchema>;
export type LeadOutput = z.output<typeof leadSchema>;
