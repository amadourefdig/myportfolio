import type { ReactNode } from "react";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import { SiteFooter } from "@/components/public/SiteFooter";
import { SiteHeader } from "@/components/public/SiteHeader";
import { ScrollProgress } from "@/components/public/ScrollProgress";
import type { Locale } from "@/lib/messages";

export const instant = false;

interface PublicLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function PublicLayout({ children, params }: PublicLayoutProps) {
  const { locale: routeLocale } = await params;

  if (routeLocale !== "fr" && routeLocale !== "en") {
    notFound();
  }

  const locale: Locale = routeLocale;
  const messages = locale === "fr" ? fr : en;

  return (
    <div lang={locale} className="flex min-h-screen flex-col">
      <ScrollProgress label={messages.navigation.scrollProgressLabel} />
      <SiteHeader locale={locale} copy={messages.navigation} />
      {children}
      <Suspense fallback={<footer className="min-h-28 bg-page" aria-hidden="true" />}>
        <SiteFooter locale={locale} copy={messages.footer} />
      </Suspense>
    </div>
  );
}
