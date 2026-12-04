import type { Metadata } from 'next'
import { connection } from 'next/server'
import { ProfileForm } from './profile-form'
import { requireAdmin } from '@/lib/supabase/require-admin'
import type { ProfileRecord } from '@/types/profile'

export const metadata: Metadata = {
  title: 'Mon profil — Admin Pulart',
  robots: { index: false, follow: false },
}

export default async function AdminProfilePage() {
  await connection()
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase.from('profil').select('*').eq('id', 1).maybeSingle()

  if (error) {
    return <p role="alert" className="text-error">Impossible de charger le profil. Réessaie plus tard.</p>
  }

  return (
    <section>
      <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Espace privé</p>
      <h1 className="mt-4 text-h2 font-bold">Mon profil</h1>
      <p className="mt-4 max-w-prose text-muted">Renseigne les informations qui présenteront ton profil sur le portfolio. Les champs anglais peuvent rester vides.</p>
      <div className="glass-surface mt-8 rounded-3xl p-6 sm:p-8">
        <ProfileForm profile={data as unknown as ProfileRecord | null} />
      </div>
    </section>
  )
}
