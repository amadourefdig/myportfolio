import type { MaintenanceCopy } from '@/lib/maintenance-queries'

export function MaintenancePage({ copy }: { copy: MaintenanceCopy }) {
  return <main className="flex min-h-screen items-center justify-center bg-page px-4 py-16 text-foreground sm:px-6">
    <section className="glass-surface w-full max-w-content rounded-3xl p-8 text-center sm:p-12">
      <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-link">Pulart</p>
      <h1 className="mx-auto mt-6 max-w-prose font-heading text-h1 font-bold">{copy.title}</h1>
      <p className="mx-auto mt-6 max-w-prose text-lg leading-relaxed text-muted">{copy.message}</p>
      <a href={copy.ctaUrl} className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-link px-6 font-heading font-bold text-on-link transition-colors hover:bg-link/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link">
        {copy.ctaLabel}
      </a>
    </section>
  </main>
}
