import { CheckIcon, UserCircleCheckIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import type { AgentStory } from "@/content/team";
import { Container } from "@/components/ui";
import { Head } from "./parts";
import { TakeOver } from "./TakeOver";

const cell = "rounded-[1.5rem] bg-bg p-6 ring-1 ring-rule md:p-8";
const title = "font-display text-xl font-semibold leading-snug tracking-[-0.01em] md:text-[1.375rem]";
const body = "mt-2 leading-relaxed text-muted";

/** The rules the AI employee follows, each shown the way a lead or the owner would meet it. */
export function Rules({ rules }: { rules: AgentStory["rules"] }) {
  return (
    <section aria-labelledby="rules-title" className="border-y border-rule bg-surface py-24 md:py-32">
      <Container>
        <Head id="rules-title" title={rules.title} intro={rules.intro} />
        <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-12">
          <div className={`${cell} relative flex flex-col-reverse justify-between gap-10 overflow-hidden lg:col-span-5`}>
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
            <div className="relative">
              <h3 className={title}>{rules.disclose.title}</h3>
              <p className={body}>{rules.disclose.body}</p>
            </div>
            <p className="relative ml-auto w-fit max-w-[19rem] rounded-[22px] rounded-br-md bg-accent px-5 py-4 font-display text-xl font-medium leading-snug text-on-accent shadow-[0_24px_60px_-28px_var(--accent)] md:text-2xl">
              {rules.disclose.bubble}
            </p>
          </div>

          <div className={`${cell} grid gap-8 md:grid-cols-2 md:items-center lg:col-span-7`}>
            <div>
              <h3 className={title}>{rules.handover.title}</h3>
              <p className={body}>{rules.handover.body}</p>
            </div>
            <div className="flex flex-col gap-2.5 text-[15px] leading-snug">
              <p className="w-fit max-w-[90%] rounded-[18px] rounded-bl-md bg-surface-2 px-4 py-2.5 ring-1 ring-ink/5">{rules.handover.lead}</p>
              <p className="ml-auto w-fit max-w-[90%] rounded-[18px] rounded-br-md bg-accent px-4 py-2.5 text-on-accent">{rules.handover.ai}</p>
              <p className="mx-auto mt-1 inline-flex items-center gap-1.5 rounded-full bg-brand-cyan/10 py-1 pl-2 pr-3 text-[13px] font-medium ring-1 ring-brand-cyan/40">
                <CheckIcon aria-hidden weight="bold" className="size-3.5 text-brand-cyan" />
                {rules.handover.chip}
              </p>
            </div>
          </div>

          <div className={`${cell} lg:col-span-3`}>
            <UserCircleCheckIcon aria-hidden weight="light" className="size-9 text-accent-text" />
            <h3 className={`${title} mt-5`}>{rules.optIn.title}</h3>
            <p className={body}>{rules.optIn.body}</p>
          </div>

          <div className={`${cell} flex flex-col justify-between gap-6 lg:col-span-4`}>
            <div>
              <h3 className={title}>{rules.prices.title}</h3>
              <p className={body}>{rules.prices.body}</p>
            </div>
            <ul className="flex flex-wrap gap-2 text-sm font-medium">
              <li className="inline-flex items-center gap-1.5 rounded-full bg-brand-cyan/10 py-1.5 pl-2.5 pr-3.5 ring-1 ring-brand-cyan/40">
                <CheckIcon aria-hidden weight="bold" className="size-3.5 text-brand-cyan" />
                {rules.prices.yes}
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 py-1.5 pl-2.5 pr-3.5 text-muted ring-1 ring-rule">
                <XIcon aria-hidden weight="bold" className="size-3.5" />
                {rules.prices.no}
              </li>
            </ul>
          </div>

          <div className={`${cell} flex flex-col justify-between gap-6 lg:col-span-5`}>
            <div>
              <h3 className={title}>{rules.takeover.title}</h3>
              <p className={body}>{rules.takeover.body}</p>
            </div>
            <TakeOver label={rules.takeover.label} ai={rules.takeover.ai} you={rules.takeover.you} />
          </div>
        </div>
      </Container>
    </section>
  );
}
