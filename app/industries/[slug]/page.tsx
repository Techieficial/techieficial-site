import Link from "next/link";
import { ArrowRightIcon, CheckIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { industryShared, ui } from "@/content/pages";
import { offerForPackage } from "@/content/pricing";
import { getCaseStudy, getIndustries, getIndustry, serviceBySlug } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { CaseStudyCard, CTABand, FAQAccordion, PageHero, PricingCard, ServiceCard } from "@/components/blocks";
import { Button, Section, SectionHeader } from "@/components/ui";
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

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();
  const pkg = offerForPackage(ind.packageKey);
  const small = ind.startSmallKey ? offerForPackage(ind.startSmallKey) : undefined;
  const services = ind.services.map((s) => serviceBySlug(s));
  // The "Founder's past work" line and its story show only once that story is published.
  const study = ind.experience ? getCaseStudy(ind.experience.story) : undefined;
  const phone = siteConfig.contact.demoPhone;
  const cta =
    ind.cta === "audit"
      ? ui.industryCtas.audit
      : ind.cta === "tryReceptionist"
        ? { label: ui.industryCtas.tryReceptionist.label, href: phone ? telHref(phone) : ui.industryCtas.tryReceptionist.href }
        : ind.cta === "callAi"
          ? phone
            ? { label: siteConfig.cta.callAi.label, href: telHref(phone) }
            : siteConfig.cta.demo
          : siteConfig.cta.primary;
  const callsAi = cta.href.startsWith("tel:");
  const faqs = [...ind.faqs, ...industryShared.faqs];

  return (
    <>
      <PageHero title={ind.headline} intro={ind.intro} crumbs={[{ name: ind.name, path: ind.url }]}>
        {ind.answerFirst && (
          <p className="mb-9 max-w-[65ch] border-l-2 border-accent pl-5 leading-relaxed">
            <strong className="font-semibold">{ui.answerFirstLabel}: </strong>
            {ind.answerFirst}
          </p>
        )}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={cta.href} size="lg" {...(callsAi ? { "data-event": "demo_call_started" } : {})}>
            {cta.label}
          </Button>{" "}
          {cta.href !== siteConfig.cta.primary.href && (
            <Button href={siteConfig.cta.primary.href} size="lg" variant="secondary" arrow={false}>
              {siteConfig.cta.primary.label}
            </Button>
          )}
        </div>
        <p className="mt-5 max-w-[65ch] text-sm leading-relaxed text-muted">{industryShared.disclosure}</p>
        {ind.seeAlso && (
          <p className="mt-5 text-[15px]">
            {ind.seeAlso.text}{" "}
            <Link href={ind.seeAlso.href} className="inline-flex items-center gap-1 font-medium text-accent-text underline-offset-2 hover:underline">
              {ind.seeAlso.label} <ArrowRightIcon aria-hidden className="size-4" />
            </Link>
          </p>
        )}
      </PageHero>

      <Section className="!pt-6" labelledBy="pains-title">
        <h2 id="pains-title" className="sr-only">
          {ui.painsTitle}
        </h2>
        <div className={`grid gap-5 ${ind.pains.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
          {ind.pains.map((p) => (
            <article key={p.title} className="rounded-[20px] border border-rule bg-surface p-7">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              {p.body && <p className="mt-3 leading-relaxed text-muted">{p.body}</p>}
            </article>
          ))}
        </div>
      </Section>

      <Section tone="raised" labelledBy="workflow-title">
        <SectionHeader id="workflow-title" title={ui.workflowTitle} />
        <ol className="relative grid gap-4">
          {ind.workflow.map((w, i) => (
            <li key={w.title} className="grid gap-4 rounded-2xl border border-rule bg-bg p-6 md:grid-cols-[3rem_minmax(0,1fr)] md:items-start">
              <span className="grid size-10 place-items-center rounded-full bg-electric font-display font-bold text-on-accent">{i + 1}</span>
              <div>
                <h3 className="text-lg font-semibold">{w.title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{w.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {ind.builtFor && (
        <Section labelledBy="built-for-title">
          <SectionHeader id="built-for-title" title={ind.builtFor.title} />
          <ul className="grid gap-3 sm:grid-cols-2">
            {ind.builtFor.items.map((b) => (
              <li key={b} className="flex gap-3 rounded-2xl border border-rule bg-surface p-5">
                <CheckIcon weight="bold" aria-hidden className="mt-1 size-5 shrink-0 text-accent-text" />
                {b}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {ind.neverDoes && (
        <Section labelledBy="never-title">
          <SectionHeader id="never-title" title={ui.neverDoesTitle} intro={ui.neverDoesIntro} />
          <ul className="grid gap-3 sm:grid-cols-2">
            {ind.neverDoes.map((n) => (
              <li key={n} className="flex gap-3 rounded-2xl border border-rule bg-surface p-5">
                <XIcon weight="bold" aria-hidden className="mt-1 size-5 shrink-0 text-muted" />
                {n}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {pkg && (
        <Section tone="raised" labelledBy="pkg-title">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 id="pkg-title" className="text-[length:var(--text-h2)] font-bold leading-[1.05] tracking-[-0.03em]">
                {ui.recommendedTitle}
              </h2>
              <p className="mt-5 max-w-[52ch] text-[length:var(--text-lead)] text-muted">{ind.packageWhy}</p>
            </div>
            <PricingCard offer={pkg} />
          </div>
          {small && (
            <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
              <p className="text-[length:var(--text-lead)] text-muted">{ui.startSmaller}</p>
              <PricingCard offer={small} compact />
            </div>
          )}
        </Section>
      )}

      {study && ind.experience && (
        <Section labelledBy="results-title">
          <SectionHeader id="results-title" title={ui.resultsTitle} />
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <p className="text-[length:var(--text-lead)] leading-relaxed">{ind.experience.text}</p>
            <CaseStudyCard study={study} />
          </div>
        </Section>
      )}

      <Section tone="raised" labelledBy="services-title">
        <SectionHeader id="services-title" title={`${ui.servicesForTitle} ${ind.name.toLowerCase()}`} />
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <h2 id="faq-title" className="text-[length:var(--text-h2)] font-bold leading-[1.05] tracking-[-0.03em]">
            {ui.faqTitle} {ind.name.toLowerCase()}
          </h2>
          <FAQAccordion items={faqs} />
        </div>
      </Section>

      <CTABand title={ui.industryCtaTitle} body={ui.serviceCtaBody} />
    </>
  );
}
