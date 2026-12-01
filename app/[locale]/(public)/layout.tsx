import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import { SiteFooter } from "@/components/public/SiteFooter";
import { SiteHeader } from "@/components/public/SiteHeader";
import { ScrollProgress } from "@/components/public/ScrollProgress";
import { getPublishedSeo } from "@/lib/queries/seo";
import { getPublishedProfile } from "@/lib/queries/profile";
import type { Locale } from "@/lib/messages";

export const instant = false;

interface PublicLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Pick<PublicLayoutProps, "params">): Promise<Metadata> {
  await connection();
  const { locale: routeLocale } = await params;
  if (routeLocale !== "fr" && routeLocale !== "en") notFound();

  const locale: Locale = routeLocale;
  const [seo, profile] = await Promise.all([
    getPublishedSeo(locale),
    getPublishedProfile(locale),
  ]);
  const fallbackTitle = profile?.name && profile.title
    ? `${profile.name} — ${profile.title}`
    : locale === "fr" ? "Portfolio de Référent Digital" : "Digital Project Manager Portfolio";
  const title = seo?.title || fallbackTitle;
  const description = seo?.description || profile?.introduction || (
    locale === "fr" ? "Découvrez le portfolio professionnel de Pulart." : "Explore Pulart’s professional portfolio."
  );
  const image = seo?.imageUrl || profile?.heroPhotoUrl || profile?.photoUrl;

  return {
    title,
    description,
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      title,
      description,
      ...(image ? { images: [{ url: image, alt: title }] } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
    icons: { icon: profile?.faviconUrl ?? '/favicon-default.ico' },
  };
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
      <Suspense fallback={null}><SiteHeader locale={locale} copy={messages.navigation} logoUrl={(await getPublishedProfile(locale))?.logoUrl} /></Suspense>
      {children}
      <Suspense fallback={<footer className="min-h-28 bg-page" aria-hidden="true" />}>
        <SiteFooter locale={locale} copy={messages.footer} />
      </Suspense>
    </div>
  );
}
