"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowLeftIcon, CheckCircleIcon, PhoneCallIcon } from "@phosphor-icons/react";
import { afterQuestions, interviewPage as t, screenQuestions, type Question } from "@/content/interview";
import { formatPhone, siteConfig, telHref } from "@/site.config";
import { track } from "@/lib/analytics";
import { leadSchema } from "@/lib/lead";
import { forms } from "@/content/pages";
import { qualify, type InterviewAnswers } from "@/lib/qualify";
import { CalendarEmbed } from "./CalendarEmbed";
import { Turnstile } from "./forms/Turnstile";

type Contact = { name?: string; email: string; phone?: string; company?: string };
type DeclineReason = keyof typeof t.declined.reasons;
/** `line`: the live demo number, sent by the server only to approved visitors. `declined`: why there is no live demo. */
/** `session`: the live demo call Mira is making (Dec 14, 2026). `booked`: Mira booked the strategy call on the demo call. */
type State = {
  step: 0 | 1 | 2 | 3;
  contact?: Contact;
  screen?: InterviewAnswers;
  line?: string;
  session?: string;
  afterHours?: boolean;
  soon?: boolean;
  declined?: DeclineReason;
  qualified?: boolean;
  booked?: boolean;
};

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

  const phone = state.line;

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
          <ScreenForm
            selection={selection}
            onDone={(r) =>
              r.declined
                ? go({ step: 3, contact: r.contact, screen: r.screen, declined: r.declined, qualified: false })
                : go({ step: 1, contact: r.contact, screen: r.screen, line: r.line, afterHours: r.afterHours, session: r.session, soon: !r.line && !r.session })
            }
          />
        </section>
      )}

      {state.step === 1 && state.session && (
        <CallingStep
          headingRef={headingRef}
          session={state.session}
          phone={state.contact?.phone}
          onEnded={(booked) => go({ ...state, step: booked ? 3 : 2, booked, qualified: booked ? true : state.qualified })}
        />
      )}

      {state.step === 1 && !state.session && (
        <section className={card} aria-labelledby="step-title">
          {phone ? (
            <>
              <h2 id="step-title" ref={headingRef} tabIndex={-1} className="text-2xl font-bold outline-none md:text-3xl">
                {state.afterHours ? t.call.afterHoursTitle : t.call.title}
              </h2>
              <p className="mt-2 text-muted">{state.afterHours ? t.call.afterHoursBody : t.call.body}</p>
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

      {state.step === 2 && (
        <Questions headingRef={headingRef} contact={state.contact} screen={state.screen} selection={selection} onDone={(qualified) => go({ ...state, step: 3, qualified })} />
      )}

      {state.step === 3 && state.booked && (
        <section className={card} aria-labelledby="step-title">
          <CheckCircleIcon aria-hidden weight="duotone" className="size-10 text-brand-cyan" />
          <h2 id="step-title" ref={headingRef} tabIndex={-1} className="mt-4 text-2xl font-bold outline-none md:text-3xl">
            {t.booked.title}
          </h2>
          <p className="mt-2 max-w-[56ch] text-muted">{t.booked.body}</p>
          <h3 className="mt-8 font-semibold">{t.booked.linksTitle}</h3>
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
      )}

      {state.step === 3 &&
        !state.booked &&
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
              {state.declined ? t.declined.title : t.warm.title}
            </h2>
            <p className="mt-2 max-w-[56ch] text-muted">{state.declined ? t.declined.reasons[state.declined].body : t.warm.body}</p>
            {state.declined && (
              <Link href={t.declined.reasons[state.declined].link.href} className="mt-6 inline-flex h-12 items-center rounded-full bg-electric px-6 font-semibold text-on-accent">
                {t.declined.reasons[state.declined].link.label}
              </Link>
            )}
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
  screen,
  selection,
  onDone,
}: {
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  contact?: Contact;
  screen?: InterviewAnswers;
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
    const answers: InterviewAnswers = { ...screen };
    const gaps: string[] = [];
    for (const q of afterQuestions) {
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
    const byId = (id: string) => answers[[...screenQuestions, ...afterQuestions].find((q) => q.id === id)!.label];
    const parsed = leadSchema.safeParse({
      source: "interview-result",
      name: contact?.name,
      email: contact?.email ?? "",
      company: contact?.company,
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
        {afterQuestions.map((q) => (
          <ChoiceQuestion key={q.id} q={q} uid={uid} error={missing.includes(q.id)} message={t.questions.required} />
        ))}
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

/** One question as a row of choice chips (radio, or checkboxes when `multi`). */
function ChoiceQuestion({ q, uid, error, message }: { q: Question; uid: string; error: boolean; message: string }) {
  const options = q.none ? [...q.options.map((o) => o.label), q.none] : q.options.map((o) => o.label);
  return (
    <fieldset aria-describedby={error ? `${uid}-${q.id}-err` : undefined} className="grid gap-3">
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
      {error && (
        <p id={`${uid}-${q.id}-err`} className="text-sm text-accent-3">
          {message}
        </p>
      )}
    </fieldset>
  );
}

const inputClass =
  "w-full rounded-xl border border-rule bg-bg px-4 py-3 text-[15px] text-ink placeholder:text-muted transition-colors focus:border-accent-hover focus:outline-none aria-[invalid=true]:border-accent-3";

/**
 * Step 1: contact details plus the screening questions. The server decides whether the visitor gets the
 * live AI line (lib/demoGate.ts, lib/demoLimits.ts) and sends the number back only when they do.
 */
function ScreenForm({
  selection,
  onDone,
}: {
  selection?: Record<string, string>;
  onDone: (r: { contact: Contact; screen: InterviewAnswers; line?: string; afterHours?: boolean; session?: string; declined?: DeclineReason }) => void;
}) {
  const uid = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "limited">("idle");
  const [token, setToken] = useState("");
  const onToken = useCallback((v: string) => setToken(v), []);
  const id = (k: string) => `${uid}-${k}`;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => {
      const v = fd.get(k);
      return typeof v === "string" && v.trim() ? v.trim() : undefined;
    };
    const screen: InterviewAnswers = {};
    const next: Record<string, string> = {};
    for (const q of screenQuestions) {
      const v = get(q.id);
      if (v) screen[q.label] = v;
      else next[q.id] = t.details.required;
    }
    const site = get("siteUrl");
    const answers: InterviewAnswers = { ...screen, ...(site ? { [t.details.siteUrl]: site } : {}) };
    const payload = {
      source: "interview" as const,
      name: get("name"),
      email: get("email") ?? "",
      phone: get("phone") ?? "",
      company: get("company"),
      businessType: screen[screenQuestions.find((q) => q.id === "business")!.label],
      callConsent: fd.get("callConsent") === "on",
      localHour: new Date().getHours(),
      answers,
      selection,
      page: window.location.pathname,
      website: (fd.get("website") as string) || undefined,
      turnstileToken: token || undefined,
    };
    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        next[key] = issue.message === "email" ? forms.errorEmail : issue.message === "phone" ? forms.errorPhone : key === "callConsent" ? t.details.callConsentError : forms.errorRequired;
      }
    }
    if (!payload.company) next.company = forms.errorRequired;
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first || !parsed.success) {
      document.getElementById(id(first ?? "name"))?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      if (res.status === 429) {
        setStatus("limited");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      const body = (await res.json().catch(() => ({}))) as { demo?: { phone?: string; afterHours?: boolean; reason?: string; call?: { session?: string } } };
      const contact = { name: parsed.data.name, email: parsed.data.email, phone: parsed.data.phone, company: parsed.data.company };
      const reason = body.demo?.reason;
      const session = body.demo?.call?.session;
      track("interview_started", { demo: session ? "call" : body.demo?.phone ? "live" : reason ?? "unknown" });
      if (session) onDone({ contact, screen, session });
      else if (body.demo?.phone) onDone({ contact, screen, line: body.demo.phone, afterHours: body.demo.afterHours });
      else if (reason && reason !== "soon" && reason in t.declined.reasons) onDone({ contact, screen, declined: reason as DeclineReason });
      else onDone({ contact, screen });
    } catch {
      setStatus("error");
    }
  }

  const aria = (k: string) => ({ id: id(k), name: k, "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `${id(k)}-err` : undefined });
  const field = (k: string, label: string, input: React.ReactNode, optional = false) => (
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

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", forms.name, <input {...aria("name")} autoComplete="name" className={inputClass} />)}
        {field("email", forms.email, <input {...aria("email")} type="email" autoComplete="email" className={inputClass} />)}
        {field("phone", forms.phone, <input {...aria("phone")} type="tel" autoComplete="tel" placeholder="+1 415 000 0000" className={inputClass} />)}
        {field("company", t.details.company, <input {...aria("company")} autoComplete="organization" className={inputClass} />)}
      </div>
      {field("siteUrl", t.details.siteUrl, <input {...aria("siteUrl")} type="url" inputMode="url" autoComplete="url" placeholder="https://" className={inputClass} />, true)}
      {screenQuestions.map((q) => (
        <ChoiceQuestion key={q.id} q={q} uid={uid} error={Boolean(errors[q.id])} message={t.details.required} />
      ))}
      <div className="grid gap-2">
        <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed">
          <input
            id={id("callConsent")}
            name="callConsent"
            type="checkbox"
            aria-invalid={Boolean(errors.callConsent)}
            aria-describedby={errors.callConsent ? `${id("callConsent")}-err` : undefined}
            className="mt-1 size-5 shrink-0 accent-accent"
          />
          <span>{t.details.callConsent}</span>
        </label>
        {errors.callConsent && (
          <p id={`${id("callConsent")}-err`} className="text-sm text-accent-3">
            {errors.callConsent}
          </p>
        )}
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <Turnstile onToken={onToken} />
      <div aria-live="polite">
        {(status === "error" || status === "limited") && (
          <p role="alert" className="rounded-xl border border-accent-3/40 px-4 py-3 text-sm text-accent-3">
            {status === "limited" ? t.errorLimited : t.error}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-14 items-center justify-center rounded-full bg-electric px-7 font-semibold text-on-accent active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? t.sending : t.details.submit}
      </button>
    </form>
  );
}

/** How often the page asks whether the call is over, when the retry button appears, and when the page moves on by itself. */
const POLL_MS = 4000;
const RETRY_AFTER_MS = 120_000;
const DONE_LINK_AFTER_MS = 60_000;
const GIVE_UP_MS = 7 * 60_000;

/**
 * Step 2 when Mira calls the visitor (owner decision, Dec 14, 2026). Polls /api/demo-status until the CRM
 * reports the call ended (or a booking), then moves on: booked = confirmation, otherwise the last questions.
 * Safety nets: one "Call me again" after 2 minutes, an "I've finished my call" link, and a move-on after 7 minutes.
 */
function CallingStep({
  headingRef,
  session,
  phone,
  onEnded,
}: {
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  session: string;
  phone?: string;
  onEnded: (booked: boolean) => void;
}) {
  const [elapsed, setElapsed] = useState(0);
  const [ended, setEnded] = useState(false);
  const [retry, setRetry] = useState<"idle" | "sending" | "sent" | "used">("idle");
  const done = useRef(false);
  const startKey = `tf_call_start_${session}`;

  const finish = useCallback(
    (booked: boolean) => {
      if (done.current) return;
      done.current = true;
      setEnded(true);
      track(booked ? "demo_call_booked" : "demo_call_ended");
      // A short pause so the visitor sees the status change before the page moves.
      setTimeout(() => onEnded(booked), 1200);
    },
    [onEnded],
  );

  useEffect(() => {
    let start = Date.now();
    try {
      const saved = Number(sessionStorage.getItem(startKey));
      if (saved) start = saved;
      else sessionStorage.setItem(startKey, String(start));
    } catch {}
    let stop = false;
    const tick = async () => {
      if (stop || done.current) return;
      const ms = Date.now() - start;
      setElapsed(ms);
      if (ms > GIVE_UP_MS) return finish(false);
      try {
        const res = await fetch(`/api/demo-status?s=${session}`, { cache: "no-store" });
        if (res.ok) {
          const body = (await res.json()) as { status?: string; retries?: number };
          if (body.retries && body.retries >= 1) setRetry((r) => (r === "idle" ? "sent" : r));
          if (body.status === "booked") return finish(true);
          if (body.status === "ended") return finish(false);
        }
      } catch {}
    };
    void tick();
    const timer = setInterval(tick, POLL_MS);
    return () => {
      stop = true;
      clearInterval(timer);
    };
  }, [session, startKey, finish]);

  async function callAgain() {
    setRetry("sending");
    try {
      const res = await fetch("/api/demo-retry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ s: session }) });
      setRetry(res.ok ? "sent" : "used");
      if (res.ok) track("demo_call_retry");
    } catch {
      setRetry("used");
    }
  }

  return (
    <section className={card} aria-labelledby="step-title">
      <h2 id="step-title" ref={headingRef} tabIndex={-1} className="text-2xl font-bold outline-none md:text-3xl">
        {t.calling.title}
      </h2>
      <p className="mt-2 text-muted">{t.calling.body}</p>

      <p aria-live="polite" className="mt-7 inline-flex items-center gap-3 rounded-full border border-rule bg-bg px-5 py-3 font-medium">
        <span className="relative flex size-3" aria-hidden>
          {!ended && <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />}
          <span className={`relative inline-flex size-3 rounded-full ${ended ? "bg-brand-cyan" : "bg-accent"}`} />
        </span>
        <PhoneCallIcon aria-hidden weight="duotone" className="size-5 text-accent-text" />
        {ended ? t.calling.status.ended : t.calling.status.calling}
        {phone && !ended && <span className="text-muted">{formatPhone(phone)}</span>}
      </p>

      <h3 className="mt-8 font-semibold">{t.calling.tipsTitle}</h3>
      <ul className="mt-3 grid gap-2 text-muted sm:grid-cols-2">
        {t.calling.tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>

      {!ended && elapsed > RETRY_AFTER_MS && (
        <div className="mt-8 rounded-2xl border border-rule bg-bg p-5">
          <h3 className="font-semibold">{t.calling.retryTitle}</h3>
          {retry === "idle" || retry === "sending" ? (
            <>
              <p className="mt-1 text-sm text-muted">{t.calling.retryBody}</p>
              <button
                type="button"
                onClick={callAgain}
                disabled={retry === "sending"}
                className="mt-4 inline-flex h-12 items-center justify-center rounded-full bg-electric px-6 font-semibold text-on-accent active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
              >
                {retry === "sending" ? t.calling.retrying : t.calling.retry}
              </button>
            </>
          ) : (
            <p aria-live="polite" className="mt-1 text-sm text-muted">
              {retry === "sent" ? t.calling.retried : t.calling.retryUsed}
            </p>
          )}
        </div>
      )}

      {!ended && elapsed > DONE_LINK_AFTER_MS && (
        <p className="mt-8 text-sm text-muted">
          {t.calling.doneHint}{" "}
          <button type="button" onClick={() => finish(false)} className="font-medium text-accent-text underline underline-offset-4">
            {t.calling.done}
          </button>
        </p>
      )}
    </section>
  );
}
