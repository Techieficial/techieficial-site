import { interviewQuestions } from "@/content/interview";
import { forms } from "@/content/pages";
import type { LeadOutput } from "./lead";

/**
 * Turns form answers into the exact values the CRM lead scoring reads (Lead Engine Build Pack, S1).
 * The scoring workflow compares plain text, so every value here must match its wording:
 * - Business Type: Home services, Trades or building, Property, Fitness, Auto (+15); Dental, Med spa,
 *   Legal, Wedding venue, Veterinary (Junk)
 * - Business Size: "30 or more leads or calls a month" (+10)
 * - Lead Timeline: This month, Next 3 months, Just exploring
 * - Budget Range: $1,300 or more, $300 to $1,299, Under $300
 * - Decision Maker: Owner or manager, Unknown, No
 * The visitor's own wording stays in the note, so nothing they picked is lost.
 */

const label = (id: string) => interviewQuestions.find((q) => q.id === id)!.label;

const businessTypes: Record<string, string> = {
  // Interview
  "Home services": "Home services",
  "Trades or building": "Trades or building",
  "Property: sales, rentals or management": "Property",
  "Gym, studio or fitness": "Fitness",
  "Auto services": "Auto",
  // Contact form
  "Trades or contracting": "Trades or building",
  "Rental or letting agency": "Property",
  "Real estate": "Property",
  "Gym or studio": "Fitness",
  "Law firm": "Legal",
};

const timelines: Record<string, string> = {
  "This month": "This month",
  "In the next 3 months": "Next 3 months",
  "Just exploring": "Just exploring",
};

const budgets: Record<string, string> = {
  "Under $300": "Under $300",
  "$300 to $1,299": "$300 to $1,299",
  "$1,300 to $2,500": "$1,300 or more",
  "Over $2,500": "$1,300 or more",
};

const decisionMakers: Record<string, string> = {
  // Interview
  "Owner or partner": "Owner or manager",
  Manager: "Owner or manager",
  "Staff member": "No",
  "Agency or freelancer": "No",
  "Student or just curious about AI": "No",
  // Contact form
  "Business owner": "Owner or manager",
  Employee: "No",
  "VA or freelancer": "No",
  Agency: "No",
};

export const VOLUME_30_PLUS = "30 or more leads or calls a month";
export const VOLUME_UNDER_30 = "Under 30 leads or calls a month";

export function scoringFields(lead: LeadOutput) {
  const answers = lead.answers ?? {};
  const pick = (...labels: string[]) => labels.map((l) => answers[l]).find(Boolean) ?? "";

  const volume = pick(label("volume"), forms.volume);
  const role = pick(label("role"), forms.role);
  const timeline = pick(label("timeline"));
  const businessType = lead.businessType ?? "";
  const budget = lead.budget ?? "";

  return {
    business_type: businessTypes[businessType] ?? businessType,
    business_size: volume ? (volume === "Under 30" ? VOLUME_UNDER_30 : VOLUME_30_PLUS) : (lead.selection?.size ?? ""),
    lead_timeline: timelines[timeline] ?? "",
    budget_range: budgets[budget] ?? budget,
    // Empty when the form has no role question, so a later newsletter signup never overwrites a known answer.
    // Scoring counts empty as Unknown (+7).
    decision_maker: decisionMakers[role] ?? "",
  };
}
