import Link from "next/link";
import { Link as LinkIcon } from "lucide-react";
import {
  faBehance,
  faDribbble,
  faFacebook,
  faGithub,
  faInstagram,
  faLinkedinIn,
  faLinktree,
  faPinterest,
  faSnapchat,
  faTelegram,
  faThreads,
  faTiktok,
  faWhatsapp,
  faXTwitter,
  faYoutube,
  type IconDefinition,
} from "@fortawesome/free-brands-svg-icons";
import { Container } from "@/components/shared/Container";
import { getPublishedProfile } from "@/lib/queries/profile";
import type { Locale, SiteMessages } from "@/lib/messages";
import { getPublishedSocialLinks } from "@/lib/social-link-queries";

interface SiteFooterProps {
  locale: Locale;
  copy: SiteMessages["footer"];
}

function getSocialIcon(network: string): IconDefinition | null {
  const normalized = network.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (normalized.includes("instagram")) return faInstagram;
  if (normalized.includes("facebook")) return faFacebook;
  if (normalized.includes("whatsapp")) return faWhatsapp;
  if (normalized.includes("linkedin")) return faLinkedinIn;
  if (normalized.includes("youtube")) return faYoutube;
  if (normalized.includes("tiktok")) return faTiktok;
  if (normalized.includes("twitter") || normalized === "x") return faXTwitter;
  if (normalized.includes("github")) return faGithub;
  if (normalized.includes("behance")) return faBehance;
  if (normalized.includes("dribbble")) return faDribbble;
  if (normalized.includes("snapchat")) return faSnapchat;
  if (normalized.includes("pinterest")) return faPinterest;
  if (normalized.includes("telegram")) return faTelegram;
  if (normalized.includes("threads")) return faThreads;
  if (normalized.includes("linktree") || normalized.includes("link tree")) return faLinktree;
  return null;
}

function SocialBrandIcon({ icon, label }: { icon: IconDefinition | null; label: string }) {
  if (!icon) return <LinkIcon aria-hidden="true" className="size-5" />;
  const [width, height, , , pathData] = icon.icon;
  const paths = Array.isArray(pathData) ? pathData : [pathData];

  return <svg aria-hidden="true" className="size-5" viewBox={`0 0 ${width} ${height}`} role="img" focusable="false" data-brand-icon={label}>
    {paths.map((path, index) => <path key={index} d={path} fill="currentColor" />)}
  </svg>;
}

export async function SiteFooter({ locale, copy }: SiteFooterProps) {
  const profile = await getPublishedProfile(locale);
  const socialLinks = await getPublishedSocialLinks();
  const whatsappNumber = profile?.whatsapp?.replace(/\D/g, "");

  return (
    <footer className="site-footer border-t border-foreground/10 bg-page py-8 text-foreground">
      <Container className="grid gap-8 md:grid-cols-[1fr_2fr] md:items-start">
        <div className="grid gap-2">
          <Link href={`/${locale}`} className="inline-flex min-h-11 items-center font-heading text-lg font-bold text-foreground">Pulart</Link>
          <p className="max-w-prose text-sm text-muted">{copy.summary}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 sm:items-start">
          <div className="grid justify-items-start gap-3 text-sm">
            {profile?.email && <a className="min-h-11 inline-flex items-center text-link underline underline-offset-4" href={`mailto:${profile.email}`}>{copy.emailLabel}: {profile.email}</a>}
            {(whatsappNumber || socialLinks.length > 0) && <nav aria-label={copy.socialLinksLabel} className="flex flex-wrap items-center gap-2">
              {whatsappNumber && <a aria-label={`${copy.whatsappLabel} (${copy.opensNewTabNote})`} className="inline-flex size-11 items-center justify-center rounded-full border border-link/40 text-link transition-colors hover:bg-link/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link motion-reduce:transition-none" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer"><SocialBrandIcon icon={faWhatsapp} label="WhatsApp" /></a>}
              {socialLinks.map((link) => {
                const Icon = getSocialIcon(link.network);
                return <a key={link.id} aria-label={`${link.network} (${copy.opensNewTabNote})`} className="inline-flex size-11 items-center justify-center rounded-full border border-link/40 text-link transition-colors hover:bg-link/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link motion-reduce:transition-none" href={link.url} target="_blank" rel="noopener noreferrer"><SocialBrandIcon icon={Icon} label={link.network} /></a>;
              })}
            </nav>}
          </div>
          <div className="grid justify-items-start gap-2 text-sm">
            {profile?.cvUrl && <a className="min-h-11 inline-flex items-center rounded-xl bg-gold px-4 font-semibold text-ink transition-colors hover:brightness-95" href="/api/cv" target="_blank" rel="noopener noreferrer">{copy.cvLabel}<span className="sr-only"> ({copy.opensNewTabNote})</span></a>}
            <div className="grid justify-items-start gap-1">
              <p className="min-h-11 flex items-center text-muted">{copy.copyright} · {copy.rights}</p>
              <a className="inline-flex min-h-11 items-center text-sm text-muted underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link" href="https://fontawesome.com" target="_blank" rel="noopener noreferrer">{copy.iconAttribution}</a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
