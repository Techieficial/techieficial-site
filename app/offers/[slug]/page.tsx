import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isPreviewBuild, siteConfig, telHref } from "@/site.config";
import { offersPage, productBySlug, productPages, type ProductPage } from "@/content/offers";
import { pricingPage, ui } from "@/content/pages";
import { fillPrices, formatUsd, offerBySlug, priceParts, pricesFinal } from "@/content/pricing";
import { pageMetadata, serviceLd } from "@/lib/seo";
import { CTABand, FAQAccordion, PageHero } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { Button, buttonClass, Section } from "@/components/ui";
import { ModuleCard, type ModuleRow } from "@/components/ui/ModuleCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return productPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/offers/[slug]">): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return {};
  return pageMetadata({ ...p.seo, path: `/offers/${p.slug}` });
}

/**
 * Maps the existing "What you get", timeline, monthly and extra blocks into numbered module rows.
 * Text is used as written. Titled items become one row each; a plain list becomes one checklist row.
 */
function moduleRows(p: ProductPage, offerName: string): ModuleRow[] {
  const t = offersPage.product;
  const demo = { href: "/demo", label: ui.seeHowItWorks };
  const titled = p.whatYouGet.some((w) => w.title);
  const rows: ModuleRow[] = titled
    ? p.whatYouGet.map((w) => ({ title: w.title ?? w.body, description: w.title ? w.body : undefined }))
    : [{ title: offerName, checklist: p.whatYouGet.map((w) => w.body), link: demo }];
  if (p.timeline) rows.push({ title: t.timelineTitle, description: p.timeline });
  if (p.monthlyCovers) rows.push({ title: t.monthlyTitle, description: p.monthlyCovers });
  for (const e of p.extra ?? []) rows.push({ title: e.title, description: e.text, checklist: e.items?.map((i) => i.body) });
  return rows;
}

/** Product page template (docs/SITE_CONTENT_V3.md 2.5). Empty sections are left out. */
export default async function ProductPage({ params }: PageProps<"/offers/[slug]">) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const o = offerBySlug(p.slug);
  const t = offersPage.product;
  const price = priceParts(o);
  const phone = siteConfig.contact.demoPhone;
  const checkoutOpen = o.path === "checkout" && siteConfig.checkoutLive && o.paymentLink;
  const url = `/offers/${p.slug}`;

  return (
    <>
      <JsonLd data={serviceLd({ name: o.name, description: p.seo.description, url })} />
      <PageHero title={p.h1} intro={p.sub} crumbs={[{ name: offersPage.ladderTitle, path: "/offers" }, { name: o.name, path: url }]}>
        <div className="max-w-xl rounded-[20px] border border-rule bg-surface p-6">
          <p className="text-sm font-medium text-muted">
            {t.priceTitle}: <span className="text-ink">{o.name}</span>
          </p>
          <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
            {price.setup && (
              <div>
                <dt className="text-sm text-muted">{pricingPage.setup}</dt>
                <dd className="font-display text-3xl font-bold">{price.setup}</dd>
              </div>
            )}
            {price.monthly && (
              <div>
                <dt className="text-sm text-muted">{pricingPage.monthly}</dt>
                <dd className="font-display text-3xl font-bold">
                  {price.monthly}
                  {o.monthlyNote && " "}
                  {o.monthlyNote && <span className="block text-sm font-normal text-muted">{o.monthlyNote}</span>}
                </dd>
              </div>
            )}
            {price.oneTime && (
              <div>
                <dt className="text-sm text-muted">{pricingPage.oneTimeLabel}</dt>
                <dd className="font-display text-3xl font-bold">
                  {o.compareAtPrice !== undefined && <s className="mr-2 text-lg font-normal text-muted">{formatUsd(o.compareAtPrice)}</s>}
                  {price.oneTime}
                </dd>
              </div>
            )}
          </dl>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {p.priceNotes.map((n) => (
              <li key={n}>{fillPrices(n, o)}</li>
            ))}
          </ul>
          {o.limitedOffer && <p className="mt-3 text-sm font-medium text-accent-text">{o.limitedOffer}</p>}
          {o.draft && !pricesFinal && isPreviewBuild && (
            <p className="mt-3 inline-flex w-fit rounded-full border border-dashed border-rule px-2.5 py-0.5 text-xs text-muted">{pricingPage.draftNote}</p>
          )}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {o.path === "call" ? (
              <>
                <Button href={`${siteConfig.cta.primary.href}?package=${encodeURIComponent(o.name)}`} size="lg">
                  {siteConfig.cta.primary.label}
                </Button>
              </>
            ) : (
              <>
                {checkoutOpen ? (
                  <Button href={o.paymentLink!} size="lg">
                    {o.checkoutLabel}
                  </Button>
                ) : (
                  <span aria-disabled="true" className={buttonClass("secondary", "lg", "cursor-not-allowed opacity-70")}>
                    {pricingPage.checkoutSoon}
                  </span>
                )}{" "}
                {phone && p.slug === "ai-receptionist-starter" && (
                  <Button href={telHref(phone)} size="lg" variant="secondary" arrow={false} data-event="demo_call_started">
                    {t.callFirst}
                  </Button>
                )}
              </>
            )}
          </div>
        </div>
      </PageHero>

      {p.whoFor && (
        <Section className="!pt-4" labelledBy="who-title">
          <h2 id="who-title" className="text-[length:var(--text-h3)] font-bold md:text-3xl">
            {t.whoForTitle}
          </h2>
          <p className="mt-4 max-w-[62ch] text-[length:var(--text-lead)] leading-relaxed text-muted">{p.whoFor}</p>
        </Section>
      )}

      <Section tone="grid" labelledBy="get-title">
        <ModuleCard titleId="get-title" eyebrow={offersPage.ladderTitle} title={t.getTitle} rows={moduleRows(p, o.name)} />
      </Section>

      {p.faqs && (
        <Section tone="raised" labelledBy="ofaq-title">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <h2 id="ofaq-title" className="text-[length:var(--text-h2)] font-bold leading-[1.05] tracking-[-0.03em]">
              {t.faqTitle}
            </h2>
            <FAQAccordion items={p.faqs.map((f) => ({ q: f.q, a: fillPrices(f.a, o) }))} />
          </div>
        </Section>
      )}

      <CTABand title={t.ctaTitle} />
    </>
  );
}
