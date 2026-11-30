import Link from "next/link";
import { Container } from "@/components/shared/Container";
import type { Locale, SiteMessages } from "@/lib/messages";

interface SiteFooterProps {
  locale: Locale;
  copy: SiteMessages["footer"];
}

export function SiteFooter({ locale, copy }: SiteFooterProps) {
  return (
    <footer className="site-footer bg-page py-8 text-foreground">
      <Container className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <Link
          href={`/${locale}`}
          className="inline-flex min-h-11 items-center font-heading text-lg font-bold text-foreground"
        >
          Pulart
        </Link>
        <p className="text-sm text-muted">
          {copy.summary} · {copy.copyright} · {copy.rights}
        </p>
      </Container>
    </footer>
  );
}
