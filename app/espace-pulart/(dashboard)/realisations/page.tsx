import Image from 'next/image'
import Link from 'next/link'
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { GalleryCreationForm } from './GalleryCreationForm'
import { DeleteGalleryCreationButton } from './DeleteGalleryCreationButton'

interface GalleryCreation {
  id: string
  titre_fr: string
  titre_en: string | null
  categorie_fr: string | null
  categorie_en: string | null
  description_fr: string | null
  description_en: string | null
  image_url: string
  image_alt_fr: string
  image_alt_en: string | null
  statut: 'publie' | 'masque'
  ordre: number
}

export default async function AdminGalleryCreationsPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await connection()
  const { supabase } = await requireAdmin()
  const [{ data, error }, params] = await Promise.all([
    supabase.from('realisations_galerie').select('*').order('ordre'),
    searchParams,
  ])
  const creations = (data ?? []) as unknown as GalleryCreation[]
  const current = params.id ? creations.find((item) => item.id === params.id) ?? null : null

  return <section>
    <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Contenu du portfolio</p>
    <h1 className="mt-4 text-h2 font-bold">Réalisations de la Galerie</h1>
    <p className="mt-4 max-w-prose text-muted">Ajoute des créations visuelles indépendantes des projets : affiches, identités, visuels sociaux et autres réalisations.</p>
    {error && <p role="alert" className="mt-5 rounded-xl border border-error/30 bg-error/5 p-4 text-error">Le module attend la migration de base proposée avant de pouvoir enregistrer des réalisations.</p>}
    <div className="mt-8 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="glass-surface rounded-2xl p-6 sm:p-8">
        <h2 className="mb-5 font-heading text-xl font-semibold">{current ? 'Modifier une réalisation' : 'Nouvelle réalisation'}</h2>
        <GalleryCreationForm key={current?.id ?? 'new'} creation={current} />
      </div>
      <div className="grid content-start gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-semibold">Mes réalisations ({creations.length})</h2>
          <Link href="/espace-pulart/realisations" className="inline-flex min-h-11 items-center rounded-xl bg-link px-4 font-semibold text-on-link">Nouvelle réalisation</Link>
        </div>
        {creations.length === 0 && <p className="glass-surface rounded-2xl p-6 text-muted">Aucune réalisation ajoutée.</p>}
        {creations.map((item) => <article key={item.id} className="glass-surface grid gap-4 rounded-2xl p-4 sm:grid-cols-[6rem_1fr] sm:items-center">
          {item.image_url ? <Image src={item.image_url} alt={item.image_alt_fr || item.titre_fr} width={192} height={144} className="h-24 w-24 rounded-xl object-cover" /> : <div aria-hidden="true" className="grid size-24 place-items-center rounded-xl bg-foreground/5 text-sm text-muted">Sans image</div>}
          <div className="min-w-0">
            <h3 className="font-heading font-semibold">{item.titre_fr}</h3>
            <p className="mt-1 text-sm text-muted">{item.categorie_fr || 'Sans catégorie'} · {item.statut === 'publie' ? 'Publiée' : 'Masquée'} · N°{String(item.ordre + 1).padStart(2, '0')}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link className="inline-flex min-h-11 items-center rounded-lg border border-foreground/15 px-3 text-sm font-semibold" href={`/espace-pulart/realisations?id=${item.id}`}>Modifier</Link>
              <DeleteGalleryCreationButton id={item.id} />
            </div>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}
