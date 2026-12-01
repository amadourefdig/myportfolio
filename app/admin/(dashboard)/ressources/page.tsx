import Link from 'next/link'
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { ResourceForm } from './ResourceForm'
import { DeleteResourceButton } from './DeleteResourceButton'

interface Resource { id: string; titre: string; description: string | null; type: 'fichier' | 'lien'; module: string | null; thematique: string | null; competence_id: string | null; chemin_fichier: string | null; url_externe: string | null }
interface Skill { id: string; nom_fr: string }

export default async function AdminResourcesPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await connection()
  const { supabase } = await requireAdmin()
  const [resourceResult, skillResult, params] = await Promise.all([
    supabase.from('ressources').select('*').order('module').order('thematique').order('titre'),
    supabase.from('competences').select('id,nom_fr').order('ordre'),
    searchParams,
  ])
  const resources = (resourceResult.data ?? []) as unknown as Resource[]
  const skills = (skillResult.data ?? []) as Skill[]
  const skillNames = new Map(skills.map((skill) => [skill.id, skill.nom_fr]))
  const current = params.id ? resources.find((item) => item.id === params.id) ?? null : null
  const links = await Promise.all(resources.map(async (item) => {
    if (item.type === 'lien') return [item.id, item.url_externe] as const
    if (!item.chemin_fichier) return [item.id, null] as const
    const { data } = await supabase.storage.from('documents-prives').createSignedUrl(item.chemin_fichier, 3600)
    return [item.id, data?.signedUrl ?? null] as const
  }))
  const hrefs = new Map(links)

  return <section>
    <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Espace pédagogique</p>
    <h1 className="mt-4 text-h2 font-bold">Cours et ressources</h1>
    <p className="mt-4 max-w-prose text-muted">Ajoute des supports privés ou des liens externes, puis classe-les par module, thématique et compétence.</p>
    <div className="mt-8 grid gap-8 xl:grid-cols-[0.8fr_1.2fr]">
      <div className="glass-surface h-fit rounded-2xl p-6"><h2 className="mb-5 font-heading text-xl font-semibold">{current ? 'Modifier une ressource' : 'Nouvelle ressource'}</h2><ResourceForm key={current?.id ?? 'new'} resource={current} skills={skills} /></div>
      <div className="grid content-start gap-4">
        <h2 className="font-heading text-xl font-semibold">Bibliothèque ({resources.length})</h2>
        {resources.length === 0 && <p className="glass-surface rounded-2xl p-6 text-muted">Aucune ressource enregistrée pour le moment.</p>}
        {resources.map((item) => <article key={item.id} className="glass-surface grid gap-4 rounded-2xl p-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div><h3 className="font-heading font-semibold">{item.titre}</h3><p className="mt-1 text-sm text-muted">{item.module || 'Sans module'} · {item.thematique || 'Sans thématique'}{item.competence_id && skillNames.get(item.competence_id) ? ` · ${skillNames.get(item.competence_id)}` : ''}{item.type === 'lien' ? ' · Lien externe' : ' · Fichier privé'}</p>{item.description && <p className="mt-2 text-sm text-muted">{item.description}</p>}{hrefs.get(item.id) && <a href={hrefs.get(item.id) ?? undefined} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-link underline">Ouvrir la ressource</a>}</div>
          <div className="flex flex-wrap gap-2"><Link className="inline-flex min-h-11 items-center rounded-lg border border-foreground/15 px-3 text-sm font-semibold" href={`/admin/ressources?id=${item.id}`}>Modifier</Link><DeleteResourceButton id={item.id} /></div>
        </article>)}
      </div>
    </div>
  </section>
}
