"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import { buttonVariants } from "@/components/ui/Button";
import type { Locale } from "@/lib/messages";

export default function NotFound() {
  const pathname = usePathname();
  const locale: Locale = pathname?.split("/")[1] === "en" ? "en" : "fr";
  const copy = locale === "en" ? en.notFound : fr.notFound;

  return (
    <main
      lang={locale}
      className="flex min-h-screen flex-1 flex-col items-center justify-center bg-page px-4 py-16 text-center text-foreground"
    >
      <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-link">
        404
      </p>
      <h1 className="mt-4 font-heading text-h2 font-bold text-foreground">
        {copy.heading}
      </h1>
      <p className="mt-6 max-w-prose text-base text-muted">{copy.description}</p>
      <Link href={`/${locale}`} className={`${buttonVariants({ variant: "secondary" })} mt-8`}>
        {copy.homeLink}
      </Link>
    </main>
  );
}
