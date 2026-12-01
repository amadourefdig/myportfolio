import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { getPublishedProfile } from "@/lib/queries/profile";
import type { Locale, SiteMessages } from "@/lib/messages";
import { getPublishedSocialLinks } from "@/lib/social-link-queries";

interface SiteFooterProps {
  locale: Locale;
  copy: SiteMessages["footer"];
}

export async function SiteFooter({ locale, copy }: SiteFooterProps) {
  const profile = await getPublishedProfile(locale);
  const socialLinks = await getPublishedSocialLinks();
  const whatsappNumber = profile?.whatsapp?.replace(/\D/g, "");

  return (
    <footer className="site-footer bg-ink py-8 text-white">
      <Container className="grid gap-8 md:grid-cols-[1fr_2fr] md:items-start">
        <div className="grid gap-2">
          <Link href={`/${locale}`} className="inline-flex min-h-11 items-center font-heading text-lg font-bold text-white">Pulart</Link>
          <p className="max-w-prose text-sm text-light-slate">{copy.summary}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 sm:items-start">
          <div className="grid justify-items-start gap-2 text-sm">
            {profile?.email && <a className="min-h-11 inline-flex items-center text-cyan underline underline-offset-4" href={`mailto:${profile.email}`}>{copy.emailLabel}: {profile.email}</a>}
            {whatsappNumber && <a className="min-h-11 inline-flex items-center text-cyan underline underline-offset-4" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">{copy.whatsappLabel}</a>}
            {socialLinks.map((link) => <a key={link.id} className="min-h-11 inline-flex items-center text-cyan underline underline-offset-4" href={link.url} target="_blank" rel="noopener noreferrer">{link.network}<span className="sr-only"> ({copy.opensNewTabNote})</span></a>)}
          </div>
          <div className="grid justify-items-start gap-2 text-sm">
            {profile?.cvUrl && <a className="min-h-11 inline-flex items-center rounded-xl bg-gold px-4 font-semibold text-ink transition-colors hover:brightness-95" href="/api/cv" download>{copy.cvLabel}</a>}
            <p className="min-h-11 flex items-center text-light-slate">{copy.copyright} · {copy.rights}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
