import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { industryShared, ui } from "@/content/pages";
import { offerForPackage } from "@/content/pricing";
import { team, teamUrl } from "@/content/team";
import { getCaseStudy, getIndustries, getIndustry, serviceBySlug } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs, CaseStudyCard, FAQAccordion, PricingCard } from "@/components/blocks";
import { ContentIcon } from "@/components/icons";
import { Button, Container } from "@/components/ui";
import { AccentCTA } from "@/components/agent/AccentCTA";
import { InView } from "@/components/agent/InView";
import { Onboarding } from "@/components/agent/Onboarding";
import { Bezel, Head } from "@/components/agent/parts";
import { siteConfig, telHref } from "@/site.config";

export const dynamicParams = false;

export function generateStaticParams() {
  return getIndustries().map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const i = getIndustry((await params).slug);
  if (!i) return {};
  return pageMetadata({ title: i.seoTitle, description: i.description, path: i.url });
}

const pad = "py-24 md:py-32";

/** Industry page (Page System v4): the trade's workflow plays in the hero, then pains, rules, team, package, onboarding, FAQ, CTA. */
export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();
  const pkg = offerForPackage(ind.packageKey);
  const small = ind.startSmallKey ? offerForPackage(ind.startSmallKey) : undefined;
  const services = ind.services.map((s) => serviceBySlug(s));
  // The "Founder's past work" line and its story show only once that story is published.
  const study = ind.experience ? getCaseStudy(ind.experience.story) : undefined;
  const phone = siteConfig.contact.demoPhone;
  // Second button: the industry's own next step (free audit or a call to the AI), when it isn't the interview.
  const second =
    ind.cta === "audit"
      ? ui.industryCtas.audit
      : ind.cta === "tryReceptionist" && phone
        ? { label: ui.industryCtas.tryReceptionist.label, href: telHref(phone) }
        : ind.cta === "callAi" && phone
          ? { label: siteConfig.cta.callAi.label, href: telHref(phone) }
          : siteConfig.cta.pricing;
  const callsAi = second.href.startsWith("tel:");
  const faqs = [...ind.faqs, ...industryShared.faqs];
  const last = ind.workflow.length - 1;

  return (
    <>
      <section className="section relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[640px] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
        <Container className="relative">
          <Breadcrumbs items={[{ name: ind.name, path: ind.url }]} />
          <div className="mt-8 grid items-start gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface-2 px-3.5 py-1.5 text-sm font-medium">
                <span aria-hidden className="live-ping size-2 rounded-full bg-brand-cyan" />
                {ind.name}
              </p>
              <h1 className="mt-6 max-w-[18ch] font-display text-[clamp(2.5rem,1.5rem+3.3vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.035em]">{ind.headline}</h1>
              <p className="mt-6 max-w-[56ch] text-[length:var(--text-lead)] leading-relaxed text-muted">{ind.answerFirst ?? ind.intro}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href={siteConfig.cta.primary.href} size="lg">
                  {siteConfig.cta.primary.label}
                </Button>{" "}
                <Button href={second.href} size="lg" variant="secondary" arrow={false} {...(callsAi ? { "data-event": "demo_call_started" } : {})}>
                  {second.label}
                </Button>
              </div>
              <p className="mt-6 max-w-[60ch] text-sm leading-relaxed text-muted">{industryShared.disclosure}</p>
              {ind.seeAlso && (
                <p className="mt-4 text-[15px]">
                  {ind.seeAlso.text}{" "}
                  <Link href={ind.seeAlso.href} className="inline-flex items-center gap-1 font-medium text-accent-text underline-offset-2 hover:underline">
                    {ind.seeAlso.label} <ArrowRightIcon aria-hidden className="size-4" />
                  </Link>
                </p>
              )}
            </div>
            <Bezel>
              <div className="p-6 md:p-8">
                <h2 className="font-display text-lg font-semibold">{ui.industryFlowLabel}</h2>
                <InView as="ol" className="flow mt-6 grid gap-6">
                  {ind.workflow.map((w, i) => (
                    <li key={w.title} className="relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-4" style={{ "--i": i } as CSSProperties}>
                      {i < last && <span aria-hidden className="flow-line absolute bottom-[-1.5rem] left-[17px] top-10 w-px bg-accent/50" />}
                      <span aria-hidden className={`grid size-9 place-items-center rounded-full font-display text-sm font-bold ${i === last ? "bg-brand-cyan text-on-cyan" : "bg-accent text-on-accent"}`}>
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-semibold">{w.title}</h3>
                        <p className="mt-1 text-[15px] leading-relaxed text-muted">{w.body}</p>
                      </div>
                    </li>
                  ))}
                </InView>
                <p className="mt-7 border-t border-rule pt-5 text-sm text-muted">{ui.industryFlowNote}</p>
              </div>
            </Bezel>
          </div>
        </Container>
      </section>

      <section aria-labelledby="pains-title" className={`border-y border-rule bg-surface ${pad}`}>
        <Container>
          <Head id="pains-title" title={ui.industryPainsTitle} intro={ind.intro} />
          <ul className="mt-12 grid border-t border-rule md:grid-cols-2">
            {ind.pains.map((p, i) => (
              <li key={p.title} className={`flex gap-5 border-b border-rule py-7 ${i % 2 === 0 ? "md:pr-10" : "md:border-l md:pl-10"}`}>
                <XIcon aria-hidden weight="bold" className="mt-1.5 size-5 shrink-0 text-muted" />
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.01em]">{p.title}</h3>
                  {p.body && <p className="mt-2 leading-relaxed text-muted">{p.body}</p>}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {(ind.builtFor || ind.neverDoes) && (
        <section aria-labelledby="rules-title" className={pad}>
          <Container>
            <Head id="rules-title" title={ind.builtFor?.title ?? ui.industryRulesTitle} />
            <div className={`mt-12 grid gap-4 ${ind.builtFor && ind.neverDoes ? "lg:grid-cols-2" : "max-w-3xl"}`}>
              {ind.builtFor && (
                <ul className="grid content-start gap-3 rounded-[1.5rem] bg-surface p-6 ring-1 ring-rule md:p-8">
                  {ind.builtFor.items.map((b) => (
                    <li key={b} className="flex gap-3">
                      <CheckIcon weight="bold" aria-hidden className="mt-1 size-5 shrink-0 text-brand-cyan" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {ind.neverDoes && (
                <div className="rounded-[1.5rem] bg-surface p-6 ring-1 ring-rule md:p-8">
                  <h3 className="font-display text-xl font-semibold">{ui.neverDoesTitle}</h3>
                  <ul className="mt-5 grid gap-3">
                    {ind.neverDoes.map((n) => (
                      <li key={n} className="flex gap-3 text-muted">
                        <XIcon weight="bold" aria-hidden className="mt-1 size-5 shrink-0" />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Container>
        </section>
      )}

      <section aria-labelledby="team-title" className={`bg-grid border-y border-rule bg-surface ${pad}`}>
        <Container>
          <Head id="team-title" title={ui.industryTeamTitle} intro={ui.industryTeamIntro} />
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {team.map((m) => (
              <li key={m.slug}>
                <Link href={teamUrl(m.slug)} className="group flex h-full gap-5 rounded-[1.5rem] bg-bg p-6 ring-1 ring-rule transition-colors hover:ring-accent">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-on-accent">
                    <ContentIcon name={m.icon} weight="light" className="size-6" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-xl font-semibold">{m.name}</span>
                    <span className="mt-1.5 block leading-relaxed text-muted">{m.line}</span>
                  </span>
                  <ArrowRightIcon aria-hidden className="ml-auto mt-1 size-5 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
            <span className="text-muted">{ui.relatedServicesLabel}:</span>
            {services.map((s) => (
              <Link key={s.slug} href={s.url} className="font-medium text-accent-text underline-offset-4 hover:underline">
                {s.name}
              </Link>
            ))}
          </p>
        </Container>
      </section>

      {pkg && (
        <section aria-labelledby="pkg-title" className={pad}>
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Head id="pkg-title" title={ui.recommendedTitle} intro={ind.packageWhy} />
              <PricingCard offer={pkg} />
            </div>
            {small && (
              <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <p className="max-w-[52ch] text-[length:var(--text-lead)] leading-relaxed text-muted">{ui.startSmaller}</p>
                <PricingCard offer={small} compact />
              </div>
            )}
          </Container>
        </section>
      )}

      {study && ind.experience && (
        <section aria-labelledby="results-title" className={`border-t border-rule ${pad}`}>
          <Container>
            <Head id="results-title" title={ui.resultsTitle} />
            <div className="mt-10 grid items-start gap-8 lg:grid-cols-2">
              <p className="text-[length:var(--text-lead)] leading-relaxed">{ind.experience.text}</p>
              <CaseStudyCard study={study} />
            </div>
          </Container>
        </section>
      )}

      <Onboarding />

      <section aria-labelledby="faq-title" className={`border-t border-rule ${pad}`}>
        <Container className="mx-auto max-w-3xl">
          <Head id="faq-title" title={`${ui.faqTitle} ${ind.name.toLowerCase()}`} />
          <div className="mt-10">
            <FAQAccordion items={faqs} />
          </div>
        </Container>
      </section>

      <AccentCTA title={ui.industryCtaTitle} body={ui.serviceCtaBody} />
    </>
  );
}
