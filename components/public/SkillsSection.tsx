import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/public/SectionHeading";
import { SectionPlaceholder } from "@/components/public/SectionPlaceholder";
import type { Locale, SiteMessages } from "@/lib/messages";
import { getPublishedSkills } from "@/lib/skill-queries";
import { SkillGroups } from "@/components/public/SkillGroups";

export async function SkillsSection({ copy, locale }: { copy: SiteMessages["skills"]; locale: Locale }) {
  const skills = await getPublishedSkills(locale);
  const groupedSkills = new Map<string, typeof skills>();
  for (const skill of skills) groupedSkills.set(skill.category, [...(groupedSkills.get(skill.category) ?? []), skill]);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 bg-page py-16 text-foreground md:py-20 lg:py-24"
    >
      <Container className="grid gap-8 xl:grid-cols-[0.8fr_1.2fr] xl:items-start xl:gap-16">
        <SectionHeading id="skills-heading" eyebrow={copy.eyebrow} heading={copy.heading} />
        {skills.length === 0
          ? <SectionPlaceholder>{copy.emptyState}</SectionPlaceholder>
          : <SkillGroups groups={[...groupedSkills.entries()]} copy={copy} />}
      </Container>
    </section>
  );
}
