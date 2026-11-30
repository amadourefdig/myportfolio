import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/public/SectionHeading";
import { SectionPlaceholder } from "@/components/public/SectionPlaceholder";
import { GalleryOrbit } from "@/components/public/GalleryOrbit";
import { getPublishedProjects } from "@/lib/project-queries";
import { getPublishedProfile } from "@/lib/queries/profile";
import type { Locale, SiteMessages } from "@/lib/messages";

export async function GallerySection({ copy, locale }: { copy: SiteMessages["gallery"]; locale: Locale }) {
  const [projects, profile] = await Promise.all([
    getPublishedProjects(locale),
    getPublishedProfile(locale),
  ]);

  const avatar = profile?.galleryPhotoUrl || profile?.heroPhotoUrl || profile?.photoUrl;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-24 overflow-hidden bg-page py-16 text-foreground lg:py-24"
    >
      <Container>
        <SectionHeading id="gallery-heading" eyebrow={copy.eyebrow} heading={copy.heading} />
        {projects.length === 0 ? (
          <SectionPlaceholder>{copy.emptyState}</SectionPlaceholder>
        ) : (
          <GalleryOrbit
            projects={projects}
            locale={locale}
            avatar={avatar}
            avatarAlt={copy.avatarAlt}
            projectLabel={copy.projectLabel}
          />
        )}
      </Container>
    </section>
  );
}
