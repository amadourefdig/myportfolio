"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/shared/Container";
import { LanguageSwitcher } from "@/components/public/LanguageSwitcher";
import { ThemeToggle } from "@/components/public/ThemeToggle";
import type { Locale, SiteMessages } from "@/lib/messages";

interface SiteHeaderProps {
  locale: Locale;
  copy: SiteMessages["navigation"];
  logoUrl?: string | null;
  logoDarkUrl?: string | null;
}

const sectionIds = ["gallery", "about", "skills", "projects", "experience", "certifications", "contact"] as const;

export function SiteHeader({ locale, copy, logoUrl, logoDarkUrl }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const mobileNavigationRef = useRef<HTMLElement>(null);

  const links = [
    { id: "gallery", href: `/${locale}#gallery`, label: copy.gallery },
    { id: "about", href: `/${locale}#about`, label: copy.about },
    { id: "skills", href: `/${locale}#skills`, label: copy.skills },
    { id: "projects", href: `/${locale}#projects`, label: copy.projects },
    { id: "experience", href: `/${locale}#experience`, label: copy.experience },
    { id: "certifications", href: `/${locale}#certifications`, label: copy.certifications },
    { id: "contact", href: `/${locale}#contact`, label: copy.contact },
  ];

  useEffect(() => {
    const validIds = new Set<string>(sectionIds);
    const updateFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (validIds.has(hash)) setActiveSection(hash);
    };
    updateFromHash();
    window.addEventListener("hashchange", updateFromHash);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
    );

    for (const id of sectionIds) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", updateFromHash);
    };
  }, [locale]);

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

  function keepFocusInsideMobileMenu(event: ReactKeyboardEvent<HTMLElement>) {
    if (event.key !== "Tab") return;

    const focusableElements = mobileNavigationRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (!focusableElements?.length) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  return (
    <header className="site-header fixed inset-x-0 top-3 z-50 bg-transparent px-3 text-foreground sm:top-4 sm:px-4">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:min-h-11 focus:rounded-xl focus:bg-surface focus:px-4 focus:py-2 focus:font-semibold focus:text-link focus:shadow-card"
      >
        {copy.skipToContent}
      </a>
      <div className="glass-surface mx-auto max-w-content overflow-hidden rounded-2xl shadow-card sm:rounded-full">
        <Container className="flex h-16 items-center justify-between gap-3 sm:gap-4 lg:h-[4.5rem]">
          <Link
            href={`/${locale}`}
            className="inline-flex min-h-11 items-center font-heading text-xl font-bold text-foreground"
          >
            {logoUrl ? <Image src={logoUrl} alt="Pulart" width={160} height={52} priority className={`h-10 w-auto max-w-36 object-contain ${logoDarkUrl ? 'dark:hidden' : ''}`} /> : <span className={logoDarkUrl ? 'dark:hidden' : ''}>Pulart</span>}
            {logoDarkUrl && <Image src={logoDarkUrl} alt="Pulart" width={160} height={52} priority className="hidden h-10 w-auto max-w-36 object-contain dark:block" />}
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={copy.mainLabel}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={activeSection === link.id ? "location" : undefined}
                onClick={() => setActiveSection(link.id)}
                className={`inline-flex min-h-11 items-center rounded-full px-4 text-base transition-colors hover:bg-foreground/5 ${activeSection === link.id ? "bg-link/10 font-semibold text-link" : "text-foreground"}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <LanguageSwitcher locale={locale} label={copy.languageLabel} />
            <ThemeToggle darkLabel={copy.themeToDark} lightLabel={copy.themeToLight} />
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
        <div className="signature-line w-full" aria-hidden="true">
          <span className="signature-segment signature-segment--accent" />
          <span className="signature-segment signature-segment--blue" />
          <span className="signature-segment signature-segment--separator" />
          <span className="signature-segment signature-segment--gold" />
        </div>
      </div>

      {isMenuOpen ? (
        <nav
          ref={mobileNavigationRef}
          id="mobile-navigation"
          className="mobile-navigation-panel fixed inset-0 z-40 flex flex-col gap-4 overflow-y-auto bg-page px-4 pb-8 pt-24 text-foreground lg:hidden"
          aria-label={copy.mainLabel}
          onKeyDown={keepFocusInsideMobileMenu}
        >
          {links.map((link, index) => (
            <Link
              key={link.href}
              ref={index === 0 ? firstMobileLinkRef : undefined}
              href={link.href}
              aria-current={activeSection === link.id ? "location" : undefined}
              onClick={() => {
                setActiveSection(link.id);
                closeMenu();
                window.setTimeout(() => {
                  document.getElementById(`${link.id}-heading`)?.focus();
                }, 0);
              }}
              className={`inline-flex min-h-12 items-center rounded-xl px-4 font-heading text-2xl font-semibold transition-colors hover:bg-foreground/5 ${activeSection === link.id ? "bg-link/10 text-link" : "text-foreground"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
