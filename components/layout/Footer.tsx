import Link from "next/link";
import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  TiktokLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/site.config";
import { footer } from "@/content/pages";
import { liveLinks } from "@/lib/nav";
import { LeadForm } from "../forms/LeadForm";
import { CookiePrefsButton } from "../consent/Consent";
import { Container } from "../ui";
import { Logo } from "./Logo";

const socialIcons = {
  YouTube: YoutubeLogoIcon,
  Facebook: FacebookLogoIcon,
  TikTok: TiktokLogoIcon,
  Instagram: InstagramLogoIcon,
  LinkedIn: LinkedinLogoIcon,
} as const;

export function Footer() {
  const email = siteConfig.contact.email;
  // v3 columns; links to pages that are not built yet are left out, and empty columns are hidden.
  const columns = footer.columns.map((c) => ({ title: c.title, links: liveLinks(c.links) })).filter((c) => c.links.length);

  return (
    <footer className="border-t border-rule bg-surface/40 pb-28 pt-16 lg:pb-10">
      <Container>
        <div className="grid gap-10 border-b border-rule pb-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Logo />
            <p className="mt-4 max-w-[40ch] leading-relaxed text-muted">{footer.bottomLine}</p>
            <dl className="mt-5 grid gap-1 text-[15px]">
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-muted">{footer.emailLabel}:</dt>{" "}
                <dd>
                  <a href={`mailto:${email}`} className="underline-offset-4 hover:text-accent-text hover:underline">
                    {email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-muted">{footer.supportLabel}:</dt>{" "}
                <dd>
                  <a href={`mailto:${siteConfig.contact.supportEmail}`} className="underline-offset-4 hover:text-accent-text hover:underline">
                    {siteConfig.contact.supportEmail}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="lg:justify-self-end">
            <p className="font-display text-lg font-semibold">{footer.newsletter.title}</p>
            <div className="mt-4">
              <LeadForm source="newsletter" fields={["email"]} compact submitLabel={footer.newsletter.button} event="newsletter_signup" successMessage={footer.newsletter.success} />
            </div>
            {siteConfig.socials.length > 0 && (
              <ul className="mt-6 flex gap-2.5">
                {siteConfig.socials.map((s) => {
                  const Icon = socialIcons[s.label as keyof typeof socialIcons];
                  return (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label={`Techieficial on ${s.label} (opens in a new tab)`}
                        title={s.label}
                        className="flex size-9 items-center justify-center rounded-full bg-surface-2 text-ink ring-1 ring-rule transition-colors hover:bg-accent hover:text-on-accent hover:ring-accent"
                      >
                        {Icon ? <Icon size={18} weight="fill" aria-hidden /> : <span className="text-xs">{s.label}</span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 py-12 md:grid-cols-3 lg:grid-cols-6">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-[15px] font-semibold">{col.title}</h3>
              <ul className="mt-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-9 items-center text-[15px] text-muted transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-4 border-t border-rule pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. {footer.rights}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footer.legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookiePrefsButton label={footer.cookiePrefs} />
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
