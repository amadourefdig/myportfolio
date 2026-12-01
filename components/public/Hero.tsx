import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/Button";
import type { Locale, SiteMessages } from "@/lib/messages";
import { getPublishedProfile } from "@/lib/queries/profile";

interface HeroProps {
  locale: Locale;
  copy: SiteMessages["hero"];
}

export async function Hero({ locale, copy }: HeroProps) {
  const profile = await getPublishedProfile(locale);
  const statusLabels = locale === 'fr'
    ? { en_poste: 'En poste', en_stage: 'En stage', disponible: 'Disponible', freelance: 'Disponible en freelance' }
    : { en_poste: 'Employed', en_stage: 'Intern', disponible: 'Available', freelance: 'Available for freelance' }
  const statusLabel = profile?.professionalStatus ? statusLabels[profile.professionalStatus] : null

  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-atmosphere relative flex items-center overflow-hidden bg-page pb-16 pt-36 text-foreground lg:pb-24 lg:pt-44"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="relative z-10">
          <p className="hero-reveal hero-reveal--eyebrow mb-6 font-heading text-sm font-semibold uppercase tracking-micro-label text-link">
            {copy.eyebrow}
          </p>
          <h1 id="hero-heading" className="hero-reveal hero-reveal--title max-w-prose break-words font-heading text-hero font-bold text-foreground">
            {profile?.name || copy.fallbackName}
          </h1>
          {statusLabel && <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-4 py-2 text-sm font-semibold text-success"><span aria-hidden="true" className="size-2 rounded-full bg-success" />{statusLabel}</p>}
          <h2 className="hero-reveal hero-reveal--subtitle mt-6 max-w-prose font-heading text-2xl font-semibold text-gold-text md:text-h3">
            {profile?.title || copy.fallbackTitle}
          </h2>
          <p className="hero-reveal hero-reveal--introduction mt-6 max-w-prose text-base text-muted lg:text-lg">
            {profile?.introduction || copy.fallbackIntroduction}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href={`/${locale}#projects`}
              className={buttonVariants({ variant: "cta", className: "hero-reveal hero-reveal--action-first w-full sm:w-fit" })}
            >
              {copy.projectsAction}
              <ArrowDownRight aria-hidden="true" className="size-5" />
            </Link>
            <Link
              href={`/${locale}#contact`}
              className={buttonVariants({ variant: "secondary", className: "hero-reveal hero-reveal--action-second w-full sm:w-fit" })}
            >
              {copy.contactAction}
              <ArrowUpRight aria-hidden="true" className="size-5" />
            </Link>
          </div>

          <div className="hero-reveal hero-reveal--signature signature-line mt-12" aria-hidden="true">
            <span className="signature-segment signature-segment--accent" />
            <span className="signature-segment signature-segment--blue" />
            <span className="signature-segment signature-segment--separator" />
            <span className="signature-segment signature-segment--gold" />
          </div>
        </div>

        <div
          className="glass-surface hero-reveal hero-reveal--panel relative z-10 mx-auto flex aspect-square w-full max-w-md items-center justify-center rounded-3xl"
        >
          {profile?.heroPhotoUrl ? (
            <Image
              src={profile.heroPhotoUrl}
              alt={profile.name ? `${profile.name} · ${copy.brandLabel}` : copy.brandLabel}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="rounded-3xl object-contain p-5"
            />
          ) : (
            <span aria-hidden="true" className="relative font-heading text-hero font-bold text-foreground">
              P<span className="text-link">.</span>
            </span>
          )}
          <div aria-hidden="true" className="pointer-events-none absolute inset-6 z-10 rounded-2xl border border-white/30" />
          <span className="absolute bottom-10 left-10 z-20 rounded-full border border-white/20 bg-page/75 px-4 py-2 font-heading text-sm font-semibold uppercase tracking-micro-label text-foreground backdrop-blur-md">
            {copy.brandLabel}
          </span>
          <span aria-hidden="true" className="absolute right-10 top-10 z-20 size-3 rounded-full bg-gold ring-4 ring-page/30" />
        </div>
      </Container>
    </section>
  );
}
