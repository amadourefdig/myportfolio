import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import { Container } from "@/components/shared/Container";
import { ProjectCard } from "@/components/public/ProjectCard";
import { SectionPlaceholder } from "@/components/public/SectionPlaceholder";
import { buttonVariants } from "@/components/ui/Button";
import { getPublishedProjects } from "@/lib/project-queries";
import type { Locale } from "@/lib/messages";
import Link from "next/link";

export const instant = false;

interface ProjectsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ProjectsPageProps): Promise<Metadata> {
  await connection();
  const { locale: routeLocale } = await params;
  if (routeLocale !== "fr" && routeLocale !== "en") notFound();

  const messages = routeLocale === "fr" ? fr : en;
  return { title: messages.projects.allProjectsHeading };
}

async function ProjectsPageContent({ params }: ProjectsPageProps) {
  const { locale: routeLocale } = await params;
  if (routeLocale !== "fr" && routeLocale !== "en") notFound();

  const locale: Locale = routeLocale;
  const messages = locale === "fr" ? fr : en;
  const projects = await getPublishedProjects(locale);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      aria-labelledby="all-projects-heading"
      className="flex flex-1 flex-col bg-page pb-20 pt-32 text-foreground lg:pb-28 lg:pt-40"
    >
      <Container>
        <header className="mb-8 grid gap-2">
          <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">
            {messages.projects.eyebrow}
          </p>
          <h1
            id="all-projects-heading"
            className="max-w-prose font-heading text-h1 font-bold"
          >
            {messages.projects.allProjectsHeading}
          </h1>
        </header>
        {projects.length === 0 ? (
          <SectionPlaceholder>{messages.projects.emptyState}</SectionPlaceholder>
        ) : (
          <ul
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            data-scroll-reveal-stagger
          >
            {projects.map((project) => (
              <li key={project.slug} data-scroll-reveal>
                <ProjectCard
                  number={project.number}
                  title={project.title}
                  description={project.shortDescription}
                  image={project.image}
                  technologies={project.technologies}
                  links={project.links}
                  labels={{
                    demo: messages.projects.demoLabel,
                    code: messages.projects.codeLabel,
                  }}
                >
                  <Link
                    href={`/${locale}/projets/${project.slug}`}
                    className={buttonVariants({ variant: "secondary", className: "w-fit" })}
                  >
                    {messages.projects.openProject}
                  </Link>
                </ProjectCard>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </main>
  );
}

export default function ProjectsPage({ params }: ProjectsPageProps) {
  return (
    <Suspense fallback={null}>
      <ProjectsPageContent params={params} />
    </Suspense>
  );
}
