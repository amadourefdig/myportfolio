import Link from 'next/link'
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { DeleteSocialLinkForm } from './DeleteSocialLinkForm'
import { SocialLinkForm } from './SocialLinkForm'

interface SocialLinkRow { id: string; reseau: string; url: string; ordre: number; publie: boolean }

export default async function AdminSocialLinksPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await connection()
  const { supabase } = await requireAdmin()
  const [{ data }, params] = await Promise.all([
    supabase.from('liens_sociaux').select('*').order('ordre'), searchParams,
  ])
  const links = (data ?? []) as unknown as SocialLinkRow[]
  const current = params.id ? links.find((item) => item.id === params.id) ?? null : null
  return <section>
    <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Contenu du portfolio</p>
    <h1 className="mt-4 text-h2 font-bold">Réseaux sociaux</h1>
    <p className="mt-4 max-w-prose text-muted">Gère les liens vers tes profils sociaux affichés dans le pied de page.</p>
    <div className="mt-8 grid gap-8 lg:grid-cols-[0.65fr_1.35fr]">
      <aside className="glass-surface h-fit rounded-2xl p-5">
        <Link href="/espace-pulart/liens-sociaux" className="inline-flex min-h-11 items-center rounded-xl bg-link px-4 font-semibold text-on-link">Nouveau lien</Link>
        {links.length ? <ul className="mt-4 grid gap-2">{links.map((item) => <li key={item.id}>
          <Link href={`/espace-pulart/liens-sociaux?id=${item.id}`} className="block rounded-xl border border-ink/10 p-4 hover:bg-link/10">
            <span className="font-semibold text-foreground">{item.reseau}</span>
            <span className="mt-1 block truncate text-sm text-muted">{item.url}</span>
            <span className="mt-1 block text-sm text-muted">{item.publie ? 'Publié' : 'Masqué'}</span>
          </Link>
        </li>)}</ul> : <p className="mt-4 text-sm text-muted">Aucun lien pour le moment.</p>}
        {current && <div className="mt-6"><DeleteSocialLinkForm id={current.id} /></div>}
      </aside>
      <div className="glass-surface rounded-2xl p-6 sm:p-8"><SocialLinkForm key={current?.id ?? 'new'} socialLink={current} /></div>
    </div>
  </section>
}
