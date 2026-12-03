import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import { ProjectDetail } from "@/components/public/ProjectDetail";
import { getPublishedProject } from "@/lib/project-queries";
import type { Locale } from "@/lib/messages";

export const instant = false;

interface ProjectPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  await connection();
  const { locale: routeLocale, slug } = await params;
  if (routeLocale !== "fr" && routeLocale !== "en") notFound();

  const locale: Locale = routeLocale;
  const project = await getPublishedProject(locale, slug);
  if (!project) notFound();

  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      type: "article",
      title: project.title,
      description: project.shortDescription,
      images: project.image.src ? [{ url: project.image.src, alt: project.image.alt }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.shortDescription,
      images: project.image.src ? [project.image.src] : undefined,
    },
  };
}

async function ProjectPageContent({ params }: ProjectPageProps) {
  const { locale: routeLocale, slug } = await params;

  if (routeLocale !== "fr" && routeLocale !== "en") {
    notFound();
  }

  const locale: Locale = routeLocale;
  const project = await getPublishedProject(locale, slug);

  if (!project) {
    notFound();
  }

  const messages = locale === "fr" ? fr : en;

  return <ProjectDetail locale={locale} project={project} copy={messages.projectDetail} />;
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={null}>
      <ProjectPageContent params={params} />
    </Suspense>
  );
}
