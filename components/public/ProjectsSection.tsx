import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/public/SectionHeading";
import { SectionPlaceholder } from "@/components/public/SectionPlaceholder";
import { ProjectCarousel } from "@/components/public/ProjectCarousel";
import { ProjectCard } from "@/components/public/ProjectCard";
import { buttonVariants } from "@/components/ui/Button";
import Link from "next/link";
import type { Locale, SiteMessages } from "@/lib/messages";
import { getPublishedProjects } from "@/lib/project-queries";

export async function ProjectsSection({ copy, locale }: { copy: SiteMessages["projects"]; locale: Locale }) {
  const projects = await getPublishedProjects(locale);
  const [featuredProject, ...secondaryProjects] = projects;
  const hasSecondaryProjects = secondaryProjects.length > 0;
  const hasSingleProject = projects.length === 1;
  const projectCarouselKey = JSON.stringify(projects.map((project) => project.slug));
  const projectListClassName = hasSingleProject
    ? "mx-auto grid w-full max-w-md gap-6"
    : "flex min-w-0 w-full gap-6 px-1 pb-4 motion-reduce:flex-wrap motion-reduce:justify-center";
  const projectItemClassName = hasSingleProject
    ? ""
    : "w-full max-w-md shrink-0";
  const projectList = featuredProject ? (
    <ul className={projectListClassName} data-scroll-reveal-stagger>
      <li key={featuredProject.slug} className={projectItemClassName} data-scroll-reveal>
        <div data-project-carousel-item className="h-full motion-reduce:!transform-none">
          <ProjectCard
            number={featuredProject.number}
            title={featuredProject.title}
            description={featuredProject.shortDescription}
            image={featuredProject.image}
            technologies={featuredProject.technologies}
            links={featuredProject.links}
            featuredLabel={hasSecondaryProjects ? copy.featuredLabel : undefined}
            labels={{ demo: copy.demoLabel, code: copy.codeLabel }}
          >
            <Link
              href={`/${locale}/projets/${featuredProject.slug}`}
              className="inline-flex min-h-11 items-center rounded-xl border-2 border-link px-4 font-heading text-sm font-semibold text-link hover:bg-link hover:text-on-link"
            >
              {copy.openProject}
            </Link>
          </ProjectCard>
        </div>
      </li>
      {secondaryProjects.map((project) => (
        <li key={project.slug} className={projectItemClassName} data-scroll-reveal>
          <div data-project-carousel-item className="h-full motion-reduce:!transform-none">
            <ProjectCard
              number={project.number}
              title={project.title}
              description={project.shortDescription}
              image={project.image}
              technologies={project.technologies}
              links={project.links}
              labels={{ demo: copy.demoLabel, code: copy.codeLabel }}
            >
              <Link
                href={`/${locale}/projets/${project.slug}`}
                className="inline-flex min-h-11 items-center rounded-xl border-2 border-link px-4 font-heading text-sm font-semibold text-link hover:bg-link hover:text-on-link"
              >
                {copy.openProject}
              </Link>
            </ProjectCard>
          </div>
        </li>
      ))}
    </ul>
  ) : null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 bg-surface py-16 text-foreground md:py-20 lg:py-24"
    >
      <Container className="grid gap-8">
        <SectionHeading
          id="projects-heading"
          eyebrow={copy.eyebrow}
          heading={hasSingleProject ? copy.singleHeading : copy.heading}
        />
        {!projectList ? (
          <SectionPlaceholder>{copy.emptyState}</SectionPlaceholder>
        ) : hasSingleProject ? projectList : null}
      </Container>
      {projectList && !hasSingleProject ? (
        <>
          <ProjectCarousel
            key={projectCarouselKey}
            label={copy.scrollRegionLabel}
            dragHint={copy.dragHint}
            reducedMotionHint={copy.reducedMotionHint}
          >
            {projectList}
          </ProjectCarousel>
          <Container className="mt-8 flex justify-center">
            <Link
              href={`/${locale}/projets`}
              className={buttonVariants({ variant: "secondary" })}
            >
              {copy.allProjectsLink}
            </Link>
          </Container>
        </>
      ) : null}
    </section>
  );
}
