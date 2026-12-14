"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useId, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircleIcon } from "@phosphor-icons/react";
import { forms } from "@/content/pages";
import { track, type ConversionEvent } from "@/lib/analytics";
import { leadSchema, type LeadSource } from "@/lib/lead";
import { Turnstile } from "./Turnstile";

export type FieldKey = "name" | "email" | "phone" | "company" | "siteUrl" | "city" | "businessType" | "staff" | "volume" | "problem" | "role" | "goal" | "budget" | "timeline" | "message";

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "w-full rounded-xl border border-rule bg-bg px-4 py-3 text-[15px] text-ink placeholder:text-muted transition-colors focus:border-accent-hover focus:outline-none aria-[invalid=true]:border-accent-3";

export function LeadForm({
  source,
  fields,
  submitLabel,
  event = "form_submit",
  redirectTo,
  successMessage = forms.success,
  selection,
  extraAnswers,
  compact = false,
  onSent,
  messageLabel = forms.message,
  required = [],
}: {
  source: LeadSource;
  fields: FieldKey[];
  submitLabel: string;
  event?: ConversionEvent;
  redirectTo?: string;
  successMessage?: string;
  selection?: Record<string, string>;
  /** Extra answers sent with the lead (e.g. calculator results). */
  extraAnswers?: Record<string, string>;
  compact?: boolean;
  /** Called after a successful send, with what was sent (used by the interview flow to move on). */
  messageLabel?: string;
  onSent?: (lead: { name?: string; email: string; phone?: string; businessType?: string }) => void;
  /** Choice fields this form makes required (the scoring questions on /contact and /audit). */
  required?: FieldKey[];
}) {
  const router = useRouter();
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [token, setToken] = useState("");
  const onToken = useCallback((t: string) => setToken(t), []);
  const has = (k: FieldKey) => fields.includes(k);
  const optionalChoice = (k: FieldKey) => !required.includes(k);
  const id = (k: string) => `${uid}-${k}`;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => {
      const v = fd.get(k);
      return typeof v === "string" && v.trim() ? v.trim() : undefined;
    };
    const answers: Record<string, string> = { ...extraAnswers };
    for (const [k, label] of [
      ["siteUrl", forms.siteUrl],
      ["city", forms.city],
      ["role", forms.role],
      ["staff", forms.staff],
      ["volume", forms.volume],
      ["timeline", forms.timeline],
    ] as const) {
      const v = get(k);
      if (v) answers[label] = v;
    }
    const payload = {
      source,
      name: get("name"),
      email: get("email") ?? "",
      phone: get("phone") ?? "",
      company: get("company"),
      businessType: get("businessType"),
      goal: get("goal") ?? get("problem"),
      budget: get("budget"),
      message: get("message"),
      smsConsent: fd.get("smsConsent") === "on",
      answers: Object.keys(answers).length ? answers : undefined,
      selection,
      page: window.location.pathname,
      website: (fd.get("website") as string) || undefined,
      turnstileToken: token || undefined,
    };

    const parsed = leadSchema.safeParse(payload);
    const missing = required.filter((k) => has(k) && !get(k));
    if (!parsed.success || missing.length) {
      const next: Record<string, string> = {};
      for (const issue of parsed.success ? [] : parsed.error.issues) {
        const key = String(issue.path[0]);
        next[key] =
          issue.message === "email" ? forms.errorEmail : issue.message === "phone" ? forms.errorPhone : forms.errorRequired;
      }
      for (const k of missing) next[k] ??= forms.errorRequired;
      setErrors(next);
      const first = Object.keys(next)[0];
      document.getElementById(id(first))?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch(source === "demo-callme" ? "/api/callme" : "/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error(String(res.status));
      track(event, { source });
      if (onSent) {
        onSent(parsed.data);
        return;
      }
      if (redirectTo) {
        router.push(redirectTo);
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex items-start gap-3 rounded-2xl border border-rule bg-surface p-5">
        <CheckCircleIcon aria-hidden weight="duotone" className="size-7 shrink-0 text-accent-2" />
        <p className="pt-0.5">{successMessage}</p>
      </div>
    );
  }

  const field = (k: string, label: string, input: ReactNode, optional = false) => (
    <div className="grid gap-2">
      <label htmlFor={id(k)} className="text-sm font-medium">
        {label} {optional && <span className="font-normal text-muted">({forms.optional})</span>}
      </label>
      {input}
      {errors[k] && (
        <p id={`${id(k)}-err`} className="text-sm text-accent-3">
          {errors[k]}
        </p>
      )}
    </div>
  );
  const aria = (k: string) => ({
    id: id(k),
    name: k,
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `${id(k)}-err` : undefined,
  });

  if (compact) {
    return (
      <form noValidate onSubmit={onSubmit} className="w-full max-w-md">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label htmlFor={id("email")} className="sr-only">
            {forms.email}
          </label>
          <input {...aria("email")} type="email" autoComplete="email" placeholder={forms.email} className={inputClass} />
          <button type="submit" disabled={status === "sending"} className="h-12 shrink-0 rounded-full bg-electric px-6 font-semibold text-on-accent disabled:opacity-70">
            {status === "sending" ? forms.sending : submitLabel}
          </button>
        </div>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <div aria-live="polite" className="mt-2 text-sm">
          {errors.email && <p className="text-accent-3">{errors.email}</p>}
          {status === "error" && <p className="text-accent-3">{forms.errorGeneric}</p>}
        </div>
        <Turnstile onToken={onToken} />
      </form>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {has("name") && field("name", forms.name, <input {...aria("name")} autoComplete="name" className={inputClass} />)}
        {has("email") && field("email", forms.email, <input {...aria("email")} type="email" autoComplete="email" className={inputClass} />)}
      </div>
      {has("phone") &&
        field(
          "phone",
          forms.phone,
          <input {...aria("phone")} type="tel" autoComplete="tel" placeholder="+1 415 000 0000" className={inputClass} />,
          source !== "interview" && source !== "demo-callme" && source !== "audit",
        )}
      {(has("company") || has("siteUrl")) && (
        <div className="grid gap-5 sm:grid-cols-2">
          {has("company") && field("company", forms.company, <input {...aria("company")} autoComplete="organization" className={inputClass} />, source !== "audit" && source !== "test-build" && source !== "founding")}
          {has("siteUrl") && field("siteUrl", forms.siteUrl, <input {...aria("siteUrl")} type="url" inputMode="url" autoComplete="url" placeholder="https://" className={inputClass} />, true)}
        </div>
      )}
      {has("city") && field("city", forms.city, <input {...aria("city")} autoComplete="address-level2" className={inputClass} />, true)}
      {has("problem") && field("problem", forms.problem, <input {...aria("problem")} className={inputClass} />, true)}
      {has("role") &&
        field(
          "role",
          forms.role,
          <select {...aria("role")} className={inputClass} defaultValue="">
            <option value="" disabled>
              {forms.chooseOne}
            </option>
            {forms.roles.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>,
          optionalChoice("role"),
        )}
      <div className="grid gap-5 sm:grid-cols-2">
        {has("businessType") &&
          field(
            "businessType",
            forms.businessType,
            <select {...aria("businessType")} className={inputClass} defaultValue="">
              <option value="" disabled>
                {forms.chooseOne}
              </option>
              {forms.businessTypes.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>,
            optionalChoice("businessType"),
          )}
        {has("timeline") &&
          field(
            "timeline",
            forms.timeline,
            <select {...aria("timeline")} className={inputClass} defaultValue="">
              <option value="" disabled>
                {forms.chooseOne}
              </option>
              {forms.timelines.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>,
            optionalChoice("timeline"),
          )}
        {has("goal") &&
          field(
            "goal",
            forms.goal,
            <select {...aria("goal")} className={inputClass} defaultValue={selection?.goal ?? ""}>
              <option value="" disabled>
                {forms.chooseOne}
              </option>
              {forms.goals.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>,
            true,
          )}
      </div>
      {(has("staff") || has("volume")) && (
        <div className="grid gap-5 sm:grid-cols-2">
          {has("staff") &&
            field(
              "staff",
              forms.staff,
              <select {...aria("staff")} className={inputClass} defaultValue="">
                <option value="" disabled>
                  {forms.chooseOne}
                </option>
                {forms.staffOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>,
              true,
            )}
          {has("volume") &&
            field(
              "volume",
              forms.volume,
              <select {...aria("volume")} className={inputClass} defaultValue="">
                <option value="" disabled>
                  {forms.chooseOne}
                </option>
                {forms.volumeOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>,
              true,
            )}
        </div>
      )}
      {has("budget") &&
        field(
          "budget",
          forms.budget,
          <select {...aria("budget")} className={inputClass} defaultValue="">
            <option value="" disabled>
              {forms.chooseOne}
            </option>
            {forms.budgets.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>,
          true,
        )}
      {has("message") &&
        field("message", messageLabel, <textarea {...aria("message")} rows={4} className={`${inputClass} resize-y`} />, true)}
      {has("phone") && (
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
          <input type="checkbox" name="smsConsent" className="mt-1 size-4 shrink-0 accent-[var(--accent)]" />
          <span>
            {forms.smsConsent}{" "}
            <Link href="/sms-terms" className="text-accent-text underline underline-offset-2">
              {forms.smsLink}
            </Link>
            .
          </span>
        </label>
      )}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <Turnstile onToken={onToken} />
      <div aria-live="polite">
        {status === "error" && (
          <p role="alert" className="rounded-xl border border-accent-3/40 px-4 py-3 text-sm text-accent-3">
            {forms.errorGeneric}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-14 items-center justify-center rounded-full bg-electric px-7 font-semibold text-on-accent transition-transform active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? forms.sending : submitLabel}
      </button>
    </form>
  );
}
