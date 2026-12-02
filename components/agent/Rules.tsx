import { CheckIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import type { AgentRule, AgentStory } from "@/content/team";
import { Container } from "@/components/ui";
import { AgentIcon } from "./icons";
import { Head } from "./parts";
import { RuleSwitch } from "./RuleSwitch";

const cell = "rounded-[1.5rem] bg-bg p-6 ring-1 ring-rule md:p-8";
const title = "font-display text-xl font-semibold leading-snug tracking-[-0.01em] md:text-[1.375rem]";
const body = "mt-2 leading-relaxed text-muted";
/* Five rules on two rows: a 5 and a 7, then a 3, a 4 and a 5. */
const spans = ["lg:col-span-5", "lg:col-span-7", "lg:col-span-3", "lg:col-span-4", "lg:col-span-5"];

function Text({ rule, className = "" }: { rule: AgentRule; className?: string }) {
  return (
    <div className={className}>
      <h3 className={title}>{rule.title}</h3>
      <p className={body}>{rule.body}</p>
    </div>
  );
}

function Rule({ rule, span }: { rule: AgentRule; span: string }) {
  switch (rule.kind) {
    case "bubble":
      return (
        <div className={`${cell} ${span} relative flex flex-col-reverse justify-between gap-10 overflow-hidden`}>
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
          <Text rule={rule} className="relative" />
          <p className="relative ml-auto w-fit max-w-[19rem] rounded-[22px] rounded-br-md bg-accent px-5 py-4 font-display text-xl font-medium leading-snug text-on-accent shadow-[0_24px_60px_-28px_var(--accent)] md:text-2xl">
            {rule.bubble}
          </p>
        </div>
      );
    case "exchange":
      return (
        <div className={`${cell} ${span} grid gap-8 md:grid-cols-2 md:items-center`}>
          <Text rule={rule} />
          <div className="flex flex-col gap-2.5 text-[15px] leading-snug">
            <p className="w-fit max-w-[90%] rounded-[18px] rounded-bl-md bg-surface-2 px-4 py-2.5 ring-1 ring-ink/5">{rule.lead}</p>
            <p className="ml-auto w-fit max-w-[90%] rounded-[18px] rounded-br-md bg-accent px-4 py-2.5 text-on-accent">{rule.ai}</p>
            <p className="mx-auto mt-1 inline-flex items-center gap-1.5 rounded-full bg-brand-cyan/10 py-1 pl-2 pr-3 text-[13px] font-medium ring-1 ring-brand-cyan/40">
              <CheckIcon aria-hidden weight="bold" className="size-3.5 shrink-0 text-brand-cyan" />
              {rule.chip}
            </p>
          </div>
        </div>
      );
    case "chips":
      return (
        <div className={`${cell} ${span} flex flex-col justify-between gap-6`}>
          <Text rule={rule} />
          <ul className="flex flex-wrap gap-2 text-sm font-medium">
            <li className="inline-flex items-center gap-1.5 rounded-full bg-brand-cyan/10 py-1.5 pl-2.5 pr-3.5 ring-1 ring-brand-cyan/40">
              <CheckIcon aria-hidden weight="bold" className="size-3.5 text-brand-cyan" />
              {rule.yes}
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 py-1.5 pl-2.5 pr-3.5 text-muted ring-1 ring-rule">
              <XIcon aria-hidden weight="bold" className="size-3.5" />
              {rule.no}
            </li>
          </ul>
        </div>
      );
    case "switch":
      return (
        <div className={`${cell} ${span} flex flex-col justify-between gap-6`}>
          <Text rule={rule} />
          <RuleSwitch label={rule.label} off={rule.off} on={rule.on} accentWhenOn={rule.accentWhenOn} />
        </div>
      );
    default:
      return (
        <div className={`${cell} ${span}`}>
          <AgentIcon name={rule.icon ?? "UserCircleCheck"} weight="light" className="size-9 text-accent-text" />
          <Text rule={rule} className="mt-5" />
        </div>
      );
  }
}

/** The rules the AI employee follows, each shown the way a customer or the owner would meet it. */
export function Rules({ rules }: { rules: AgentStory["rules"] }) {
  return (
    <section aria-labelledby="rules-title" className="border-y border-rule bg-surface py-24 md:py-32">
      <Container>
        <Head id="rules-title" title={rules.title} intro={rules.intro} />
        <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-12">
          {rules.items.map((rule, i) => (
            <Rule key={rule.title} rule={rule} span={spans[i % spans.length]} />
          ))}
        </div>
      </Container>
    </section>
  );
}
