import { notFound } from "next/navigation";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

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
    <main className="flex flex-1 flex-col items-center justify-center bg-page px-4 py-16 text-center">
      <h1 className="font-heading text-hero font-bold text-foreground">Pulart</h1>
      <section className="mt-8">
        <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-link">
          {messages.home.eyebrow}
        </p>
        <p className="mt-4 max-w-prose text-base text-muted">
          {messages.home.description}
        </p>
      </section>
      <div className="signature-line my-8" aria-hidden="true">
        <span className="signature-segment signature-segment--accent" />
        <span className="signature-segment signature-segment--blue" />
        <span className="signature-segment signature-segment--separator" />
        <span className="signature-segment signature-segment--gold" />
      </div>
    </main>
  );
}
