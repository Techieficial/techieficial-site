import { interviewQuestions, QUALIFIED_SCORE } from "@/content/interview";

/** Answers keyed by question label (the same keys the CRM note shows). Multi-select answers are joined with "; ". */
export type InterviewAnswers = Record<string, string>;

/**
 * Qualification score (0 to 10) from the interview answers, T2 v3.2 section 4.1:
 * business type + volume + pain (2 or more areas = 2, one = 1) + budget + timeline.
 * Qualified = score of 7 or more AND at least one pain point AND not "just exploring"
 * (owner decision, Dec 3: calls are for hot leads only).
 */
export function qualify(answers: InterviewAnswers) {
  let score = 0;
  let pain = 0;
  let exploring = false;
  for (const q of interviewQuestions) {
    const raw = answers[q.label] ?? "";
    if (q.multi) {
      const picked = raw.split("; ").filter((a) => q.options.some((o) => o.label === a));
      pain = picked.length;
      score += picked.length >= 2 ? 2 : picked.length;
    } else {
      const points = q.options.find((o) => o.label === raw)?.points ?? 0;
      score += points;
      if (q.id === "timeline" && points === 0) exploring = true;
    }
  }
  const fit = score >= QUALIFIED_SCORE && pain >= 1;
  // Hot but "just exploring": no calendar, but tagged as a hot lead for an intensive nurture (owner decision, Dec 3).
  return { score, pain, qualified: fit && !exploring, hotNurture: fit && exploring };
}
