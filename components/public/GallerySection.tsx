import { Container } from "@/components/shared/Container";
import { SectionPlaceholder } from "@/components/public/SectionPlaceholder";
import { GalleryOrbit } from "@/components/public/GalleryOrbit";
import { getPublishedProjects } from "@/lib/project-queries";
import { getPublishedGalleryCreations } from "@/lib/gallery-creation-queries";
import { getPublishedProfile } from "@/lib/queries/profile";
import type { Locale, SiteMessages } from "@/lib/messages";
import Link from "next/link";
import { ArrowLeftRight, ArrowUpRight, Sparkles } from "lucide-react";

export async function GallerySection({ copy, locale }: { copy: SiteMessages["gallery"]; locale: Locale }) {
  const [projects, creations, profile] = await Promise.all([
    getPublishedProjects(locale),
    getPublishedGalleryCreations(locale),
    getPublishedProfile(locale),
  ]);

  const avatar = profile?.galleryPhotoUrl || profile?.heroPhotoUrl || profile?.photoUrl;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="gallery-section scroll-mt-24 overflow-hidden bg-page pt-16 text-foreground md:pt-20 lg:pt-24"
    >
      <Container>
        <header className="gallery-heading" data-scroll-reveal>
          <p className="gallery-eyebrow">{copy.eyebrow}</p>
          <h2 id="gallery-heading" tabIndex={-1} className="gallery-title">
            <span>{copy.heading}</span>{" "}
            <span className="gallery-title-emphasis">{copy.headingAccent}</span>
          </h2>
          <p className="gallery-subtitle">{copy.subtitle}</p>
          <div className="gallery-meta-row">
            <p id="gallery-drag-label" className="gallery-drag-hint">
              <ArrowLeftRight aria-hidden="true" />
              <span>{copy.dragLabel}</span>
            </p>
            <Link className="gallery-cta" href="#projects">
              <span>{copy.action}</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <p className="gallery-tagline">
              <Sparkles aria-hidden="true" />
              <span>
                <span>{copy.taglineFirst}</span>
                {" "}
                <span>{copy.taglineSecond}</span>
              </span>
            </p>
          </div>
        </header>
        <GalleryOrbit
          projects={projects}
          creations={creations}
          locale={locale}
          avatar={avatar}
          avatarAlt={copy.avatarAlt}
          projectLabel={copy.projectLabel}
          viewCreationLabel={copy.viewCreationLabel}
          closeCreationLabel={copy.closeCreationLabel}
        />
        {projects.length === 0 && creations.length === 0 && <SectionPlaceholder>{copy.emptyState}</SectionPlaceholder>}
      </Container>
    </section>
  );
}
