import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/public/SectionHeading";
import { SectionPlaceholder } from "@/components/public/SectionPlaceholder";
import type { SiteMessages } from "@/lib/messages";

export function ExperienceSection({ copy }: { copy: SiteMessages["experience"] }) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 bg-page py-16 text-foreground lg:py-24"
    >
      <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
        <SectionHeading id="experience-heading" eyebrow={copy.eyebrow} heading={copy.heading} />
        <SectionPlaceholder>{copy.emptyState}</SectionPlaceholder>
      </Container>
    </section>
  );
}
