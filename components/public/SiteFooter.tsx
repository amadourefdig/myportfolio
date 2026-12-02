import Link from "next/link";
import { AtSign, BriefcaseBusiness, Camera, CodeXml, Globe, Link as LinkIcon, MessageCircle, Play, UserRound } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { getPublishedProfile } from "@/lib/queries/profile";
import type { Locale, SiteMessages } from "@/lib/messages";
import { getPublishedSocialLinks } from "@/lib/social-link-queries";

interface SiteFooterProps {
  locale: Locale;
  copy: SiteMessages["footer"];
}

function getSocialIcon(network: string) {
  const normalized = network.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (normalized.includes("instagram")) return Camera;
  if (normalized.includes("linkedin")) return BriefcaseBusiness;
  if (normalized.includes("facebook")) return UserRound;
  if (normalized.includes("youtube")) return Play;
  if (normalized.includes("github")) return CodeXml;
  if (normalized.includes("whatsapp")) return MessageCircle;
  if (normalized.includes("linktree") || normalized.includes("link tree")) return LinkIcon;
  if (normalized === "x" || normalized.includes("twitter")) return AtSign;
  return Globe;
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
          <div className="grid justify-items-start gap-3 text-sm">
            {profile?.email && <a className="min-h-11 inline-flex items-center text-cyan underline underline-offset-4" href={`mailto:${profile.email}`}>{copy.emailLabel}: {profile.email}</a>}
            {(whatsappNumber || socialLinks.length > 0) && <nav aria-label={copy.socialLinksLabel} className="flex flex-wrap items-center gap-2">
              {whatsappNumber && <a aria-label={`${copy.whatsappLabel} (${copy.opensNewTabNote})`} className="inline-flex size-11 items-center justify-center rounded-full border border-cyan/40 text-cyan transition-colors hover:bg-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan motion-reduce:transition-none" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" className="size-5" /></a>}
              {socialLinks.map((link) => {
                const Icon = getSocialIcon(link.network);
                return <a key={link.id} aria-label={`${link.network} (${copy.opensNewTabNote})`} className="inline-flex size-11 items-center justify-center rounded-full border border-cyan/40 text-cyan transition-colors hover:bg-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan motion-reduce:transition-none" href={link.url} target="_blank" rel="noopener noreferrer"><Icon aria-hidden="true" className="size-5" /></a>;
              })}
            </nav>}
          </div>
          <div className="grid justify-items-start gap-2 text-sm">
            {profile?.cvUrl && <a className="min-h-11 inline-flex items-center rounded-xl bg-gold px-4 font-semibold text-ink transition-colors hover:brightness-95" href="/api/cv" target="_blank" rel="noopener noreferrer">{copy.cvLabel}<span className="sr-only"> ({copy.opensNewTabNote})</span></a>}
            <p className="min-h-11 flex items-center text-light-slate">{copy.copyright} · {copy.rights}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
