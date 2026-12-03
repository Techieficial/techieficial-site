import { Suspense } from "react";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { contactPage } from "@/content/pages";
import { siteConfig } from "@/site.config";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/blocks";
import { ContactForm } from "@/components/forms/ContactForm";
import { Button, Container } from "@/components/ui";

export const metadata = pageMetadata({ ...contactPage.seo, path: "/contact" });

/** Plain contact page. Strategy calls are booked only at the end of the interview on /demo (owner decision, Dec 3). */
export default function ContactPage() {
  const { email } = siteConfig.contact;
  return (
    <>
      <PageHero title={contactPage.title} intro={contactPage.intro} crumbs={[{ name: "Contact", path: "/contact" }]} />
      <section className="pb-24">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="rounded-[20px] border border-rule bg-surface p-7">
            <h2 className="mb-6 text-2xl font-bold">{contactPage.formTitle}</h2>
            <Suspense>
              <ContactForm />
            </Suspense>
          </div>
          <div className="grid content-start gap-6">
            <div className="rounded-[20px] border border-rule bg-surface p-7">
              <h2 className="text-lg font-semibold">{contactPage.interviewTitle}</h2>
              <p className="mt-2 text-muted">{contactPage.interviewBody}</p>
              <div className="mt-6">
                <Button href={siteConfig.cta.primary.href}>{siteConfig.cta.primary.label}</Button>
              </div>
            </div>
            <div className="rounded-[20px] border border-rule bg-surface p-7">
              <h2 className="text-lg font-semibold">{contactPage.otherWays}</h2>
              {email && (
                <a href={`mailto:${email}`} className="mt-4 inline-flex items-center gap-3 hover:text-accent-text">
                  <EnvelopeSimpleIcon aria-hidden weight="duotone" className="size-6 text-accent-text" />
                  {email}
                </a>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
