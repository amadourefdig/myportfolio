import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/public/SectionHeading";
import { ExperienceTimeline } from "@/components/public/ExperienceTimeline";
import type { Locale, SiteMessages } from "@/lib/messages";
import { getPublishedExperiences } from "@/lib/experience-queries";

export async function ExperienceSection({
  copy,
  locale,
}: {
  copy: SiteMessages["experience"];
  locale: Locale;
}) {
  const experiences = await getPublishedExperiences(locale);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 bg-page py-16 text-foreground md:py-20 lg:py-24"
    >
      <Container className="grid gap-8">
        <SectionHeading id="experience-heading" eyebrow={copy.eyebrow} heading={copy.heading} />
        {experiences.length === 0 ? (
          <p
            data-scroll-reveal
            className="glass-surface max-w-prose rounded-2xl p-6 text-muted md:p-8"
          >
            {copy.emptyState}
          </p>
        ) : (
          <ExperienceTimeline copy={copy} experiences={experiences} locale={locale} />
        )}
      </Container>
    </section>
  );
}
