"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowLeftIcon, CheckCircleIcon, PhoneCallIcon } from "@phosphor-icons/react";
import { interviewPage as t, interviewQuestions } from "@/content/interview";
import { formatPhone, siteConfig, telHref } from "@/site.config";
import { track } from "@/lib/analytics";
import { leadSchema } from "@/lib/lead";
import { qualify, type InterviewAnswers } from "@/lib/qualify";
import { CalendarEmbed } from "./CalendarEmbed";
import { LeadForm } from "./forms/LeadForm";
import { Turnstile } from "./forms/Turnstile";

type Contact = { name?: string; email: string; phone?: string };
type State = { step: 0 | 1 | 2 | 3; contact?: Contact; qualified?: boolean };

const STORE = "tf_interview";
const card = "rounded-[24px] border border-rule bg-surface p-6 md:p-9";

/** Strategy-call calendar link with the visitor's details, so the CRM booking form is filled in for them. */
function calendarUrl(c?: Contact) {
  const base = siteConfig.contact.calendarUrl;
  if (!base || !c) return base;
  const url = new URL(base);
  const [first = "", ...rest] = (c.name ?? "").trim().split(/\s+/);
  const set = (k: string, v?: string) => v && url.searchParams.set(k, v);
  set("full_name", c.name);
  set("first_name", first);
  set("last_name", rest.join(" "));
  set("email", c.email);
  set("phone", c.phone);
  return url.toString();
}

/**
 * Interview the AI team (/demo): details, talk to the AI, a few questions, then the calendar (qualified)
 * or a thank-you (nurtured). Steps change in place, so the browser Back button still leaves the page.
 */
/** Choices made elsewhere on the site (an offer, the team builder) that come in on the URL. */
const selectionKeys = ["package", "service", "services", "size", "goal", "crm"] as const;

export function InterviewFlow() {
  const [state, setState] = useState<State>({ step: 0 });
  const [selection, setSelection] = useState<Record<string, string>>();
  const [backHref, setBackHref] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Restore progress after a refresh, and offer a way back to the page the visitor came from.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORE);
      // Browser storage is only readable after hydration, so this sync is intentional.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setState(JSON.parse(saved) as State);
    } catch {}
    // Read on the client so the page itself stays static and the form renders with it (no layout jump).
    const params = new URLSearchParams(location.search);
    const picked: Record<string, string> = {};
    for (const k of selectionKeys) {
      const v = params.get(k)?.slice(0, 300);
      if (v) picked[k] = v;
    }
    if (Object.keys(picked).length) setSelection(picked);
    try {
      const ref = document.referrer ? new URL(document.referrer) : null;
      setBackHref(Boolean(ref && ref.origin === location.origin && ref.pathname !== location.pathname && history.length > 1));
    } catch {}
  }, []);

  const go = useCallback((next: State) => {
    setState(next);
    moved.current = true;
    try {
      sessionStorage.setItem(STORE, JSON.stringify(next));
    } catch {}
  }, []);

  // Move focus and scroll to the new step's heading (only after the visitor acts, not on page load).
  useEffect(() => {
    if (!moved.current) return;
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [state.step]);

  const phone = siteConfig.contact.demoPhone;

  return (
    <div className="mx-auto grid max-w-3xl gap-8">
      {backHref && (
        <button type="button" onClick={() => history.back()} className="inline-flex w-fit items-center gap-2 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeftIcon aria-hidden className="size-4" />
          {t.back}
        </button>
      )}

      <ol aria-label={t.stepsLabel} className="grid grid-cols-4 gap-2">
        {t.steps.map((label, i) => (
          <li key={label} aria-current={state.step === i ? "step" : undefined} className="grid gap-2">
            <span className={`h-1.5 rounded-full transition-colors duration-500 ${i <= state.step ? "bg-accent" : "bg-surface-2"}`} />
            <span className={`text-xs sm:text-sm ${i === state.step ? "font-medium text-ink" : "text-muted"}`}>{label}</span>
          </li>
        ))}
      </ol>

      {state.step === 0 && (
        <section className={card} aria-labelledby="step-title">
          <h2 id="step-title" ref={headingRef} tabIndex={-1} className="text-2xl font-bold outline-none md:text-3xl">
            {t.details.title}
          </h2>
          <p className="mb-7 mt-2 text-muted">{t.details.body}</p>
          <LeadForm
            source="interview"
            fields={["name", "email", "phone"]}
            submitLabel={t.details.submit}
            event="interview_started"
            selection={selection}
            onSent={(lead) => go({ step: 1, contact: { name: lead.name, email: lead.email, phone: lead.phone } })}
          />
        </section>
      )}

      {state.step === 1 && (
        <section className={card} aria-labelledby="step-title">
          {phone ? (
            <>
              <h2 id="step-title" ref={headingRef} tabIndex={-1} className="text-2xl font-bold outline-none md:text-3xl">
                {t.call.title}
              </h2>
              <p className="mt-2 text-muted">{t.call.body}</p>
              <a href={telHref(phone)} data-event="demo_call_started" className="mt-7 inline-flex items-center gap-3 font-display text-[clamp(1.75rem,1.3rem+2vw,2.5rem)] font-bold text-electric">
                <PhoneCallIcon aria-hidden weight="duotone" className="size-9 text-accent-text" />
                {formatPhone(phone)}
              </a>
              <h3 className="mt-8 font-semibold">{t.call.tipsTitle}</h3>
              <ul className="mt-3 grid gap-2 text-muted sm:grid-cols-2">
                {t.call.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
              <button type="button" onClick={() => go({ ...state, step: 2 })} className="mt-9 inline-flex h-14 items-center justify-center rounded-full bg-electric px-7 font-semibold text-on-accent active:scale-[0.98]">
                {t.call.done}
              </button>
            </>
          ) : (
            <>
              <h2 id="step-title" ref={headingRef} tabIndex={-1} className="text-2xl font-bold outline-none md:text-3xl">
                {t.call.soonTitle}
              </h2>
              <p className="mt-2 text-muted">{t.call.soonBody}</p>
              <button type="button" onClick={() => go({ ...state, step: 2 })} className="mt-8 inline-flex h-14 items-center justify-center rounded-full bg-electric px-7 font-semibold text-on-accent active:scale-[0.98]">
                {t.call.soonNext}
              </button>
            </>
          )}
        </section>
      )}

      {state.step === 2 && <Questions headingRef={headingRef} contact={state.contact} selection={selection} onDone={(qualified) => go({ ...state, step: 3, qualified })} />}

      {state.step === 3 &&
        (state.qualified ? (
          <section className="grid gap-6" aria-labelledby="step-title">
            <div className={card}>
              <h2 id="step-title" ref={headingRef} tabIndex={-1} className="text-2xl font-bold outline-none md:text-3xl">
                {t.hot.title}
              </h2>
              <p className="mt-2 text-muted">{t.hot.body}</p>
            </div>
            <CalendarEmbed url={calendarUrl(state.contact)} title={t.hot.calendarTitle} />
          </section>
        ) : (
          <section className={card} aria-labelledby="step-title">
            <CheckCircleIcon aria-hidden weight="duotone" className="size-10 text-brand-cyan" />
            <h2 id="step-title" ref={headingRef} tabIndex={-1} className="mt-4 text-2xl font-bold outline-none md:text-3xl">
              {t.warm.title}
            </h2>
            <p className="mt-2 max-w-[56ch] text-muted">{t.warm.body}</p>
            <h3 className="mt-8 font-semibold">{t.warm.linksTitle}</h3>
            <ul className="mt-3 flex flex-wrap gap-3">
              {t.warm.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex h-11 items-center rounded-full border border-rule px-5 font-medium hover:bg-surface-2">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
    </div>
  );
}

function Questions({
  headingRef,
  contact,
  selection,
  onDone,
}: {
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  contact?: Contact;
  selection?: Record<string, string>;
  onDone: (qualified: boolean) => void;
}) {
  const uid = useId();
  const [missing, setMissing] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [token, setToken] = useState("");
  const onToken = useCallback((v: string) => setToken(v), []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const answers: InterviewAnswers = {};
    const gaps: string[] = [];
    for (const q of interviewQuestions) {
      const picked = fd.getAll(q.id).map(String).filter(Boolean);
      if (!picked.length) gaps.push(q.id);
      else answers[q.label] = q.multi ? picked.filter((p) => p !== q.none).join("; ") || (q.none ?? "") : picked[0];
    }
    setMissing(gaps);
    if (gaps.length) {
      document.getElementById(`${uid}-${gaps[0]}`)?.focus();
      return;
    }
    const result = qualify(answers);
    const byId = (id: string) => answers[interviewQuestions.find((q) => q.id === id)!.label];
    const parsed = leadSchema.safeParse({
      source: "interview-result",
      name: contact?.name,
      email: contact?.email ?? "",
      phone: contact?.phone ?? "",
      businessType: byId("business"),
      goal: byId("pain"),
      budget: byId("budget"),
      answers,
      selection,
      page: window.location.pathname,
      turnstileToken: token || undefined,
    });
    // Details from step 1 went missing (e.g. storage cleared): go back to the start.
    if (!parsed.success) {
      try {
        sessionStorage.removeItem(STORE);
      } catch {}
      location.reload();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      if (!res.ok) throw new Error(String(res.status));
      track(result.qualified ? "interview_qualified" : "interview_nurture", { score: result.score });
      onDone(result.qualified);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className={card} aria-labelledby="step-title">
      <h2 id="step-title" ref={headingRef} tabIndex={-1} className="text-2xl font-bold outline-none md:text-3xl">
        {t.questions.title}
      </h2>
      <p className="mt-2 text-muted">{t.questions.body}</p>
      <form noValidate onSubmit={onSubmit} className="mt-8 grid gap-8">
        {interviewQuestions.map((q) => {
          const err = missing.includes(q.id);
          const options = q.none ? [...q.options.map((o) => o.label), q.none] : q.options.map((o) => o.label);
          return (
            <fieldset key={q.id} aria-describedby={err ? `${uid}-${q.id}-err` : undefined} className="grid gap-3">
              <legend className="mb-3 font-semibold">
                {q.label} {q.hint && <span className="font-normal text-muted">{q.hint}</span>}
              </legend>
              <div className="flex flex-wrap gap-2">
                {options.map((label, i) => (
                  <label
                    key={label}
                    className="cursor-pointer rounded-full border border-rule bg-bg px-4 py-2.5 text-[15px] transition-colors hover:bg-surface-2 has-[:checked]:border-accent has-[:checked]:bg-accent has-[:checked]:text-on-accent has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent-text"
                  >
                    <input id={i === 0 ? `${uid}-${q.id}` : undefined} type={q.multi ? "checkbox" : "radio"} name={q.id} value={label} className="sr-only" />
                    {label}
                  </label>
                ))}
              </div>
              {err && (
                <p id={`${uid}-${q.id}-err`} className="text-sm text-accent-3">
                  {t.questions.required}
                </p>
              )}
            </fieldset>
          );
        })}
        <Turnstile onToken={onToken} />
        <div aria-live="polite">
          {status === "error" && (
            <p role="alert" className="rounded-xl border border-accent-3/40 px-4 py-3 text-sm text-accent-3">
              {t.error}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-14 items-center justify-center rounded-full bg-electric px-7 font-semibold text-on-accent active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? t.sending : t.questions.submit}
        </button>
      </form>
    </section>
  );
}
