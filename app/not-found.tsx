import Link from "next/link";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-page px-4 py-16 text-center">
      <h1 className="font-heading text-hero font-bold text-foreground">404</h1>
      <p lang="fr" className="mt-8 max-w-prose text-base text-muted">
        {fr.notFound.description}
      </p>
      <Link
        href="/fr"
        lang="fr"
        className="inline-flex min-h-11 items-center justify-center px-4 text-link underline"
      >
        {fr.notFound.homeLink}
      </Link>
      <p lang="en" className="mt-8 max-w-prose text-base text-muted">
        {en.notFound.description}
      </p>
      <Link
        href="/en"
        lang="en"
        className="inline-flex min-h-11 items-center justify-center px-4 text-link underline"
      >
        {en.notFound.homeLink}
      </Link>
    </main>
  );
}
