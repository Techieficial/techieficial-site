import { demoGate, interviewQuestions } from "@/content/interview";
import type { InterviewAnswers } from "./qualify";

/**
 * Decides who gets the live AI demo call (owner decision, Dec 9, 2026: every demo call costs money,
 * so only real prospects get it). Runs on the server from the screening answers; the browser never decides.
 */
export type GateReason = "fit" | "agency" | "curious" | "exploring";
export type GateResult = { pass: true } | { pass: false; reason: GateReason };

const answer = (answers: InterviewAnswers, id: string) => answers[interviewQuestions.find((q) => q.id === id)!.label] ?? "";
const points = (answers: InterviewAnswers, id: string) => interviewQuestions.find((q) => q.id === id)!.options.find((o) => o.label === answer(answers, id))?.points;

export function gateDemo(answers: InterviewAnswers): GateResult {
  const role = answer(answers, "role");
  if (role === "Agency or freelancer") return { pass: false, reason: "agency" };
  if (role === "Student or just curious about AI") return { pass: false, reason: "curious" };
  if (!demoGate.roles.includes(role)) return { pass: false, reason: "fit" };

  if ((points(answers, "business") ?? 0) < demoGate.minBusinessPoints) return { pass: false, reason: "fit" };

  if (demoGate.blockedVolume.includes(answer(answers, "volume"))) return { pass: false, reason: "fit" };

  const tPoints = points(answers, "timeline");
  if (tPoints === undefined) return { pass: false, reason: "fit" };
  if (tPoints === 0) return { pass: false, reason: "exploring" };

  return { pass: true };
}

/**
 * Hot or Warm from the step 1 answers (business + volume + timeline, max 6). Sent to the CRM as Lead Tier,
 * which Mira reads: Hot leads are offered a strategy call on the demo call (owner decision, Dec 14, 2026).
 */
export function screenTier(answers: InterviewAnswers): "Hot" | "Warm" {
  const total = (points(answers, "business") ?? 0) + (points(answers, "volume") ?? 0) + (points(answers, "timeline") ?? 0);
  return total >= demoGate.hotScreenPoints ? "Hot" : "Warm";
}
