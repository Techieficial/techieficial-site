import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { accentText, type ServiceSlug } from "@/site.config";
import { servicesHub } from "@/content/pages";
import { featuredOffers } from "@/content/pricing";
import { getServicePages, serviceBySlug } from "@/lib/content";
import { pageMetadata, serviceListLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { CTABand, PageHero, PricingCard, ServiceCard } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { Button, Section, SectionHeader } from "@/components/ui";
import { home } from "@/content/home";

export const metadata = pageMetadata({ ...servicesHub.seo, path: "/services" });

export default function ServicesHubPage() {
  const services = getServicePages();
  return (
    <>
      <JsonLd data={serviceListLd(servicesHub.title, "/services", getServicePages().map((s) => ({ name: s.name, description: s.outcome, url: s.url })))} />
      <PageHero title={servicesHub.title} intro={servicesHub.intro} crumbs={[{ name: "Services", path: "/services" }]} />

      <Section className="!pt-4" labelledBy="all-services">
        <h2 id="all-services" className="sr-only">
          {servicesHub.title}
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.05} className={i === services.length - 1 && services.length % 2 ? "md:col-span-2" : ""}>
              <ServiceCard service={s} size="lg" />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="raised" labelledBy="connect-title">
        <SectionHeader id="connect-title" title={servicesHub.connectTitle} />
        <ol className="grid gap-4 md:grid-cols-2">
          {servicesHub.connect.map((c) => {
            const from = serviceBySlug(c.from as ServiceSlug);
            const to = serviceBySlug(c.to as ServiceSlug);
            return (
              <li key={c.label} className="fx-card rounded-2xl border border-rule bg-bg p-6">
                <p className="flex flex-wrap items-center gap-2 font-display text-lg font-semibold">
                  <span style={{ color: accentText }}>{from.navName}</span>{" "}
                  <ArrowRightIcon aria-hidden className="size-5 text-muted" />
                  <span className="sr-only">{servicesHub.feeds}</span>{" "}
                  <span style={{ color: accentText }}>{to.navName}</span>
                </p>
                <p className="mt-2 leading-relaxed text-muted">{c.label}</p>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section labelledBy="pairs-title">
        <div className="flex flex-col gap-6 rounded-[28px] border border-rule bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <h2 id="pairs-title" className="text-[length:var(--text-h3)] font-bold md:text-3xl">
              {servicesHub.pairsTitle}
            </h2>
            <p className="mt-3 max-w-[56ch] text-muted">{servicesHub.pairsBody}</p>
          </div>
          <Button href="/ai-team" arrow={false}>
            {servicesHub.pairsLink}
          </Button>
        </div>
      </Section>

      <Section tone="raised" labelledBy="packages-title">
        <SectionHeader id="packages-title" title={servicesHub.packagesTitle} intro={home.packages.intro} />
        <div className="grid gap-5 pt-3 md:grid-cols-3">
          {featuredOffers.map((o) => (
            <PricingCard key={o.slug} offer={o} />
          ))}
        </div>
      </Section>

      <CTABand title={home.finalCta.title} body={home.finalCta.body} />
    </>
  );
}
