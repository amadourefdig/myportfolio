import { Suspense } from "react";
import { notFound } from "next/navigation";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import { Hero } from "@/components/public/Hero";
import { GallerySection } from "@/components/public/GallerySection";
import { AboutSection } from "@/components/public/AboutSection";
import { SkillsSection } from "@/components/public/SkillsSection";
import { ProjectsSection } from "@/components/public/ProjectsSection";
import { ExperienceSection } from "@/components/public/ExperienceSection";
import { ContactSection } from "@/components/public/ContactSection";
import { CertificationsSection } from "@/components/public/CertificationsSection";

const locales = ["fr", "en"] as const;

export const instant = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (locale !== "fr" && locale !== "en") {
    notFound();
  }

  const messages = locale === "fr" ? fr : en;

  return (
    <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col">
      <Suspense fallback={<div className="min-h-screen bg-page" aria-hidden="true" />}>
        <Hero locale={locale} copy={messages.hero} />
      </Suspense>
      <Suspense fallback={<div className="min-h-64 bg-surface" aria-hidden="true" />}>
        <AboutSection locale={locale} copy={messages.about} />
      </Suspense>
      <SkillsSection locale={locale} copy={messages.skills} />
      <ProjectsSection locale={locale} copy={messages.projects} />
      <ExperienceSection copy={messages.experience} locale={locale} />
      <CertificationsSection copy={messages.certifications} locale={locale} />
      <GallerySection locale={locale} copy={messages.gallery} />
      <Suspense fallback={<div className="min-h-64 bg-surface" aria-hidden="true" />}>
        <ContactSection locale={locale} copy={messages.contact} />
      </Suspense>
    </main>
  );
}
