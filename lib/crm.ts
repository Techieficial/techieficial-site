import type { LeadOutput, LeadSource } from "./lead";
import { qualify } from "./qualify";

/**
 * Builds the flat payload the CRM workflow expects (docs/CRM_SETUP.md, section 3).
 * Every key is always sent, empty when unknown, so the CRM mapping never breaks.
 */

/** Site form id to the CRM `source` value ("Website: {source}" in the CRM). */
const crmSource: Record<LeadSource, string> = {
  contact: "contact-form",
  interview: "demo-interview",
  "interview-result": "demo-interview",
  "demo-callme": "demo-callme",
  "test-build": "test-build",
  newsletter: "newsletter",
  academy: "academy-waitlist",
  agency: "agency-partner",
  audit: "audit",
  calculator: "calculator",
  founding: "founding-client",
};

/** One CRM tag per submission, from the allowed list in docs/CRM_SETUP.md. */
function crmTag(lead: LeadOutput) {
  // Worked out again on the server from the answers, so the tag can't be set by the browser.
  if (lead.source === "interview-result") {
    const r = qualify(lead.answers ?? {});
    return r.qualified ? "lead-qualified" : r.hotNurture ? "lead-hot-nurture" : "lead-nurture";
  }
  if (lead.source === "contact") return lead.selection?.size || lead.selection?.goal ? "engine-builder" : "contact-form";
  return crmSource[lead.source];
}

function splitName(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return { first: parts[0] ?? "", last: parts.slice(1).join(" ") };
}

export function toCrmPayload(lead: LeadOutput, ctx: { pageUrl?: string; utm?: Record<string, string>; tag?: string; note?: string; leadTier?: string }) {
  const { first, last } = splitName(lead.name);
  const extra = Object.entries(lead.answers ?? {}).map(([q, a]) => `${q}: ${a}`);
  const result = lead.source === "interview-result" ? qualify(lead.answers ?? {}) : undefined;
  const scoreLine = result ? `Qualification score: ${result.score}/10, ${result.qualified ? "qualified" : result.hotNurture ? "hot, just exploring" : "nurture"}` : "";
  const message = [lead.message, ...extra, scoreLine, ctx.note].filter(Boolean).join("\n");
  const sel = lead.selection ?? {};
  const utm = ctx.utm ?? {};
  return {
    first_name: first,
    last_name: last,
    email: lead.email,
    phone: lead.phone ?? "",
    company_name: lead.company ?? "",
    source: crmSource[lead.source],
    tag: ctx.tag ?? crmTag(lead),
    business_type: lead.businessType ?? "",
    business_size: sel.size ?? "",
    main_goal: lead.goal ?? sel.goal ?? "",
    budget_range: lead.budget ?? "",
    message,
    product_interest: sel.package ?? sel.service ?? "",
    selected_services: sel.services ?? "",
    sms_consent: lead.smsConsent ? "true" : "false",
    // Demo call (Dec 14, 2026): the CRM maps these to Lead Tier and Call Consent Date. Empty when not given.
    lead_tier: ctx.leadTier ?? "",
    call_consent: lead.callConsent ? "true" : "false",
    call_consent_date: lead.callConsent ? new Date().toISOString() : "",
    page_url: ctx.pageUrl ?? "",
    utm_source: utm.utm_source ?? "",
    utm_medium: utm.utm_medium ?? "",
    utm_campaign: utm.utm_campaign ?? "",
    utm_content: utm.utm_content ?? "",
    utm_term: utm.utm_term ?? "",
  };
}
