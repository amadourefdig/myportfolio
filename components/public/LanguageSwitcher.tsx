"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/messages";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
}

export function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const pathWithoutLocale = pathname.replace(/^\/(fr|en)(?=\/|$)/, "");
  const frHref = `/fr${pathWithoutLocale}`;
  const enHref = `/en${pathWithoutLocale}`;

  return (
    <nav className="flex min-h-11 items-center gap-2" aria-label={label}>
      <Link
        href={frHref}
        lang="fr"
        aria-current={locale === "fr" ? "page" : undefined}
        className={cn(
          "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold uppercase text-foreground hover:bg-foreground/5",
          locale === "fr" && "text-link",
        )}
      >
        FR
      </Link>
      <span aria-hidden="true" className="text-muted">|</span>
      <Link
        href={enHref}
        lang="en"
        aria-current={locale === "en" ? "page" : undefined}
        className={cn(
          "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold uppercase text-foreground hover:bg-foreground/5",
          locale === "en" && "text-link",
        )}
      >
        EN
      </Link>
    </nav>
  );
}
