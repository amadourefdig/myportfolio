import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/Button";
import type { Locale, SiteMessages } from "@/lib/messages";
import { profileByLocale } from "@/lib/mock-data";

interface HeroProps {
  locale: Locale;
  copy: SiteMessages["hero"];
}

export function Hero({ locale, copy }: HeroProps) {
  const profile = profileByLocale[locale];

  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-atmosphere relative flex items-center overflow-hidden bg-page pb-16 pt-36 text-foreground lg:pb-24 lg:pt-44"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="hero-reveal relative z-10">
          <p className="mb-6 font-heading text-sm font-semibold uppercase tracking-micro-label text-link">
            {copy.eyebrow}
          </p>
          <h1 id="hero-heading" className="max-w-prose break-words font-heading text-hero font-bold uppercase text-foreground">
            {profile.name}
          </h1>
          <h2 className="mt-6 max-w-prose font-heading text-2xl font-semibold text-muted md:text-h3">
            {profile.title}
          </h2>
          <p className="mt-6 max-w-prose text-base text-muted lg:text-lg">
            {profile.introduction}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href={`/${locale}#projects`}
              className={buttonVariants({ variant: "primary" })}
            >
              {copy.projectsAction}
              <ArrowDownRight aria-hidden="true" className="size-5" />
            </Link>
            <Link
              href={`/${locale}#contact`}
              className={buttonVariants({ variant: "secondary" })}
            >
              {copy.contactAction}
              <ArrowUpRight aria-hidden="true" className="size-5" />
            </Link>
          </div>

          <div className="signature-line mt-12" aria-hidden="true">
            <span className="signature-segment signature-segment--accent" />
            <span className="signature-segment signature-segment--blue" />
            <span className="signature-segment signature-segment--separator" />
            <span className="signature-segment signature-segment--gold" />
          </div>
        </div>

        <div
          className="glass-surface hero-reveal hero-reveal--panel relative z-10 mx-auto flex aspect-square w-full max-w-md items-center justify-center rounded-3xl"
          aria-hidden="true"
        >
          <div className="absolute inset-6 rounded-2xl border border-foreground/10" />
          <span className="relative font-heading text-hero font-bold text-foreground">
            P<span className="text-link">.</span>
          </span>
          <span className="absolute bottom-10 left-10 font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">
            {copy.brandLabel}
          </span>
          <span className="absolute right-10 top-10 size-3 rounded-full bg-gold" />
        </div>
      </Container>
    </section>
  );
}
