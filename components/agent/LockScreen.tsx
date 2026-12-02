import type { CSSProperties } from "react";
import type { AgentPhone } from "@/content/team";
import { AgentIcon } from "./icons";
import { keepTimes } from "./parts";

const clockTime = (time: string) => time.replace(/\s?(AM|PM)$/i, "");
const START = 0.7;
const STEP = 1.35;

/**
 * The owner's phone on an AI employee's page: example notifications arriving one after another,
 * with the clock keeping up. The motion is CSS only (app/globals.css) and stops with reduced motion.
 */
export function LockScreen({ phone, agentName }: { phone: AgentPhone; agentName: string }) {
  const timing = (i: number) => ({ "--in": `${START + i * STEP}s`, "--out": `${START + (i + 1) * STEP}s` }) as CSSProperties;
  return (
    <div role="img" aria-label={phone.alt} className="relative mx-auto w-[min(320px,100%)] lg:justify-self-center">
      <div className="rounded-[44px] border border-rule bg-surface-2 p-2.5 shadow-[0_40px_80px_-40px_var(--accent)]">
        <div className="relative flex h-[540px] flex-col overflow-hidden rounded-[36px] bg-[radial-gradient(120%_70%_at_50%_0%,color-mix(in_oklab,var(--accent)_38%,var(--surface)),var(--surface)_72%)] px-3 pb-5 pt-12">
          <span className="absolute left-1/2 top-3 h-5 w-20 -translate-x-1/2 rounded-full bg-bg" />
          <p className="text-center text-sm font-medium">{phone.day}</p>
          <p className="lock-clock mt-1 text-center font-display text-[4rem] font-bold leading-none tracking-[-0.04em] tabular-nums">
            {phone.notes.map((n, i) => (
              <span key={`${n.time}${i}`} style={timing(i)}>
                {clockTime(n.time)}
              </span>
            ))}
          </p>
          <ol className="mt-7 flex flex-col gap-2">
            {phone.notes.map((n, i) => (
              <li key={n.title} className="lock-note rounded-[20px] bg-bg/85 p-3.5 text-left ring-1 ring-ink/10" style={timing(i)}>
                <div className="flex items-center gap-2">
                  <span className={`flex size-6 items-center justify-center rounded-md ${n.app === agentName ? "bg-accent text-on-accent" : "bg-surface-2 text-ink ring-1 ring-ink/10"}`}>
                    <AgentIcon name={n.icon} weight={n.app === agentName ? "fill" : "regular"} className="size-3.5" />
                  </span>
                  <span className="text-[13px] font-medium">{n.app}</span>
                  <span className="ml-auto text-xs tabular-nums text-muted">{n.time}</span>
                </div>
                <p className="mt-2 text-sm font-semibold">{n.title}</p>
                <p className="mt-0.5 text-[13px] leading-snug text-muted">{keepTimes(n.body)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
