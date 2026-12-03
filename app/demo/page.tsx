import { Suspense } from "react";
import { demoPage } from "@/content/pages";
import { interviewPage } from "@/content/interview";
import { gallery, galleryCategories } from "@/content/gallery";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/blocks";
import { Gallery } from "@/components/VideoTile";
import { Container, Section, SectionHeader } from "@/components/ui";
import { InterviewWithSelection } from "./InterviewWithSelection";

export const metadata = pageMetadata({ ...interviewPage.seo, path: "/demo" });

/**
 * Demo Lab: "Interview the AI team" (owner decision, Dec 3, 2026). Every buying button on the site comes here.
 * Details, talk to the AI, a few questions, then the strategy-call calendar for qualified leads only.
 */
export default function DemoPage() {
  return (
    <>
      <PageHero title={interviewPage.title} intro={interviewPage.intro} crumbs={[{ name: "Demo Lab", path: "/demo" }]} />
      <section className="pb-24" aria-label={interviewPage.stepsLabel}>
        <Container>
          <Suspense>
            <InterviewWithSelection />
          </Suspense>
        </Container>
      </section>
      {gallery.length > 0 && (
        <Section tone="raised" labelledBy="gallery-title">
          <SectionHeader id="gallery-title" title={demoPage.galleryTitle} />
          <Gallery items={gallery} categories={galleryCategories} allLabel={demoPage.galleryAll} />
        </Section>
      )}
    </>
  );
}
