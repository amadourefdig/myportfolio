import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { ResourceForm } from './ResourceForm'
import { ResourceLibrary, type ResourceLibraryEntry } from './ResourceLibrary'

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
  const libraryEntries: ResourceLibraryEntry[] = resources.map((item) => ({
    id: item.id,
    titre: item.titre,
    description: item.description,
    type: item.type,
    module: item.module,
    thematique: item.thematique,
    competence: item.competence_id ? skillNames.get(item.competence_id) ?? null : null,
    href: hrefs.get(item.id) ?? null,
  }))

  return <section>
    <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Espace pédagogique</p>
    <h1 className="mt-4 text-h2 font-bold">Cours et ressources</h1>
    <p className="mt-4 max-w-prose text-muted">Ajoute des supports privés ou des liens externes, puis classe-les par module, thématique et compétence.</p>
    <div className="mt-8 grid gap-8 xl:grid-cols-[0.8fr_1.2fr]">
      <div className="glass-surface h-fit rounded-2xl p-6"><h2 className="mb-5 font-heading text-xl font-semibold">{current ? 'Modifier une ressource' : 'Nouvelle ressource'}</h2><ResourceForm key={current?.id ?? 'new'} resource={current} skills={skills} /></div>
      <ResourceLibrary resources={libraryEntries} />
    </div>
  </section>
}
