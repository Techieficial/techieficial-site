"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarCheckIcon, CheckIcon, StarIcon } from "@phosphor-icons/react";
import { ContentIcon } from "./icons";
import { onServiceColor } from "@/site.config";
import type { HeroDemoScene, heroDemo } from "@/content/hero-demo";

/** An AI team member as the demo needs it: name, icon and its shade of the accent. */
export type HeroDemoAgent = { name: string; icon: string; color: string };

type Copy = Omit<typeof heroDemo, "scenes">;

/** Phases of one scene and how long each lasts (ms): waiting, first message, second message, result card, result landed. */
const PHASES = [800, 1100, 1500, 1200, 1700];
const LANDED = PHASES.length - 1;

/**
 * Homepage hero visual: a phone where one AI team member handles a lead, next to the week's
 * calendar the booking drops into. Four short scenes, one per team member and business type.
 * It is drawn live (no video file), so it stays sharp on every screen. With reduced motion,
 * or before the script loads, it shows a still picture of the finished week.
 */
export function HeroDemo({
  scenes,
  agents,
  copy,
  onCycle,
}: {
  scenes: HeroDemoScene[];
  agents: Record<string, HeroDemoAgent>;
  copy: Copy;
  /** Called each time the last scene finishes (and at once when motion is reduced). */
  onCycle?: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const last = scenes.length - 1;
  // Starts on the finished picture so the page is complete without scripts.
  const [state, setState] = useState({ scene: last, phase: LANDED, moving: false });
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onCycle?.();
      return;
    }
    const wait = state.moving ? PHASES[state.phase] : 1200;
    const timer = setTimeout(() => {
      if (state.moving && state.scene === scenes.length - 1 && state.phase === LANDED) onCycle?.();
      setState((s) => {
        if (!s.moving) return { scene: 0, phase: 0, moving: true };
        if (s.phase < LANDED) return { ...s, phase: s.phase + 1 };
        return { scene: (s.scene + 1) % scenes.length, phase: 0, moving: true };
      });
    }, wait);
    return () => clearTimeout(timer);
  }, [inView, state, scenes.length, onCycle]);

  const { scene: at, phase } = state;
  const scene = scenes[at];
  const agent = agents[scene.agent];
  const hasLanded = (i: number) => i < at || (i === at && phase >= LANDED);
  const landed = scenes.filter((_, i) => hasLanded(i));
  const bookings = copy.booked.length + landed.filter((s) => s.slot).length;
  const reviews = landed.filter((s) => !s.slot).length;
  const talking = phase === 1 || phase === 2;
  const status = phase === 0 ? scene.waiting : phase < 3 ? scene.acting : copy.done;
  const fade = "transition duration-500 ease-out motion-reduce:transition-none";

  const avatar = (size: string, icon: string) => (
    <span className={`relative flex shrink-0 items-center justify-center rounded-full ${size}`} style={{ background: agent.color, color: onServiceColor(agent.color) }}>
      {phase === 0 && state.moving && <span className="absolute inset-0 animate-ping rounded-full border-2 border-accent motion-reduce:hidden" />}
      <ContentIcon name={agent.icon} className={icon} />
    </span>
  );

  const statusLine = (
    <span className={`inline-flex items-center gap-1 font-medium ${phase === 0 ? "text-muted" : "text-accent-text"}`}>
      {status}
      {phase >= 3 && <CheckIcon weight="bold" className="size-3.5" />}
    </span>
  );

  return (
    <div ref={root} role="img" aria-label={copy.alt} className="mx-auto w-full max-w-[1120px]">
      <div aria-hidden className="grid items-center gap-4 md:grid-cols-[250px_minmax(0,1fr)] md:gap-10">
        {/* Phone: a full handset on wide screens, a compact card on phones. */}
        <div className="flex items-center gap-3 rounded-2xl border border-rule bg-surface p-3.5 md:hidden">
          {avatar("size-12", "size-6")}
          <div className="min-w-0 flex-1 text-left">
            <p className="truncate font-display text-base font-bold">{agent.name}</p>
            <p className="truncate text-sm">{statusLine}</p>
          </div>
          <span className="shrink-0 rounded-full border border-rule bg-surface-2 px-3 py-1 text-xs font-medium">{scene.niche}</span>
        </div>
        <div className="hidden rounded-[44px] border border-rule bg-surface-2 p-2.5 shadow-[0_40px_80px_-40px_var(--accent)] md:block">
          <div className="relative flex h-[480px] flex-col items-center overflow-hidden rounded-[36px] bg-[radial-gradient(120%_70%_at_50%_0%,color-mix(in_oklab,var(--accent)_38%,var(--surface)),var(--surface)_72%)] px-4 pb-6 pt-12 text-center">
            <span className="absolute left-1/2 top-3 h-5 w-20 -translate-x-1/2 rounded-full bg-bg" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">{scene.header}</p>
            <div className="mt-6">{avatar("size-20", "size-9")}</div>
            <p className="mt-5 font-display text-xl font-bold leading-tight">{agent.name}</p>
            <p className="mt-1 text-sm">{statusLine}</p>
            <div className="mt-6 flex h-12 items-center justify-center gap-[3px]">
              {Array.from({ length: scene.call ? 18 : 3 }, (_, i) => (
                <span
                  key={i}
                  className={`rounded-full bg-accent-text ${fade} ${scene.call ? "w-1" : "size-2"} ${talking ? "animate-pulse opacity-100 motion-reduce:animate-none" : "opacity-30"}`}
                  style={{ height: scene.call ? (talking ? 10 + ((i * 37) % 34) : 6) : undefined, animationDelay: `${(i % 6) * 120}ms` }}
                />
              ))}
            </div>
            <span className="mt-5 rounded-full border border-rule bg-bg/60 px-3.5 py-1.5 text-sm font-medium">{scene.niche}</span>
            <p className="mt-auto text-xs text-muted">{scene.footer}</p>
          </div>
        </div>

        {/* The week, with the conversation and the result card on top of it. */}
        <div className="relative">
          <div className={`rounded-3xl border border-rule bg-surface p-3 sm:p-4 ${fade} ${talking || phase === 0 ? (state.moving ? "opacity-35 blur-[2px]" : "") : ""}`}>
            <dl className="grid grid-cols-3 gap-2 text-left sm:gap-3">
              {[
                { value: `${bookings} ${copy.tiles.answeredJoin} ${bookings}`, label: copy.tiles.answered, hot: phase >= LANDED && !!scene.slot },
                { value: "0", label: copy.tiles.missed, hot: false },
                { value: String(reviews), label: copy.tiles.reviews, hot: phase >= LANDED && !scene.slot },
              ].map((t) => (
                <div key={t.label} className={`rounded-2xl border bg-surface-2 px-3 py-2.5 sm:px-4 sm:py-3 ${fade} ${t.hot && state.moving ? "border-accent" : "border-rule"}`}>
                  <dd className="font-display text-lg font-bold leading-none tabular-nums sm:text-2xl">{t.value}</dd>
                  <dt className="mt-1.5 text-[11px] leading-tight text-muted sm:text-sm">{t.label}</dt>
                </div>
              ))}
            </dl>

            {/* Wide screens: the week calendar. */}
            <div className="mt-4 hidden grid-cols-5 gap-2 md:grid">
              {copy.days.map((d) => (
                <p key={d} className="text-left text-xs font-medium text-muted">
                  {d}
                </p>
              ))}
              {Array.from({ length: 4 }, (_, row) =>
                copy.days.map((d, day) => {
                  const old = copy.booked.find((b) => b.day === day && b.row === row);
                  const i = scenes.findIndex((s) => s.slot?.day === day && s.slot.row === row);
                  const job = old ?? (i >= 0 ? { ...scenes[i].slot!, agent: scenes[i].agent } : null);
                  const shown = !!old || (i >= 0 && hasLanded(i));
                  const fresh = i === at && state.moving;
                  const color = job ? agents[job.agent].color : undefined;
                  return (
                    <div key={`${d}${row}`} className="relative h-[58px] rounded-xl border border-dashed border-rule">
                      {job && (
                        <div
                          className={`absolute -inset-px rounded-xl px-2.5 py-2 text-left ${fade} ${shown ? "scale-100 opacity-100" : "scale-75 opacity-0"} ${fresh && shown ? "ring-2 ring-accent ring-offset-2 ring-offset-surface" : ""}`}
                          style={{ background: color, color: color && onServiceColor(color) }}
                        >
                          <p className="flex items-center gap-1 text-[11px] font-medium opacity-85">
                            <ContentIcon name={agents[job.agent].icon} className="size-3" />
                            {job.time}
                          </p>
                          <p className="mt-0.5 truncate text-[13px] font-bold">{job.title}</p>
                        </div>
                      )}
                    </div>
                  );
                }),
              )}
            </div>

            {/* Phones: a short list of what was handled. */}
            <div className="mt-3 md:hidden">
              <p className="text-left text-xs font-medium text-muted">{copy.listTitle}</p>
              <ul className="mt-2 grid gap-2">
                {scenes.map((s, i) => {
                  const a = agents[s.agent];
                  return (
                    <li key={s.agent} className={`flex items-center gap-2.5 rounded-xl border border-rule bg-surface-2 px-3 py-2 text-left ${fade} ${hasLanded(i) ? "opacity-100" : "opacity-25"}`}>
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg" style={{ background: a.color, color: onServiceColor(a.color) }}>
                        <ContentIcon name={a.icon} className="size-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold">{s.result.title}</span>
                        <span className="block truncate text-xs text-muted">
                          {s.niche}: {s.result.detail}
                        </span>
                      </span>
                      <CheckIcon weight="bold" className={`ml-auto size-4 shrink-0 text-accent-text ${hasLanded(i) ? "" : "invisible"}`} />
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Conversation */}
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-3 px-3 sm:px-8">
            <p className={`text-left text-xs font-semibold uppercase tracking-[0.08em] text-muted ${fade} ${talking ? "opacity-100" : "opacity-0"}`}>{scene.channel}</p>
            {scene.messages.map((m, i) => {
              const on = state.moving && phase > i && phase < 3;
              const ai = m.from === "ai";
              return (
                <p
                  key={`${at}${i}`}
                  className={`max-w-[85%] rounded-3xl px-4 py-3 text-left text-base font-medium leading-snug shadow-lg sm:px-5 sm:py-3.5 sm:text-lg ${fade} ${
                    ai ? "self-end rounded-br-md bg-accent text-on-accent" : "self-start rounded-bl-md border border-rule bg-surface-2"
                  } ${on ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-90 opacity-0"}`}
                >
                  {m.text}
                </p>
              );
            })}
          </div>

          {/* Result card */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-3">
            <div className={`flex items-center gap-3.5 rounded-2xl border border-accent bg-surface px-4 py-3.5 text-left shadow-[0_20px_60px_-20px_var(--accent)] sm:px-5 sm:py-4 ${fade} ${state.moving && phase === 3 ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-text">
                {scene.slot ? <CalendarCheckIcon className="size-6" /> : <StarIcon weight="fill" className="size-6" />}
              </span>
              <span>
                <span className="block font-display text-lg font-bold text-accent-text sm:text-xl">{scene.result.title}</span>
                <span className="block text-sm text-muted">{scene.result.detail}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-muted">{copy.caption}</p>
    </div>
  );
}
