import { demoGate, interviewQuestions } from "@/content/interview";
import type { InterviewAnswers } from "./qualify";

/**
 * Decides who gets the live AI demo line (owner decision, Dec 9, 2026: every demo call costs money,
 * so only real prospects get it). Runs on the server from the screening answers; the browser never decides.
 */
export type GateReason = "fit" | "agency" | "curious" | "exploring";
export type GateResult = { pass: true } | { pass: false; reason: GateReason };

const answer = (answers: InterviewAnswers, id: string) => answers[interviewQuestions.find((q) => q.id === id)!.label] ?? "";

export function gateDemo(answers: InterviewAnswers): GateResult {
  const role = answer(answers, "role");
  if (role === "Agency or freelancer") return { pass: false, reason: "agency" };
  if (role === "Student or just curious about AI") return { pass: false, reason: "curious" };
  if (!demoGate.roles.includes(role)) return { pass: false, reason: "fit" };

  const business = interviewQuestions.find((q) => q.id === "business")!;
  const points = business.options.find((o) => o.label === answer(answers, "business"))?.points ?? 0;
  if (points < demoGate.minBusinessPoints) return { pass: false, reason: "fit" };

  if (demoGate.blockedVolume.includes(answer(answers, "volume"))) return { pass: false, reason: "fit" };

  const timeline = interviewQuestions.find((q) => q.id === "timeline")!;
  const tPoints = timeline.options.find((o) => o.label === answer(answers, "timeline"))?.points;
  if (tPoints === undefined) return { pass: false, reason: "fit" };
  if (tPoints === 0) return { pass: false, reason: "exploring" };

  return { pass: true };
}
