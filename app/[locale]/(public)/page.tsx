import { notFound } from "next/navigation";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import { Hero } from "@/components/public/Hero";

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

  return <Hero locale={locale} copy={messages.hero} />;
}
