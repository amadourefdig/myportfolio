import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/public/SectionHeading";
import { SectionPlaceholder } from "@/components/public/SectionPlaceholder";
import { BarChart3, Camera, Lightbulb, Megaphone, Palette, PenTool, Sparkles, type LucideIcon } from "lucide-react";
import type { Locale, SiteMessages } from "@/lib/messages";
import { getPublishedSkills } from "@/lib/skill-queries";

const skillIcons: Record<string, LucideIcon> = { Palette, Megaphone, PenTool, BarChart3, Camera, Lightbulb };

export async function SkillsSection({ copy, locale }: { copy: SiteMessages["skills"]; locale: Locale }) {
  const skills = await getPublishedSkills(locale);
  const groupedSkills = new Map<string, typeof skills>();
  for (const skill of skills) groupedSkills.set(skill.category, [...(groupedSkills.get(skill.category) ?? []), skill]);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 bg-page py-16 text-foreground lg:py-24"
    >
      <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
        <SectionHeading id="skills-heading" eyebrow={copy.eyebrow} heading={copy.heading} />
        {skills.length === 0 ? <SectionPlaceholder>{copy.emptyState}</SectionPlaceholder> : <div className="grid gap-5 sm:grid-cols-2">
          {[...groupedSkills.entries()].map(([category, categorySkills]) => (
            <article key={category} className="glass-surface rounded-2xl p-5 md:p-6">
              <h3 className="font-heading text-xl font-semibold text-foreground">{category}</h3>
              <ul className="mt-4 grid gap-3">
                {categorySkills.map((skill) => {
                  const Icon = skill.icon ? skillIcons[skill.icon] ?? Sparkles : Sparkles;
                  const level = skill.level;
                  return <li key={skill.id} className="flex items-start gap-3 rounded-xl bg-page/70 p-3">
                    <span aria-hidden="true" className="mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-link/10 text-link"><Icon className="size-5" /></span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-foreground">{skill.name}</p>
                      {level !== null && <div role="img" aria-label={`${copy.levelLabel} ${level}/5`} className="mt-2 flex gap-1.5">
                        {Array.from({ length: 5 }, (_, index) => <span key={index} aria-hidden="true" className={`h-1.5 flex-1 rounded-full ${index < level ? 'bg-link' : 'bg-foreground/10'}`} />)}
                      </div>}
                    </div>
                  </li>
                })}
              </ul>
            </article>
          ))}
        </div>}
      </Container>
    </section>
  );
}
