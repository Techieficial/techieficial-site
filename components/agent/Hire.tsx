import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { team, teamPage, teamUrl, type TeamMember } from "@/content/team";
import { offerBySlug } from "@/content/pricing";
import { PricingCard } from "@/components/blocks";
import { ContentIcon } from "@/components/icons";
import { Container } from "@/components/ui";
import { Head } from "./parts";

/** How to hire: the whole team on the left with this employee marked, the offer and its price on the right. */
export function Hire({ member }: { member: TeamMember }) {
  const h = teamPage.profile.hire;
  const offers = member.hire.offers.map(offerBySlug);
  return (
    <section aria-labelledby="hire-title" className="border-y border-rule bg-surface py-24 md:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <Head id="hire-title" title={h.title} intro={member.hire.text} />
            <ul className="mt-10 grid gap-3">
              {team.map((m) => {
                const here = m.slug === member.slug;
                const inner = (
                  <>
                    <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${here ? "bg-accent text-on-accent" : "bg-surface-2 text-accent-text ring-1 ring-rule"}`}>
                      <ContentIcon name={m.icon} weight="light" className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display font-semibold">{m.name}</span>
                      <span className="block text-[15px] leading-snug text-muted">{m.line}</span>
                    </span>
                    {here ? (
                      <span className="shrink-0 rounded-full bg-accent/15 px-3 py-1 text-[13px] font-medium ring-1 ring-accent/50">{h.here}</span>
                    ) : (
                      <ArrowRightIcon aria-hidden className="size-5 shrink-0 text-muted transition-transform duration-300 ease-out-expo group-hover:translate-x-1 group-hover:text-ink" />
                    )}
                  </>
                );
                return (
                  <li key={m.slug}>
                    {here ? (
                      <div className="flex items-center gap-4 rounded-2xl bg-bg p-4 ring-1 ring-accent/60">{inner}</div>
                    ) : (
                      <Link href={teamUrl(m.slug)} className="group flex items-center gap-4 rounded-2xl bg-bg p-4 ring-1 ring-rule transition-shadow duration-300 hover:ring-accent/60">
                        {inner}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="grid content-start gap-5">
            {offers.map((offer) => (
              <div key={offer.slug}>
                <PricingCard offer={offer} />
                <p className="mt-3 px-1 text-sm">
                  <Link href={`/offers/${offer.slug}`} className="font-medium text-accent-text underline decoration-1 underline-offset-4 hover:decoration-2">
                    {h.offerLink.replace("{offer}", offer.name)}
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
