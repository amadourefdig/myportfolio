import Link from 'next/link'
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { DeleteSkillForm } from './DeleteSkillForm'
import { SkillForm } from './SkillForm'

interface SkillRow {
  id: string; nom_fr: string; nom_en: string | null; categorie_fr: string
  categorie_en: string | null; niveau: number | null; icone: string | null
  ordre: number; publie: boolean
}

export default async function AdminSkillsPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await connection()
  const { supabase } = await requireAdmin()
  const [{ data }, params] = await Promise.all([
    supabase.from('competences').select('*').order('ordre'), searchParams,
  ])
  const skills = (data ?? []) as unknown as SkillRow[]
  const current = params.id ? skills.find((skill) => skill.id === params.id) ?? null : null

  return <section>
    <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Contenu du portfolio</p>
    <h1 className="mt-4 text-h2 font-bold">Compétences</h1>
    <p className="mt-4 max-w-prose text-muted">Organise et publie les compétences de ton portfolio.</p>
    <div className="mt-8 grid gap-8 lg:grid-cols-[0.65fr_1.35fr]">
      <aside className="glass-surface h-fit rounded-2xl p-5">
        <Link href="/espace-pulart/competences" className="inline-flex min-h-11 items-center rounded-xl bg-link px-4 font-semibold text-on-link">Nouvelle compétence</Link>
        <ul className="mt-4 grid gap-2">{skills.map((skill) => <li key={skill.id}>
          <Link href={`/espace-pulart/competences?id=${skill.id}`} className="block rounded-xl border border-ink/10 p-4 hover:bg-link/10">
            <span className="font-semibold text-foreground">{skill.nom_fr}</span>
            <span className="mt-1 block text-sm text-muted">{skill.categorie_fr} · {skill.publie ? 'Publiée' : 'Masquée'}</span>
          </Link>
        </li>)}</ul>
        {current && <div className="mt-6"><DeleteSkillForm id={current.id} /></div>}
      </aside>
      <div className="glass-surface rounded-2xl p-6 sm:p-8"><SkillForm key={current?.id ?? 'new'} skill={current} /></div>
    </div>
  </section>
}
