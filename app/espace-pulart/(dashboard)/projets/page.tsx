import Link from 'next/link'
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { ProjectForm } from './ProjectForm'
import { DeleteProjectForm } from './DeleteProjectForm'

interface ProjectRow { id: string; slug: string; titre_fr: string; titre_en: string | null; description_courte_fr: string; description_courte_en: string | null; description_longue_fr: string; description_longue_en: string | null; image_url: string; image_alt_fr: string; image_alt_en: string | null; technologies: string[]; lien_demo: string | null; lien_code: string | null; statut: 'publie' | 'masque'; ordre: number }

export default async function AdminProjectsPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await connection()
  const { supabase } = await requireAdmin()
  const [{ data }, params] = await Promise.all([
    supabase.from('projets').select('*').order('ordre'), searchParams,
  ])
  const projects = (data ?? []) as unknown as ProjectRow[]
  const current = params.id ? projects.find((item) => item.id === params.id) ?? null : null
  return <section>
    <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Contenu du portfolio</p>
    <h1 className="mt-4 text-h2 font-bold">Projets</h1>
    <p className="mt-4 max-w-prose text-muted">Crée et modifie les projets affichés sur le portfolio. Pour les créations visuelles sans fiche projet, utilise le module Galerie.</p>
    <div className="mt-8 grid gap-8 lg:grid-cols-[0.65fr_1.35fr]">
      <aside className="glass-surface h-fit rounded-2xl p-5">
        <Link href="/espace-pulart/projets" className="inline-flex min-h-11 items-center rounded-xl bg-link px-4 font-semibold text-on-link">Nouveau projet</Link>
        <ul className="mt-4 grid gap-2">{projects.map((item) => <li key={item.id}>
          <Link href={`/espace-pulart/projets?id=${item.id}`} className="block rounded-xl border border-ink/10 p-4 hover:bg-link/10">
            <span className="font-semibold text-foreground">{item.titre_fr || 'Projet sans titre'}</span>
            <span className="mt-1 block text-sm text-muted">{item.statut === 'publie' ? 'Publié' : 'Masqué'} · N°{String(item.ordre + 1).padStart(2, '0')}</span>
          </Link>
        </li>)}</ul>
        {current && <div className="mt-6"><DeleteProjectForm id={current.id} /></div>}
      </aside>
      <div className="glass-surface rounded-2xl p-6 sm:p-8"><ProjectForm key={current?.id ?? 'new'} project={current} /></div>
    </div>
  </section>
}
