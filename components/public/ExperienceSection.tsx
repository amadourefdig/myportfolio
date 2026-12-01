import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/public/SectionHeading";
import type { SiteMessages } from "@/lib/messages";
import type { Locale } from "@/lib/messages";
import { getPublishedExperiences } from "@/lib/experience-queries";

export async function ExperienceSection({ copy, locale }: { copy: SiteMessages["experience"]; locale: Locale }) {
  const experiences = await getPublishedExperiences(locale)
  const dateFormatter = new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
  const formatDate = (date: string) => dateFormatter.format(new Date(`${date}T00:00:00Z`))
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 bg-page py-16 text-foreground md:py-20 lg:py-24"
    >
      <Container className="grid gap-8 xl:grid-cols-[0.8fr_1.2fr] xl:items-start xl:gap-16">
        <SectionHeading id="experience-heading" eyebrow={copy.eyebrow} heading={copy.heading} />
        {experiences.length === 0 ? <p data-scroll-reveal className="glass-surface max-w-prose rounded-2xl p-6 text-muted md:p-8">{copy.emptyState}</p> : <ol className="grid gap-4" data-scroll-reveal-stagger>
          {experiences.map((item) => <li key={item.id} data-scroll-reveal className="glass-surface relative rounded-2xl p-5 pl-7 before:absolute before:bottom-6 before:left-0 before:top-6 before:w-1 before:rounded-r-full before:bg-link md:p-7 md:pl-9">
            <p className="font-heading text-xs font-semibold uppercase tracking-micro-label text-link">{item.type === 'formation' ? copy.educationLabel : copy.workLabel}</p>
            <h3 className="mt-2 text-xl font-bold text-foreground">{item.title}</h3>
            <p className="mt-1 font-semibold text-muted">{item.organization}</p>
            <p className="mt-2 text-sm text-muted">{formatDate(item.startDate)} — {item.endDate ? formatDate(item.endDate) : copy.currentLabel}</p>
            <p className="mt-4 max-w-prose whitespace-pre-line leading-relaxed text-foreground/85">{item.description}</p>
          </li>)}
        </ol>}
      </Container>
    </section>
  );
}
