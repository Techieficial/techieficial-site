import { siteConfig } from "@/site.config";
import { Button, Container } from "@/components/ui";

/** The closing call to action on AI employee pages: one solid block of the brand colour. */
export function AccentCTA({ title, body }: { title: string; body: string }) {
  return (
    <section aria-labelledby="cta-title" className="py-20 md:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-accent px-6 py-16 text-center text-on-accent md:px-16 md:py-24">
          <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[30rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--on-accent)_16%,transparent),transparent)]" />
          <h2 id="cta-title" className="relative mx-auto max-w-[24ch] font-display text-[length:var(--text-h2)] font-bold leading-[1.05] tracking-[-0.03em]">
            {title.split(/(?<=[.?!])\s+/).map((sentence) => (
              <span key={sentence} className="md:block">
                {sentence}{" "}
              </span>
            ))}
          </h2>
          <p className="relative mx-auto mt-5 max-w-[46ch] text-[length:var(--text-lead)] leading-relaxed">{body}</p>
          <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={siteConfig.cta.primary.href} size="lg" variant="inverse">
              {siteConfig.cta.primary.label}
            </Button>{" "}
            <Button href={siteConfig.cta.pricing.href} size="lg" variant="inverseOutline" arrow={false}>
              {siteConfig.cta.pricing.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
