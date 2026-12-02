import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/site.config";
import { team, teamPage, teamUrl } from "@/content/team";
import { pageMetadata, serviceLd } from "@/lib/seo";
import { Breadcrumbs, FAQAccordion } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { Button, Container } from "@/components/ui";
import { AccentCTA } from "@/components/agent/AccentCTA";
import { Endings } from "@/components/agent/Endings";
import { Hire } from "@/components/agent/Hire";
import { LockScreen } from "@/components/agent/LockScreen";
import { Onboarding } from "@/components/agent/Onboarding";
import { Head } from "@/components/agent/parts";
import { Rules } from "@/components/agent/Rules";
import { Story } from "@/components/agent/Story";

export const dynamicParams = false;

export function generateStaticParams() {
  return team.map((m) => ({ slug: m.slug }));
}

const find = (slug: string) => team.find((m) => m.slug === slug);

export async function generateMetadata({ params }: PageProps<"/ai-team/[slug]">): Promise<Metadata> {
  const m = find((await params).slug);
  if (!m) return {};
  return pageMetadata({ ...m.seo, path: teamUrl(m.slug) });
}

/**
 * AI employee page (docs/design/PAGE_SYSTEM_V4.md). The page follows one example lead: the owner's phone in
 * the hero, the same message with and without the AI employee, the conversation step by step, the rules it
 * follows, how it gets set up, and what it costs. Sections whose content is not written yet are left out.
 */
export default async function ProfilePage({ params }: PageProps<"/ai-team/[slug]">) {
  const m = find((await params).slug);
  if (!m) notFound();
  const t = teamPage.profile;
  const cta = m.cta ?? { title: t.ctaTitle, body: t.ctaBody };

  return (
    <>
      <JsonLd data={serviceLd({ name: m.profileName ?? m.name, description: m.seo.description, url: teamUrl(m.slug) })} />

      <section className="relative overflow-hidden pb-20 pt-24 md:pb-28 md:pt-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] -z-10 size-[640px] rounded-full opacity-60 blur-2xl"
          style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
        />
        <Container>
          <Breadcrumbs
            items={[
              { name: t.breadcrumb, path: "/ai-team" },
              { name: m.name, path: teamUrl(m.slug) },
            ]}
          />
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            <div>
              <p className="inline-flex items-center gap-2.5 rounded-full bg-surface/80 py-1.5 pl-3 pr-4 text-sm font-medium ring-1 ring-rule">
                <span className="relative flex size-2">
                  <span aria-hidden className="live-ping absolute inline-flex size-full rounded-full bg-brand-cyan" />
                  <span aria-hidden className="relative inline-flex size-2 rounded-full bg-brand-cyan" />
                </span>
                {m.name}
                <span aria-hidden className="h-3.5 w-px bg-rule" />
                <span className="text-muted">{t.onShift}</span>
              </p>
              <h1 className="mt-6 max-w-[17ch] font-display text-[clamp(2.5rem,1.5rem+3.3vw,3.75rem)] font-bold leading-[1.03] tracking-[-0.04em]">{m.h1}</h1>
              {m.sub && <p className="mt-6 max-w-[46ch] text-[length:var(--text-lead)] leading-relaxed text-muted">{m.sub}</p>}
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={siteConfig.cta.primary.href} size="lg">
                  {siteConfig.cta.primary.label}
                </Button>{" "}
                <Button href={siteConfig.cta.demo.href} size="lg" variant="secondary" arrow={false}>
                  {siteConfig.cta.demo.label}
                </Button>
              </div>
            </div>
            {m.phone && <LockScreen phone={m.phone} agentName={m.name} />}
          </div>
        </Container>
      </section>

      {m.story ? (
        <>
          <Endings endings={m.story.endings} />
          <Story journey={m.story.journey} />
          <Rules rules={m.story.rules} />
        </>
      ) : (
        <section aria-labelledby="what-title" className="border-y border-rule bg-surface py-24 md:py-32">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
              <Head id="what-title" title={t.whatTitle} intro={m.job} />
              <div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {m.skills.map((s) => (
                    <li key={s} className="flex gap-3 rounded-2xl bg-bg p-5 leading-snug ring-1 ring-rule">
                      <CheckIcon aria-hidden weight="bold" className="mt-0.5 size-5 shrink-0 text-accent-text" />
                      {s}
                    </li>
                  ))}
                </ul>
                {m.never && (
                  <p className="mt-6 leading-relaxed text-muted">
                    <span className="font-semibold text-ink">{t.neverTitle}:</span> {m.never}
                  </p>
                )}
              </div>
            </div>
          </Container>
        </section>
      )}

      <Onboarding />
      <Hire member={m} />

      {m.faqs && (
        <section aria-labelledby="faq-title" className="py-24 md:py-32">
          <Container>
            <div className="mx-auto max-w-3xl">
              <Head id="faq-title" title={t.faqTitle} />
              <div className="mt-10">
                <FAQAccordion items={m.faqs} />
              </div>
            </div>
          </Container>
        </section>
      )}

      <AccentCTA title={cta.title} body={cta.body} />
    </>
  );
}
