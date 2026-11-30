import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/public/SectionHeading";
import { ContactForm } from "@/components/public/ContactForm";
import type { Locale } from "@/lib/messages";
import type { SiteMessages } from "@/lib/messages";

export async function ContactSection({ copy, locale }: { copy: SiteMessages["contact"]; locale: Locale }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 bg-surface py-16 text-foreground lg:py-24"
    >
      <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
        <SectionHeading id="contact-heading" eyebrow={copy.eyebrow} heading={copy.heading} />
        <ContactForm locale={locale} copy={copy} />
      </Container>
    </section>
  );
}
