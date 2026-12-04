import Link from 'next/link'
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { DeleteExperienceForm } from './DeleteExperienceForm'
import { ExperienceForm } from './ExperienceForm'

interface ExperienceRow {
  id: string; intitule_fr: string; intitule_en: string | null; organisation: string
  date_debut: string; date_fin: string | null; description_fr: string; description_en: string | null
  type: 'experience' | 'formation'; ordre: number; publie: boolean
}

export default async function AdminExperiencesPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await connection()
  const { supabase } = await requireAdmin()
  const [{ data }, params] = await Promise.all([
    supabase.from('experiences').select('*').order('ordre').order('date_debut', { ascending: false }), searchParams,
  ])
  const experiences = (data ?? []) as unknown as ExperienceRow[]
  const current = params.id ? experiences.find((item) => item.id === params.id) ?? null : null
  return <section>
    <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Contenu du portfolio</p>
    <h1 className="mt-4 text-h2 font-bold">Expérience et formation</h1>
    <p className="mt-4 max-w-prose text-muted">Ajoute ton parcours professionnel et tes formations. Seuls les éléments publiés apparaissent sur le portfolio.</p>
    <div className="mt-8 grid gap-8 lg:grid-cols-[0.65fr_1.35fr]">
      <aside className="glass-surface h-fit rounded-2xl p-5">
        <Link href="/espace-pulart/experiences" className="inline-flex min-h-11 items-center rounded-xl bg-link px-4 font-semibold text-on-link">Nouvel élément</Link>
        {experiences.length ? <ul className="mt-4 grid gap-2">{experiences.map((item) => <li key={item.id}>
          <Link href={`/espace-pulart/experiences?id=${item.id}`} className="block rounded-xl border border-ink/10 p-4 hover:bg-link/10">
            <span className="font-semibold text-foreground">{item.intitule_fr}</span>
            <span className="mt-1 block text-sm text-muted">{item.type === 'formation' ? 'Formation' : 'Expérience'} · {item.organisation} · {item.publie ? 'Publié' : 'Masqué'}</span>
          </Link>
        </li>)}</ul> : <p className="mt-4 text-sm text-muted">Aucun élément pour le moment.</p>}
        {current && <div className="mt-6"><DeleteExperienceForm id={current.id} /></div>}
      </aside>
      <div className="glass-surface rounded-2xl p-6 sm:p-8"><ExperienceForm key={current?.id ?? 'new'} experience={current} /></div>
    </div>
  </section>
}
