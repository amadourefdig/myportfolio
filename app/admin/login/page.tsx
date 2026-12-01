import type { Metadata } from 'next'
import { Suspense } from 'react'
import { LoginForm } from './login-form'

export const metadata: Metadata = {
  title: 'Connexion Admin — Pulart',
  robots: { index: false, follow: false },
}

async function AdminLoginContent({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string }>
}) {
  const { erreur } = await searchParams

  return (
    <main className="grid min-h-screen place-items-center bg-page px-4 py-12 text-foreground sm:px-6">
      <section className="w-full max-w-md rounded-3xl border border-ink/10 bg-surface p-8 shadow-card sm:p-10">
        <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Pulart · espace privé</p>
        <h1 className="mt-4 text-h2 font-bold">Connexion Admin</h1>
        <p className="mt-3 text-muted">Connectez-vous pour gérer le contenu de votre portfolio.</p>
        {erreur === 'configuration' && (
          <p role="alert" className="mt-6 text-sm font-medium text-error">
            Connexion temporairement indisponible. Réessayez plus tard.
          </p>
        )}
        <LoginForm />
      </section>
    </main>
  )
}

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string }>
}) {
  return (
    <Suspense
      fallback={
        <main className="grid min-h-screen place-items-center bg-page px-4 py-12 text-foreground sm:px-6">
          <section
            aria-busy="true"
            className="w-full max-w-md rounded-3xl border border-ink/10 bg-surface p-8 shadow-card sm:p-10"
          >
            <p role="status" className="text-muted">Chargement de la connexion…</p>
          </section>
        </main>
      }
    >
      <AdminLoginContent searchParams={searchParams} />
    </Suspense>
  )
}
