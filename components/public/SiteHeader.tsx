"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { buttonVariants, Button } from "@/components/ui/Button";
import { Container } from "@/components/shared/Container";
import { LanguageSwitcher } from "@/components/public/LanguageSwitcher";
import { ThemeToggle } from "@/components/public/ThemeToggle";
import type { Locale, SiteMessages } from "@/lib/messages";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  locale: Locale;
  copy: SiteMessages["navigation"];
}

export function SiteHeader({ locale, copy }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  const links = [
    { href: `/${locale}#about`, label: copy.about },
    { href: `/${locale}#skills`, label: copy.skills },
    { href: `/${locale}#projects`, label: copy.projects },
    { href: `/${locale}#experience`, label: copy.experience },
    { href: `/${locale}#contact`, label: copy.contact },
  ];

  useEffect(() => {
    if (!isMenuOpen) return;

    firstMobileLinkRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 bg-page/80 text-foreground backdrop-blur-md">
      <div className="border-b border-foreground/10">
        <Container className="flex h-20 items-center justify-between gap-4">
          <Link
            href={`/${locale}`}
            className="inline-flex min-h-11 items-center font-heading text-xl font-bold text-foreground"
          >
            Pulart
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={copy.mainLabel}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-full px-4 text-base text-foreground hover:bg-foreground/5"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <LanguageSwitcher locale={locale} label={copy.languageLabel} />
            <ThemeToggle darkLabel={copy.themeToDark} lightLabel={copy.themeToLight} />
            <Link
              href={`/${locale}#contact`}
              className={buttonVariants({ variant: "primary" })}
            >
              {copy.contactAction}
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher locale={locale} label={copy.languageLabel} />
            <ThemeToggle darkLabel={copy.themeToDark} lightLabel={copy.themeToLight} />
            <Button
              ref={menuButtonRef}
              type="button"
              variant="secondary"
              className="relative z-50 min-h-11 min-w-11 px-3"
              aria-label={isMenuOpen ? copy.closeMenu : copy.openMenu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            >
              {isMenuOpen ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </Button>
          </div>
        </Container>
      </div>

      <div className="signature-line w-full" aria-hidden="true">
        <span className="signature-segment signature-segment--accent" />
        <span className="signature-segment signature-segment--blue" />
        <span className="signature-segment signature-segment--separator" />
        <span className="signature-segment signature-segment--gold" />
      </div>

      {isMenuOpen ? (
        <nav
          id="mobile-navigation"
          className="fixed inset-0 z-40 flex flex-col gap-4 overflow-y-auto bg-page px-4 pb-8 pt-24 text-foreground lg:hidden"
          aria-label={copy.mainLabel}
        >
          {links.map((link, index) => (
            <Link
              key={link.href}
              ref={index === 0 ? firstMobileLinkRef : undefined}
              href={link.href}
              className="inline-flex min-h-12 items-center rounded-xl px-4 font-heading text-2xl font-semibold text-foreground hover:bg-foreground/5"
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={`/${locale}#contact`}
            className={cn(buttonVariants({ variant: "primary" }), "mt-4 w-full")}
            onClick={closeMenu}
          >
            {copy.contactAction}
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
