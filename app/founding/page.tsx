import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { foundingPage as f } from "@/content/pages";
import { formatUsd, offerBySlug } from "@/content/pricing";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/blocks";
import { LeadForm } from "@/components/forms/LeadForm";
import { Button, Section, SectionHeader } from "@/components/ui";
import { siteConfig } from "@/site.config";

/** Temporary offer: never indexed (W-T2 6.6). */
export const metadata: Metadata = {
  ...pageMetadata({ ...f.seo, path: "/founding" }),
  robots: { index: false, follow: true },
};

const fill = (t: string, v: Record<string, string | number>) => t.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

/** Founding-client offer. Hidden (404) until the owner approves the discount and sets the real places count. */
export default function FoundingPage() {
  const { approved, placesLeft } = siteConfig.founding;
  if (!approved || placesLeft === undefined) notFound();
  const fo = offerBySlug("ai-front-office");
  if (!fo.setup || !fo.monthly) notFound();
  const v = {
    setup: formatUsd(fo.setup),
    monthly: formatUsd(fo.monthly),
    foundingSetup: formatUsd(f.price.setup),
    foundingMonthly: formatUsd(f.price.monthly),
    months: f.price.months,
    n: placesLeft,
  };
  const open = placesLeft > 0;

  return (
    <>
      <PageHero title={f.title} intro={f.intro} crumbs={[{ name: f.crumb, path: "/founding" }]}>
        {open ? (
          <>
            <Button href="#apply" size="lg">
              {f.button}
            </Button>
            <p className="mt-4 text-sm text-muted">{f.underButton}</p>
          </>
        ) : (
          <>
            <p className="max-w-[60ch] text-[length:var(--text-lead)]">{f.full}</p>
            <Button href="/offers/ai-front-office" size="lg" className="mt-6">
              {f.fullLink}
            </Button>
          </>
        )}
      </PageHero>

      <Section className="!pt-4" labelledBy="get-title">
        <p className="mb-12 max-w-[65ch] text-[length:var(--text-lead)] leading-relaxed text-muted">{f.body}</p>
        <div className="grid gap-10 md:grid-cols-2">
          {[
            { id: "get-title", title: f.getTitle, items: f.get.map((t) => fill(t, v)) },
            { id: "ask-title", title: f.askTitle, items: f.ask },
          ].map((col) => (
            <div key={col.id}>
              <h2 id={col.id} className="text-[length:var(--text-h3)] font-bold tracking-[-0.02em]">
                {col.title}
              </h2>
              <ul className="mt-5 grid gap-3">
                {col.items.map((t) => (
                  <li key={t} className="flex gap-3">
                    <CheckIcon weight="bold" aria-hidden className="mt-1 size-5 shrink-0 text-accent-text" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="raised" labelledBy="terms-title">
        <SectionHeader id="terms-title" title={f.terms.title} />
        <dl className="grid gap-x-10 gap-y-6 rounded-[20px] border border-rule bg-bg p-7 md:grid-cols-2">
          <div>
            <dt className="text-sm text-muted">{f.terms.regular}</dt>
            <dd className="mt-1 font-semibold">{fill(f.terms.regularLine, v)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{f.terms.founding}</dt>
            <dd className="mt-1 font-semibold">{fill(f.terms.foundingLine, v)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{f.terms.places}</dt>
            <dd className="mt-1 font-semibold">{fill(f.placesLeft, v)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{f.terms.qualifies}</dt>
            <dd className="mt-1">{f.terms.qualifiesBody}</dd>
          </div>
          <div className="md:col-span-2">
            <dt className="text-sm text-muted">{f.terms.agrees}</dt>
            <dd className="mt-1">{f.terms.agreesBody}</dd>
          </div>
          <div className="md:col-span-2 text-sm text-muted">
            {f.terms.usage}
            {f.terms.termsLine && ` ${f.terms.termsLine}`}
          </div>
        </dl>
      </Section>

      {open && (
        <Section id="apply" labelledBy="apply-title">
          <div className="mx-auto max-w-2xl">
            <SectionHeader id="apply-title" title={f.formTitle} />
            <LeadForm source="founding" fields={["name", "company", "siteUrl", "businessType", "staff", "volume", "problem", "phone", "email"]} submitLabel={f.button} />
          </div>
        </Section>
      )}
    </>
  );
}
