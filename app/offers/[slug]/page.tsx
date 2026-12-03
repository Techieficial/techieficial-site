import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightIcon, CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { isPreviewBuild, siteConfig, telHref } from "@/site.config";
import { offersPage, productBySlug, productPages, type ProductPage } from "@/content/offers";
import { pricingPage } from "@/content/pages";
import { team, teamUrl } from "@/content/team";
import { fillPrices, formatUsd, offerBySlug, priceParts, pricesFinal } from "@/content/pricing";
import { pageMetadata, serviceLd } from "@/lib/seo";
import { Breadcrumbs, FAQAccordion } from "@/components/blocks";
import { ContentIcon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { Button, buttonClass, Container } from "@/components/ui";
import { AccentCTA } from "@/components/agent/AccentCTA";
import { Endings } from "@/components/agent/Endings";
import { LockScreen } from "@/components/agent/LockScreen";
import { Onboarding } from "@/components/agent/Onboarding";
import { Bezel, Head } from "@/components/agent/parts";

export const dynamicParams = false;

export function generateStaticParams() {
  return productPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/offers/[slug]">): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return {};
  return pageMetadata({ ...p.seo, path: `/offers/${p.slug}` });
}

const sectionPad = "py-24 md:py-32";

/** The price, its notes and the buy or interview buttons. */
function PricePanel({ p }: { p: ProductPage }) {
  const o = offerBySlug(p.slug);
  const t = offersPage.product;
  const price = priceParts(o);
  const phone = siteConfig.contact.demoPhone;
  const checkoutOpen = o.path === "checkout" && siteConfig.checkoutLive && o.paymentLink;
  return (
    <Bezel>
      <div className="p-6 md:p-8">
        <p className="text-sm font-medium text-muted">
          {t.priceTitle}: <span className="text-ink">{o.name}</span>
        </p>
        <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-4">
          {price.setup && (
            <div>
              <dt className="text-sm text-muted">{pricingPage.setup}</dt>
              <dd className="font-display text-4xl font-bold tracking-[-0.02em]">{price.setup}</dd>
            </div>
          )}
          {price.monthly && (
            <div>
              <dt className="text-sm text-muted">{pricingPage.monthly}</dt>
              <dd className="font-display text-4xl font-bold tracking-[-0.02em]">
                {price.monthly}
                {o.monthlyNote && " "}
                {o.monthlyNote && <span className="block text-sm font-normal tracking-normal text-muted">{o.monthlyNote}</span>}
              </dd>
            </div>
          )}
          {price.oneTime && (
            <div>
              <dt className="text-sm text-muted">{pricingPage.oneTimeLabel}</dt>
              <dd className="font-display text-4xl font-bold tracking-[-0.02em]">
                {o.compareAtPrice !== undefined && <s className="mr-2 text-lg font-normal text-muted">{formatUsd(o.compareAtPrice)}</s>}
                {price.oneTime}
              </dd>
            </div>
          )}
        </dl>
        <ul className="mt-4 space-y-1 text-sm text-muted">
          {p.priceNotes.map((n) => (
            <li key={n}>{fillPrices(n, o)}</li>
          ))}
        </ul>
        {o.limitedOffer && <p className="mt-3 text-sm font-medium text-accent-text">{o.limitedOffer}</p>}
        {o.draft && !pricesFinal && isPreviewBuild && (
          <p className="mt-3 inline-flex w-fit rounded-full border border-dashed border-rule px-2.5 py-0.5 text-xs text-muted">{pricingPage.draftNote}</p>
        )}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {o.path === "call" ? (
            <Button href={`${siteConfig.cta.primary.href}?package=${encodeURIComponent(o.name)}`} size="lg">
              {siteConfig.cta.primary.label}
            </Button>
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
    </Bezel>
  );
}

/** Offer page (Page System v4): the hero phone, two endings, the AI team, price and timeline, onboarding, FAQ, CTA. */
export default async function ProductPage({ params }: PageProps<"/offers/[slug]">) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const o = offerBySlug(p.slug);
  const t = offersPage.product;
  const url = `/offers/${p.slug}`;
  const members = (p.team ?? []).map((slug) => team.find((m) => m.slug === slug)!).filter(Boolean);
  const solo = members.length === 1 ? members[0] : undefined;
  const phone = p.phone ?? solo?.phone;
  const endings = p.endings ?? solo?.story?.endings;
  const cta = p.cta ?? { title: t.ctaTitle, body: t.ctaBody };

  return (
    <>
      <JsonLd data={serviceLd({ name: o.name, description: p.seo.description, url })} />

      <section className="section relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[640px] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
        <Container className="relative">
          <Breadcrumbs items={[{ name: offersPage.ladderTitle, path: "/offers" }, { name: o.name, path: url }]} />
          <div className={`mt-8 grid items-center gap-14 ${phone ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]"}`}>
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface-2 px-3.5 py-1.5 text-sm font-medium">
                <span aria-hidden className="live-ping size-2 rounded-full bg-brand-cyan" />
                {o.name}
              </p>
              <h1 className="mt-6 max-w-[18ch] font-display text-[clamp(2.5rem,1.5rem+3.3vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.035em]">{p.h1}</h1>
              <p className="mt-6 max-w-[56ch] text-[length:var(--text-lead)] leading-relaxed text-muted">{p.sub}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href={`${siteConfig.cta.primary.href}?package=${encodeURIComponent(o.name)}`} size="lg">
                  {siteConfig.cta.primary.label}
                </Button>{" "}
                <Button href="#price-title" size="lg" variant="secondary" arrow={false}>
                  {siteConfig.cta.pricing.label}
                </Button>
              </div>
            </div>
            {phone ? <LockScreen phone={phone} agentName={solo?.name ?? o.name} /> : <PricePanel p={p} />}
          </div>
        </Container>
      </section>

      {endings && <Endings endings={endings} />}

      <section aria-labelledby="get-title" className={`bg-grid border-y border-rule bg-surface ${sectionPad}`}>
        <Container>
          {members.length > 0 ? (
            <>
              <Head id="get-title" title={members.length > 1 ? t.teamTitle : t.getTitle} intro={t.teamIntro} />
              <ul className={`mt-12 grid gap-4 ${members.length > 1 ? "md:grid-cols-2" : ""}`}>
                {members.map((m) => (
                  <li key={m.slug}>
                    <Link href={teamUrl(m.slug)} className="group flex h-full gap-5 rounded-[1.5rem] bg-bg p-6 ring-1 ring-rule transition-colors hover:ring-accent md:p-8">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-on-accent">
                        <ContentIcon name={m.icon} weight="light" className="size-6" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-xl font-semibold">{m.name}</span>
                        <span className="mt-1.5 block leading-relaxed text-muted">{m.line}</span>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text">
                          {t.seeHow}
                          <ArrowRightIcon aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              {(() => {
                const names = new Set(members.map((m) => m.name));
                const rest = p.whatYouGet.filter((w) => !(w.title && names.has(w.title)));
                return rest.length > 0 ? (
                  <div className="mt-14">
                    <h3 className="font-display text-xl font-semibold">{t.alsoTitle}</h3>
                    <ul className="mt-5 grid gap-x-10 gap-y-4 md:grid-cols-2">
                      {rest.map((w) => (
                        <li key={w.title ?? w.body} className="flex gap-3">
                          <CheckIcon weight="bold" aria-hidden className="mt-1 size-5 shrink-0 text-brand-cyan" />
                          <span>
                            {w.title && <span className="font-semibold">{w.title}. </span>}
                            <span className="text-muted">{w.body}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null;
              })()}
            </>
          ) : (
            <>
              <Head id="get-title" title={t.getTitle} intro={p.whoFor} />
              <ul className="mt-12 grid gap-x-10 gap-y-5 md:grid-cols-2">
                {p.whatYouGet.map((w) => (
                  <li key={w.title ?? w.body} className="flex gap-3">
                    <CheckIcon weight="bold" aria-hidden className="mt-1 size-5 shrink-0 text-brand-cyan" />
                    <span>
                      {w.title && <span className="block font-semibold">{w.title}</span>}
                      <span className={w.title ? "mt-1 block text-muted" : ""}>{w.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
          {p.extra?.map((e) => (
            <div key={e.title} className="mt-14">
              <h3 className="font-display text-xl font-semibold">{e.title}</h3>
              {e.text && <p className="mt-3 max-w-[62ch] leading-relaxed text-muted">{e.text}</p>}
              {e.items && (
                <ul className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                  {e.items.map((it) => (
                    <li key={it.body} className="flex gap-2.5">
                      <CheckIcon weight="bold" aria-hidden className="mt-1 size-4 shrink-0 text-brand-cyan" />
                      {it.body}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Container>
      </section>

      <section aria-labelledby="price-title" className={sectionPad}>
        <Container>
          <Head id="price-title" title={t.priceSectionTitle} intro={members.length > 0 ? p.whoFor : undefined} />
          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
            <PricePanel p={p} />
            <dl className="grid content-start gap-8">
              {p.timeline && (
                <div>
                  <dt className="font-display text-xl font-semibold">{t.timelineTitle}</dt>
                  <dd className="mt-2 leading-relaxed text-muted">{p.timeline}</dd>
                </div>
              )}
              {p.monthlyCovers && (
                <div>
                  <dt className="font-display text-xl font-semibold">{t.monthlyTitle}</dt>
                  <dd className="mt-2 leading-relaxed text-muted">{p.monthlyCovers}</dd>
                </div>
              )}
            </dl>
          </div>
        </Container>
      </section>

      {members.length > 0 && <Onboarding />}

      {p.faqs && (
        <section aria-labelledby="faq-title" className={`border-t border-rule ${sectionPad}`}>
          <Container className="mx-auto max-w-3xl">
            <Head id="faq-title" title={t.faqTitle} />
            <div className="mt-10">
              <FAQAccordion items={p.faqs.map((f) => ({ q: f.q, a: fillPrices(f.a, o) }))} />
            </div>
          </Container>
        </section>
      )}

      <AccentCTA title={cta.title} body={cta.body} />
    </>
  );
}
