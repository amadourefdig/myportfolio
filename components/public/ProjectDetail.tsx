import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/Button";
import type { Locale, SiteMessages } from "@/lib/messages";
import type { ProjectRecord } from "@/lib/project-types";

interface ProjectDetailProps {
  copy: SiteMessages["projectDetail"];
  locale: Locale;
  project: ProjectRecord;
}

export function ProjectDetail({ copy, locale, project }: ProjectDetailProps) {
  const paragraphs = project.longDescription
    .split(/\n{2,}/)
    .filter((paragraph) => paragraph.trim().length > 0);

  return (
    <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col bg-page pb-16 pt-36 text-foreground lg:pb-24 lg:pt-44">
      <Container>
        <Link href={`/${locale}#projects`} className={buttonVariants({ variant: "text" })}>
          <ArrowLeft aria-hidden="true" className="size-5" />
          {copy.backToProjects}
        </Link>

        <article className="mt-8 lg:mt-12">
          <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-link">
            {copy.projectLabel} · N°{String(project.number).padStart(2, "0")}
          </p>
          <h1 className="mt-4 max-w-prose font-heading text-h2 font-bold text-foreground md:text-hero">
            {project.title}
          </h1>
          <p className="mt-6 max-w-prose text-base text-muted lg:text-lg">
            {project.shortDescription}
          </p>

          <div data-scroll-reveal className="relative mt-8 aspect-video overflow-hidden rounded-2xl bg-surface">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16" data-scroll-reveal-stagger>
            <section data-scroll-reveal aria-labelledby="project-description-heading">
              <h2
                id="project-description-heading"
                className="font-heading text-2xl font-semibold text-foreground md:text-h3"
              >
                {copy.descriptionHeading}
              </h2>
              <div className="mt-4 space-y-4 text-base text-muted">
                {paragraphs.map((paragraph, index) => (
                  <p key={`${project.slug}-paragraph-${index}`} className="max-w-prose">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            <aside data-scroll-reveal className="glass-surface rounded-2xl p-6 md:p-8">
              <h2 className="font-heading text-xl font-semibold text-foreground">
                {copy.technologiesHeading}
              </h2>
              {project.technologies.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full bg-page px-3 py-2 text-sm text-foreground"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              ) : null}

              {project.links.demo || project.links.code ? (
                <div className="mt-6 flex flex-col items-start gap-2">
                  {project.links.demo ? (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: "text" })}
                    >
                      {copy.demoLink}
                      <ArrowUpRight aria-hidden="true" className="size-5" />
                    </a>
                  ) : null}
                  {project.links.code ? (
                    <a
                      href={project.links.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: "text" })}
                    >
                      {copy.codeLink}
                      <ArrowUpRight aria-hidden="true" className="size-5" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </aside>
          </div>
        </article>
      </Container>
    </main>
  );
}
