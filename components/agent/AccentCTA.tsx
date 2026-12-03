import { CTABand } from "@/components/blocks";

/** The closing call to action on AI team, offer and industry pages: the dark card with the violet glow. */
export function AccentCTA({ title, body }: { title: string; body: string }) {
  return <CTABand id="cta" title={title} body={body} />;
}
