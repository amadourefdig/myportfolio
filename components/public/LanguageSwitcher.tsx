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
          "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold uppercase text-white hover:bg-white/10",
          locale === "fr" && "text-cyan",
        )}
      >
        FR
      </Link>
      <span aria-hidden="true" className="text-white/60">|</span>
      <Link
        href={enHref}
        lang="en"
        aria-current={locale === "en" ? "page" : undefined}
        className={cn(
          "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold uppercase text-white hover:bg-white/10",
          locale === "en" && "text-cyan",
        )}
      >
        EN
      </Link>
    </nav>
  );
}
