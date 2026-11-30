import { Suspense } from "react";
import { notFound } from "next/navigation";
import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import { ProjectDetail } from "@/components/public/ProjectDetail";
import { projectsByLocale } from "@/lib/mock-data";
import type { Locale } from "@/lib/messages";

export const instant = false;

interface ProjectPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

async function ProjectPageContent({ params }: ProjectPageProps) {
  const { locale: routeLocale, slug } = await params;

  if (routeLocale !== "fr" && routeLocale !== "en") {
    notFound();
  }

  const locale: Locale = routeLocale;
  const project =
    projectsByLocale[locale].find((item) => item.slug === slug) ??
    (locale === "en"
      ? projectsByLocale.fr.find((item) => item.slug === slug)
      : undefined);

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
