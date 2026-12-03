import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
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
    <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col bg-page pb-20 pt-32 text-foreground lg:pb-28 lg:pt-40">
      <Container>
        <Link href={`/${locale}#projects`} className={buttonVariants({ variant: "text", className: "-ml-2" })}>
          <ArrowLeft aria-hidden="true" className="size-5" />
          {copy.backToProjects}
        </Link>

        <article className="mt-8 lg:mt-12">
          <header className="relative isolate overflow-hidden rounded-3xl border border-foreground/10 bg-surface px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-28 -z-10 size-80 rounded-full bg-gradient-to-br from-blue/20 to-cyan/20 blur-3xl" />
            <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-link">
              {copy.caseStudyLabel} <span className="px-2 text-muted">/</span> {copy.projectLabel} N°{String(project.number).padStart(2, "0")}
            </p>
            <h1 className="mt-6 max-w-5xl break-words font-heading text-h2 font-bold leading-tight text-foreground md:text-hero">
              {project.title}
            </h1>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
              <p className="max-w-prose text-lg font-medium text-muted lg:text-xl">{project.shortDescription}</p>
              <a href="#project-details" aria-label={copy.overviewLabel} className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-link transition-transform hover:translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link motion-reduce:transition-none">
                <ArrowDown aria-hidden="true" className="size-5" />
              </a>
            </div>
          </header>

          {project.image.src ? (
            <figure data-scroll-reveal className="relative mt-6 aspect-video overflow-hidden rounded-3xl bg-surface">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-ink/75 px-4 py-2 font-heading text-xs font-semibold uppercase tracking-micro-label text-white backdrop-blur-md sm:bottom-6 sm:left-6">
                {copy.projectLabel} · N°{String(project.number).padStart(2, "0")}
              </figcaption>
            </figure>
          ) : null}

          <div id="project-details" className="mt-12 scroll-mt-32 grid gap-8 lg:mt-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16" data-scroll-reveal-stagger>
            <section data-scroll-reveal aria-labelledby="project-description-heading" className="flex flex-col justify-center">
              <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-link">{copy.overviewLabel}</p>
              <h2 id="project-description-heading" className="mt-4 max-w-prose font-heading text-h2 font-semibold text-foreground">
                {copy.descriptionHeading}
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
                {paragraphs.map((paragraph, index) => (
                  <p key={`${project.slug}-paragraph-${index}`} className="max-w-prose">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            <aside data-scroll-reveal className="glass-surface h-fit rounded-3xl p-6 md:p-8 lg:sticky lg:top-32">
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
                <div className="mt-8 grid gap-3 border-t border-foreground/10 pt-6">
                  {project.links.demo ? (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: "cta", className: "w-full sm:w-fit" })}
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
                      className={buttonVariants({ variant: "secondary", className: "w-full sm:w-fit" })}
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
