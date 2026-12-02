import type { CSSProperties } from "react";
import { CheckIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import type { AgentStory } from "@/content/team";
import { Container } from "@/components/ui";
import { InView } from "./InView";
import { Bezel, Head, keepTimes } from "./parts";

/**
 * "Same message. Two endings.": the same example lead with and without the AI employee on shift.
 * The two lanes play at different speeds when they scroll into view, because the pace is the point.
 */
export function Endings({ endings }: { endings: AgentStory["endings"] }) {
  return (
    <section aria-labelledby="endings-title" className="border-y border-rule bg-surface py-24 md:py-32">
      <Container>
        <Head id="endings-title" title={endings.title} intro={endings.intro} />
        <InView className="endings mt-12 md:mt-16">
          <Bezel core="overflow-hidden">
            {endings.lanes.map((lane, l) => (
              <div
                key={lane.label}
                className={`grid gap-8 p-6 md:p-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10 ${l > 0 ? "border-t border-rule" : ""}`}
                style={{ "--pace": lane.won ? "0.22s" : "0.85s" } as CSSProperties}
              >
                <div>
                  <h3 className="font-display text-lg font-semibold leading-snug">{lane.label}</h3>
                  <p
                    className={`lane-ev mt-3 inline-flex items-center gap-2 rounded-full py-1.5 pl-2 pr-3.5 text-sm font-medium ring-1 ${lane.won ? "bg-brand-cyan/10 ring-brand-cyan/50" : "bg-surface-2 text-muted ring-rule"}`}
                    style={{ "--i": lane.events.length } as CSSProperties}
                  >
                    <span className={`flex size-5 items-center justify-center rounded-full ${lane.won ? "bg-brand-cyan text-on-cyan" : "bg-muted/25 text-ink"}`}>
                      {lane.won ? <CheckIcon aria-hidden weight="bold" className="size-3" /> : <XIcon aria-hidden weight="bold" className="size-3" />}
                    </span>
                    {lane.outcome}
                  </p>
                  <p className="lane-ev mt-2.5 text-sm text-muted" style={{ "--i": lane.events.length } as CSSProperties}>
                    {lane.total}
                  </p>
                </div>
                <ol className="grid md:grid-cols-4">
                  {lane.events.map((ev, i) => {
                    const end = i === lane.events.length - 1;
                    return (
                      <li key={`${ev.time}${i}`} className="lane-ev relative pb-7 pl-9 last:pb-0 md:pb-0 md:pl-0 md:pr-6 md:pt-9" style={{ "--i": i } as CSSProperties}>
                        {!end && (
                          <span
                            aria-hidden
                            className={`absolute bottom-0 left-[7px] top-3 md:bottom-auto md:left-3 md:right-0 md:top-[7px] ${lane.won ? "w-px bg-accent md:h-px md:w-auto" : "border-l border-dashed border-muted/60 md:border-l-0 md:border-t"}`}
                          />
                        )}
                        <span
                          aria-hidden
                          className={`absolute left-0 top-1 size-[15px] rounded-full md:top-0 ${
                            lane.won ? (end ? "bg-brand-cyan ring-4 ring-brand-cyan/20" : "bg-accent ring-4 ring-accent/20") : end ? "border-2 border-muted bg-muted/40" : "border-2 border-muted/70 bg-bg"
                          }`}
                        />
                        <p className="font-display text-[15px] font-semibold tabular-nums">{ev.time}</p>
                        {ev.gap && <p className={`mt-0.5 text-[13px] ${ev.long ? "font-semibold text-ink" : "text-muted"}`}>{ev.gap}</p>}
                        <p className={`mt-2 text-[15px] leading-snug ${lane.won || end ? "text-ink" : "text-muted"}`}>{keepTimes(ev.text)}</p>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
            <p className="border-t border-rule px-6 py-3.5 text-xs text-muted md:px-10">{endings.note}</p>
          </Bezel>
        </InView>
      </Container>
    </section>
  );
}
