import Link from 'next/link'
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'

export default async function AdminDashboardPage() {
  await connection()
  const { supabase, user } = await requireAdmin()
  const { data: profile } = await supabase.from('profil').select('nom_fr').eq('id', 1).maybeSingle()
  const displayName = profile?.nom_fr?.trim() || user.email

  return (
    <section>
      <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Espace privé</p>
      <h1 className="mt-4 text-h2 font-bold">Bonjour, {displayName}</h1>
      <p className="mt-4 max-w-prose text-muted">Gère les informations qui apparaissent sur ton portfolio.</p>
      <Link href="/fr" target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-link px-6 font-heading text-lg font-bold text-on-link transition-colors hover:bg-link/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link">
        Aller au site
      </Link>
    </section>
  )
}
