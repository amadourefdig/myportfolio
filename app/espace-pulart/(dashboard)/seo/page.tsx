import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { SeoForm, type SeoValues } from './SeoForm'

export default async function AdminSeoPage() {
  await connection()
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase.from('seo').select('*').eq('id', 1).maybeSingle()
  const settings = data as unknown as SeoValues | null

  return <section>
    <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Visibilité du portfolio</p>
    <h1 className="mt-4 text-h2 font-bold">Référencement</h1>
    <p className="mt-4 max-w-prose text-muted">Renseigne les titres, descriptions et l’image qui apparaissent lors du partage du portfolio. Les métadonnées publiées s’adaptent à la langue de la page.</p>
    <SeoForm settings={settings} loadError={error ? 'Les réglages n’ont pas pu être chargés.' : ''} />
  </section>
}
