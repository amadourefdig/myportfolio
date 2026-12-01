import Image from "next/image";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/public/SectionHeading";
import { SectionPlaceholder } from "@/components/public/SectionPlaceholder";
import { getPublishedProfile } from "@/lib/queries/profile";
import type { Locale } from "@/lib/messages";
import type { SiteMessages } from "@/lib/messages";

export async function AboutSection({ copy, locale }: { copy: SiteMessages["about"]; locale: Locale }) {
  const profile = await getPublishedProfile(locale);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 bg-surface py-16 text-foreground md:py-20 lg:py-24"
    >
      <Container className="grid gap-8 xl:grid-cols-[0.8fr_1.2fr] xl:items-start xl:gap-16">
        <SectionHeading id="about-heading" eyebrow={copy.eyebrow} heading={copy.heading} />
        {profile?.about || profile?.photoUrl ? (
          <div data-scroll-reveal className={profile.photoUrl ? "grid gap-6 md:grid-cols-[0.4fr_0.6fr]" : "grid"}>
            {profile.photoUrl && (
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
                <Image src={profile.photoUrl} alt={profile.name} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover grayscale transition-[filter] duration-300 hover:grayscale-0 motion-reduce:transition-none" />
              </div>
            )}
            {profile.about ? <p className="glass-surface rounded-2xl p-6 text-muted md:p-8">{profile.about}</p> : null}
          </div>
        ) : (
          <SectionPlaceholder>{copy.emptyState}</SectionPlaceholder>
        )}
      </Container>
    </section>
  );
}
