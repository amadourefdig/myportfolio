import { BadgeCheck, ExternalLink } from 'lucide-react'
import { Container } from '@/components/shared/Container'
import { SectionHeading } from '@/components/public/SectionHeading'
import { getPublishedCertifications } from '@/lib/certification-queries'
import type { Locale, SiteMessages } from '@/lib/messages'

export async function CertificationsSection({ copy, locale }: { copy: SiteMessages['certifications']; locale: Locale }) {
  const certifications = await getPublishedCertifications(locale)

  return <section id="certifications" aria-labelledby="certifications-heading" className="bg-page py-20 text-foreground lg:py-28">
    <Container>
      <SectionHeading id="certifications-heading" eyebrow={copy.eyebrow} heading={copy.heading} />
      {certifications.length === 0 ? <p className="mt-8 max-w-prose text-muted">{copy.emptyState}</p> : <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {certifications.map((item) => <li key={item.id} className="glass-surface rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-link/10 text-link"><BadgeCheck aria-hidden="true" className="size-6" /></span>
            <div className="min-w-0">
              <h3 className="font-heading text-lg font-semibold">{item.name}</h3>
              <p className="mt-1 text-muted">{item.organization}</p>
              {item.description && <p className="mt-3 text-sm text-muted">{item.description}</p>}
              <p className="mt-4 text-sm text-muted">{copy.obtained} {new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${item.obtainedAt}T00:00:00Z`))}</p>
              {item.verificationUrl && <a href={item.verificationUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-link underline underline-offset-4">{copy.verify}<ExternalLink aria-hidden="true" className="size-4" /></a>}
            </div>
          </div>
        </li>)}
      </ul>}
    </Container>
  </section>
}
