import type { CSSProperties, ReactNode } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import type { AgentStory } from "@/content/team";
import { Container } from "@/components/ui";
import { AgentIcon } from "./icons";
import { Head, keepTimes } from "./parts";
import { StoryController } from "./StoryController";

type Journey = AgentStory["journey"];

function Channels({ list }: { list: Journey["channels"] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {list.map((c, i) => (
        <li
          key={c.label}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium ring-1 ${i === 0 ? "bg-accent/15 text-ink ring-accent/50" : "text-muted ring-rule"}`}
        >
          {c.icon && <AgentIcon name={c.icon} className="size-4" />}
          {c.label}
        </li>
      ))}
    </ul>
  );
}

function Bubble({ from, children }: { from: "lead" | "ai" | "note"; children: ReactNode }) {
  if (from === "note") {
    return <p className="mx-auto w-fit rounded-full bg-bg px-3 py-1 text-center text-xs text-muted ring-1 ring-rule">{children}</p>;
  }
  return (
    <p
      className={`w-fit max-w-[88%] rounded-[18px] px-3.5 py-2.5 text-sm leading-snug ${from === "ai" ? "ml-auto rounded-br-md bg-accent text-on-accent" : "rounded-bl-md bg-surface-2 text-ink ring-1 ring-ink/5"}`}
    >
      {children}
    </p>
  );
}

/** One result of the conversation. In the stage it starts empty and fills at its chapter; `filled` shows it complete. */
function Panel({ panel, filled = false }: { panel: Journey["panels"][number]; filled?: boolean }) {
  const step = filled ? undefined : panel.step;
  return (
    <div data-panel={step} className="story-panel flex-1 rounded-2xl bg-surface p-4 ring-1 ring-rule">
      <div className="flex min-h-6 items-center justify-between gap-2">
        <p className="font-display text-sm font-semibold">{panel.title}</p>
        <p data-step={step} style={{ "--show": "inline-flex" } as CSSProperties} className="inline-flex items-center gap-1 rounded-full bg-brand-cyan/10 py-0.5 pl-1.5 pr-2 text-xs font-medium ring-1 ring-brand-cyan/40">
          <CheckIcon aria-hidden weight="bold" className="size-3 text-brand-cyan" />
          {panel.done}
        </p>
      </div>
      {!filled && (
        <p data-empty={panel.step} className="mt-2 text-[13px] leading-snug text-muted">
          {panel.empty}
        </p>
      )}
      <dl data-step={step} className="mt-2.5 space-y-1.5 text-[13px]">
        {panel.rows.map((r) => (
          <div key={r.label} className="flex justify-between gap-3">
            <dt className="text-muted">{r.label}</dt>
            <dd className="text-right font-medium">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * The example conversation, chapter by chapter. On wide screens the stage on the right stays in view and
 * builds up as the reader scrolls (StoryController); on small screens each chapter shows its own piece.
 */
export function Story({ journey }: { journey: Journey }) {
  const last = journey.chapters.length - 1;

  const piece = (i: number) => {
    const panel = journey.panels.find((p) => p.step === i);
    if (panel) return <Panel panel={panel} filled />;
    const messages = journey.thread.filter((m) => m.step === i);
    if (!messages.length && i !== 0) return null;
    return (
      <div className="flex flex-col gap-3">
        {i === 0 && <Channels list={journey.channels} />}
        {messages.map((m) => (
          <Bubble key={m.text} from={m.from}>
            {keepTimes(m.text)}
          </Bubble>
        ))}
      </div>
    );
  };

  return (
    <section aria-labelledby="story-title" className="py-24 md:py-32">
      <Container>
        <Head id="story-title" title={journey.title} intro={journey.intro} />
        <StoryController className="story mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <ol>
            {journey.chapters.map((c, i) => (
              <li key={c.title} data-chapter={i} data-on={i === 0} data-done={i === 0} className="relative pb-14 pl-10 last:pb-0 lg:pb-32 lg:last:pb-20">
                {i < last && <span aria-hidden className="story-rail absolute bottom-0 left-[7px] top-2 w-px bg-rule" />}
                <span aria-hidden className="story-node absolute left-0 top-1 size-[15px] rounded-full border-2 border-rule bg-bg" />
                <p className="font-display text-sm font-semibold tabular-nums text-accent-text">{c.time}</p>
                <h3 className="story-title mt-2 font-display text-2xl font-bold leading-tight tracking-[-0.02em] md:text-[1.75rem]">{c.title}</h3>
                <p className="mt-3 max-w-[46ch] leading-relaxed text-muted">{keepTimes(c.body)}</p>
                <div className="mt-6 max-w-md lg:hidden">{piece(i)}</div>
              </li>
            ))}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div role="img" aria-label={journey.alt} className="story-stage rounded-[2rem] bg-ink/[0.04] p-2 ring-1 ring-ink/10">
                <div className="rounded-[1.5rem] bg-bg p-5 ring-1 ring-rule">
                  <Channels list={journey.channels} />
                  <div className="mt-4 grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-3">
                    <div className="flex h-[420px] flex-col rounded-2xl bg-surface p-4 ring-1 ring-rule">
                      <div className="flex items-baseline justify-between gap-3 border-b border-rule pb-3">
                        <p className="font-display text-[15px] font-semibold">{journey.contact}</p>
                        <p className="text-xs text-muted">{journey.contactLine}</p>
                      </div>
                      <div className="story-thread flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden pt-3">
                        {journey.thread.map((m, k) => {
                          const order = journey.thread.slice(0, k).filter((x) => x.step === m.step).length;
                          return (
                            <div key={m.text} data-step={m.step} style={{ "--d": `${order * 0.55}s` } as CSSProperties}>
                              <Bubble from={m.from}>{keepTimes(m.text)}</Bubble>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      {journey.panels.map((p) => (
                        <Panel key={p.title} panel={p} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-3 px-2 text-xs text-muted">{journey.note}</p>
            </div>
          </div>
          <p className="text-xs text-muted lg:hidden">{journey.note}</p>
        </StoryController>
      </Container>
    </section>
  );
}
