import { CheckCircleIcon, PhoneCallIcon, ClockIcon, UserIcon } from "@phosphor-icons/react/dist/ssr";
import { siteConfig, telHref, formatPhone } from "@/site.config";
import { insidePage } from "@/content/tools";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { Button, Section, SectionHeader } from "@/components/ui";

export const metadata = pageMetadata({ ...insidePage.seo, path: "/inside" });

/**
 * Inside Techieficial (docs/SITE_CONTENT_V3.md 2.7): proof that we run on the AI team we sell.
 * Only items that are live are shown as live; anything pending is labelled as such. Stats render only
 * when real CRM numbers are filled in content/tools.ts.
 */
export default function InsidePage() {
  const phone = siteConfig.contact.mainPhone;
  const c = insidePage.callNow;
  const items = [...insidePage.live, ...(siteConfig.contact.demoPhone ? [insidePage.demoLine] : [])];

  return (
    <>
      <PageHero title={insidePage.title} intro={insidePage.intro} crumbs={[{ name: "Inside", path: "/inside" }]} />

      {/* 1. Call our front desk */}
      {phone && (
        <Section className="!pt-0" labelledBy="call-now-title">
          <div className="relative overflow-hidden rounded-[28px] border border-rule bg-surface p-8 md:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-medium text-accent-text">
                  <span aria-hidden className="relative flex size-2.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
                  </span>
                  {c.eyebrow}
                </p>
                <h2 id="call-now-title" className="mt-4 text-[length:var(--text-h2)] font-bold leading-[1.05] tracking-[-0.03em]">
                  {c.title}
                </h2>
                <p className="mt-4 max-w-[52ch] text-[length:var(--text-lead)] text-muted">{c.body}</p>
                <a
                  href={telHref(phone)}
                  data-event="main_line_call_started"
                  className="mt-8 inline-flex items-center gap-4 font-display text-[clamp(2rem,1.4rem+3vw,3.5rem)] font-bold tracking-[-0.02em] text-electric"
                >
                  <PhoneCallIcon aria-hidden weight="duotone" className="size-10 shrink-0 text-accent-text" />
                  {formatPhone(phone)}
                </a>
                <p className="mt-4 text-sm text-muted">{c.note}</p>
              </div>
              <div className="rounded-[20px] border border-rule bg-bg p-6 md:p-7">
                <h3 className="text-lg font-semibold">{c.tryTitle}</h3>
                <ul className="mt-4 space-y-3">
                  {c.tryItems.map((t) => (
                    <li key={t} className="flex gap-3 leading-relaxed text-muted">
                      <CheckCircleIcon aria-hidden weight="duotone" className="mt-0.5 size-5 shrink-0 text-accent-text" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* 2. Agent roster */}
      <Section tone="raised" labelledBy="roster-title">
        <SectionHeader id="roster-title" title={insidePage.rosterTitle} intro={insidePage.rosterIntro} />
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {insidePage.roster.map((a, i) => (
            <li key={a.name}>
              <Reveal delay={i * 0.05} className="h-full">
                <article className="flex h-full flex-col rounded-[20px] border border-rule bg-bg p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold">{a.name}</h3>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                        a.status === "live" ? "border-accent/40 text-accent-text" : "border-rule text-muted"
                      }`}
                    >
                      <span aria-hidden className={`size-1.5 rounded-full ${a.status === "live" ? "bg-accent" : "bg-muted"}`} />
                      {insidePage.statusLabel[a.status]}
                    </span>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted">{a.body}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* 3. One enquiry, start to finish */}
      <Section labelledBy="journey-title">
        <SectionHeader id="journey-title" title={insidePage.journeyTitle} intro={insidePage.journeyIntro} />
        <ol className="relative grid gap-6 md:grid-cols-5 md:gap-4">
          <div aria-hidden className="absolute left-5 top-5 hidden h-px w-[calc(100%-2.5rem)] bg-rule md:block" />
          {insidePage.journey.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal delay={i * 0.08}>
                <div className="flex items-center gap-3 md:block">
                  <span className="relative grid size-10 place-items-center rounded-full bg-electric font-display text-sm font-bold text-on-accent">
                    {i + 1}
                  </span>
                  <p className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text md:mt-4">
                    <ClockIcon aria-hidden className="size-4" />
                    {s.time}
                  </p>
                </div>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* 4. Real numbers, only when we have them */}
      {insidePage.stats.length > 0 && (
        <Section tone="raised" className="!py-14">
          <dl className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            {insidePage.stats.map((s) => (
              <div key={s.label}>
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd className="mt-2 font-display text-4xl font-bold text-electric">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {/* 5. Also running + what humans do */}
      <Section tone="raised" labelledBy="live-title">
        <SectionHeader id="live-title" title={insidePage.liveTitle} />
        <ul className="grid gap-5 md:grid-cols-3">
          {items.map((i) => (
            <li key={i.title} className="rounded-[20px] border border-rule bg-bg p-7">
              <CheckCircleIcon aria-hidden weight="duotone" className="size-7 text-accent-text" />
              <h3 className="mt-4 text-xl font-semibold">{i.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{i.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-4 rounded-[20px] border border-rule bg-bg p-7 md:flex-row md:items-start md:gap-6">
          <UserIcon aria-hidden weight="duotone" className="size-8 shrink-0 text-accent-text" />
          <div>
            <h3 className="text-xl font-semibold">{insidePage.humanTitle}</h3>
            <p className="mt-2 max-w-[70ch] leading-relaxed text-muted">{insidePage.humanBody}</p>
          </div>
        </div>
      </Section>

      {/* 6. Close */}
      <Section labelledBy="inside-close">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="inside-close" className="text-[length:var(--text-h2)] font-bold leading-[1.05] tracking-[-0.03em]">
            {insidePage.closing}
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={siteConfig.cta.demo.href} size="lg">
              {siteConfig.cta.demo.label}
            </Button>{" "}
            <Button href={siteConfig.cta.pricing.href} size="lg" variant="secondary" arrow={false}>
              {siteConfig.cta.pricing.label}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
