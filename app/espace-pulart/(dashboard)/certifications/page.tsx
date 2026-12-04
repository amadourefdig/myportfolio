import Link from 'next/link'
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { CertificationForm } from './CertificationForm'
import { DeleteCertificationButton } from './DeleteCertificationButton'

interface Certification { id: string; nom_fr: string; nom_en: string | null; organisme_fr: string; organisme_en: string | null; description_fr: string | null; description_en: string | null; date_obtention: string; lien_verification: string | null; chemin_attestation: string | null; afficher_sur_portfolio: boolean; ordre: number }

export default async function AdminCertificationsPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await connection()
  const { supabase } = await requireAdmin()
  const [{ data }, params] = await Promise.all([supabase.from('certifications').select('*').order('ordre').order('date_obtention', { ascending: false }), searchParams])
  const certifications = (data ?? []) as unknown as Certification[]
  const current = params.id ? certifications.find((item) => item.id === params.id) ?? null : null
  const attestations = await Promise.all(certifications.map(async (item) => {
    if (!item.chemin_attestation) return [item.id, null] as const
    const { data: signed } = await supabase.storage.from('documents-prives').createSignedUrl(item.chemin_attestation, 3600)
    return [item.id, signed?.signedUrl ?? null] as const
  }))
  const urls = new Map(attestations)

  return <section>
    <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Profil professionnel</p>
    <h1 className="mt-4 text-h2 font-bold">Certifications</h1>
    <p className="mt-4 max-w-prose text-muted">Gère tes certifications et choisis lesquelles seront visibles sur le portfolio. Les fichiers justificatifs restent privés.</p>
    <div className="mt-8 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="glass-surface rounded-2xl p-6"><h2 className="mb-5 font-heading text-xl font-semibold">{current ? 'Modifier une certification' : 'Nouvelle certification'}</h2><CertificationForm key={current?.id ?? 'new'} certification={current} /></div>
      <div className="grid content-start gap-4"><h2 className="font-heading text-xl font-semibold">Mes certifications ({certifications.length})</h2>
        {certifications.length === 0 && <p className="glass-surface rounded-2xl p-6 text-muted">Aucune certification enregistrée.</p>}
        {certifications.map((item) => <article key={item.id} className="glass-surface grid gap-4 rounded-2xl p-5 sm:grid-cols-[1fr_auto] sm:items-center"><div><h3 className="font-heading font-semibold">{item.nom_fr}</h3><p className="mt-1 text-sm text-muted">{item.organisme_fr} · obtenue le {new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${item.date_obtention}T00:00:00Z`))} · {item.afficher_sur_portfolio ? 'Visible sur le portfolio' : 'Masquée'}</p>{urls.get(item.id) && <a className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-link underline" href={urls.get(item.id) ?? undefined} target="_blank" rel="noreferrer">Ouvrir l’attestation privée</a>}</div><div className="flex flex-wrap gap-2"><Link className="inline-flex min-h-11 items-center rounded-lg border border-foreground/15 px-3 text-sm font-semibold" href={`/espace-pulart/certifications?id=${item.id}`}>Modifier</Link><DeleteCertificationButton id={item.id} /></div></article>)}
      </div>
    </div>
  </section>
}
