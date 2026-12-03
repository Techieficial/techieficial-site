"use client";

import { useSearchParams } from "next/navigation";
import { InterviewFlow } from "@/components/InterviewFlow";

const keys = ["package", "service", "services", "size", "goal", "crm"] as const;

/** Carries choices made elsewhere on the site (an offer, the team builder) into the interview lead. */
export function InterviewWithSelection() {
  const params = useSearchParams();
  const selection: Record<string, string> = {};
  for (const k of keys) {
    const v = params.get(k)?.slice(0, 300);
    if (v) selection[k] = v;
  }
  return <InterviewFlow selection={Object.keys(selection).length ? selection : undefined} />;
}
