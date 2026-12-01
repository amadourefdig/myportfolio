import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/public/SectionHeading";
import { SectionPlaceholder } from "@/components/public/SectionPlaceholder";
import { ProjectCard } from "@/components/public/ProjectCard";
import Link from "next/link";
import type { Locale, SiteMessages } from "@/lib/messages";
import { getPublishedProjects } from "@/lib/project-queries";

export async function ProjectsSection({ copy, locale }: { copy: SiteMessages["projects"]; locale: Locale }) {
  const projects = await getPublishedProjects(locale);
  const projectGridClassName = projects.length >= 3
    ? "grid gap-6 md:grid-cols-2 xl:grid-cols-3"
    : projects.length === 2
      ? "grid max-w-5xl gap-6 md:grid-cols-2"
      : "grid max-w-2xl gap-6";
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 bg-surface py-16 text-foreground md:py-20 lg:py-24"
    >
      <Container className="grid gap-8">
        <SectionHeading id="projects-heading" eyebrow={copy.eyebrow} heading={copy.heading} />
        {projects.length === 0 ? <SectionPlaceholder>{copy.emptyState}</SectionPlaceholder> : <ul className={projectGridClassName} data-scroll-reveal-stagger>
          {projects.map((project) => <li key={project.slug} data-scroll-reveal>
            <ProjectCard number={project.number} title={project.title} description={project.shortDescription} image={project.image} technologies={project.technologies} links={project.links} labels={{ demo: copy.demoLabel, code: copy.codeLabel }}>
              <Link href={`/${locale}/projets/${project.slug}`} className="inline-flex min-h-11 items-center rounded-xl border-2 border-link px-4 font-heading text-sm font-semibold text-link hover:bg-link hover:text-on-link">{copy.openProject}</Link>
            </ProjectCard>
          </li>)}
        </ul>}
      </Container>
    </section>
  );
}
