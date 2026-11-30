import { notFound } from "next/navigation";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import { Hero } from "@/components/public/Hero";
import { AboutSection } from "@/components/public/AboutSection";
import { SkillsSection } from "@/components/public/SkillsSection";
import { ProjectsSection } from "@/components/public/ProjectsSection";
import { ExperienceSection } from "@/components/public/ExperienceSection";
import { ContactSection } from "@/components/public/ContactSection";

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
    <main className="flex flex-1 flex-col">
      <Hero locale={locale} copy={messages.hero} />
      <AboutSection copy={messages.about} />
      <SkillsSection copy={messages.skills} />
      <ProjectsSection copy={messages.projects} />
      <ExperienceSection copy={messages.experience} />
      <ContactSection copy={messages.contact} />
    </main>
  );
}
