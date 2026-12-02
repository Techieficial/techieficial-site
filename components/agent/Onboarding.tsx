import type { CSSProperties } from "react";
import Link from "next/link";
import { teamPage } from "@/content/team";
import { Container } from "@/components/ui";
import { AgentIcon } from "./icons";
import { InView } from "./InView";
import { Head } from "./parts";

/** How an AI employee gets set up: four steps on one line, drawn in order when they scroll into view. */
export function Onboarding() {
  const o = teamPage.profile.onboarding;
  const last = o.steps.length - 1;
  return (
    <section aria-labelledby="onboarding-title" className="py-24 md:py-32">
      <Container>
        <Head id="onboarding-title" title={o.title} intro={o.intro} />
        <InView as="ol" className="onb mt-14 grid gap-10 md:mt-20 md:grid-cols-4 md:gap-8">
          {o.steps.map((s, i) => (
            <li key={s.title} className="relative pl-[4.5rem] md:pl-0 md:pt-[5.5rem]" style={{ "--i": i } as CSSProperties}>
              {i < last && (
                <span aria-hidden className="onb-line absolute bottom-[-2.5rem] left-[27px] top-14 w-px bg-accent/50 md:bottom-auto md:left-14 md:right-[-2rem] md:top-[27px] md:h-px md:w-auto" />
              )}
              <span aria-hidden className="onb-node absolute left-0 top-0 flex size-14 items-center justify-center rounded-full bg-surface-2 text-accent-text ring-1 ring-rule">
                <AgentIcon name={s.icon} weight="light" className="size-6" />
              </span>
              <p className="text-sm font-medium text-accent-text">{s.who}</p>
              <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.01em]">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </InView>
        <p className="mt-14 max-w-[62ch] border-t border-rule pt-8 text-[length:var(--text-lead)] leading-relaxed md:mt-20">
          {o.trust}{" "}
          <Link href="/about" className="whitespace-nowrap font-medium text-accent-text underline decoration-1 underline-offset-4 hover:decoration-2">
            {o.trustLink}
          </Link>
        </p>
      </Container>
    </section>
  );
}
