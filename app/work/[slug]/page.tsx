import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRightIcon, CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { ui, workPage } from "@/content/pages";
import { getCaseStudies, getCaseStudy, serviceBySlug } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { CTABand, PageHero, ServiceCard } from "@/components/blocks";
import { LoomEmbed } from "@/components/LoomEmbed";
import { Section, SectionHeader } from "@/components/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudies().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: c.seoTitle, description: c.summary, path: c.url, type: "article" });
}

/** Project story (W-T2 6.7): label, who, before, what was built, what changed, walkthrough, what it means for you. */
export default async function ProjectStoryPage({ params }: PageProps<"/work/[slug]">) {
  const c = getCaseStudy((await params).slug);
  if (!c) notFound();
  return (
    <>
      <PageHero
        title={
          <>
            <span className="mb-5 block w-fit rounded-full border border-rule bg-surface px-3.5 py-1.5 text-sm font-medium tracking-normal">{workPage.label}</span>
            {c.title}
          </>
        }
        intro={`${workPage.whoTitle}: ${c.client}. ${[c.industry, c.country].filter(Boolean).join(", ")}.`}
        crumbs={[
          { name: workPage.crumb, path: "/work" },
          { name: c.client, path: c.url },
        ]}
      />
      {c.before && (
        <Section className="!pt-4" labelledBy="before-title">
          <SectionHeader id="before-title" title={workPage.beforeTitle} />
          <p className="max-w-[65ch] text-[length:var(--text-lead)] leading-relaxed text-muted">{c.before}</p>
        </Section>
      )}
      <Section tone="raised" labelledBy="built-title">
        <SectionHeader id="built-title" title={workPage.builtTitle} intro={c.automationVsAi} />
        <ul className="grid gap-3 md:grid-cols-2">
          {c.built.map((b) => (
            <li key={b} className="flex gap-3 rounded-2xl border border-rule bg-bg p-5">
              <CheckIcon weight="bold" aria-hidden className="mt-1 size-5 shrink-0 text-accent-text" />
              {b}
            </li>
          ))}
        </ul>
      </Section>
      <Section labelledBy="changed-title">
        <SectionHeader id="changed-title" title={workPage.changedTitle} />
        <ul className="grid max-w-[65ch] gap-3 text-[length:var(--text-lead)] leading-relaxed text-muted">
          {c.changed.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </Section>
      {c.videos.length > 0 && (
        <Section tone="raised" labelledBy="videos-title">
          <SectionHeader id="videos-title" title={workPage.videosTitle} />
          <div className="grid gap-5 md:grid-cols-2">
            {c.videos.map((v) => (
              <LoomEmbed key={v.url} title={v.title} url={v.url} playLabel={workPage.playVideo} />
            ))}
          </div>
        </Section>
      )}
      <Section labelledBy="for-you-title">
        <SectionHeader id="for-you-title" title={workPage.forYouTitle} intro={c.forYou.body} />
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {c.forYou.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex items-center gap-1.5 font-medium text-accent-text hover:text-ink">
                {l.label} <ArrowRightIcon aria-hidden className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="raised" labelledBy="used-title">
        <SectionHeader id="used-title" title={ui.servicesUsed} />
        <div className="grid gap-5 md:grid-cols-3">
          {c.services.map((s) => (
            <ServiceCard key={s} service={serviceBySlug(s)} />
          ))}
        </div>
      </Section>
      <CTABand title={ui.industryCtaTitle} body={ui.serviceCtaBody} />
    </>
  );
}
