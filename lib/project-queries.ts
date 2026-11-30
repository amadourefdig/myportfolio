import { cache } from 'react'
import type { Locale } from '@/lib/messages'
import type { ProjectRecord } from '@/lib/project-types'
import { createPublicClient } from '@/lib/supabase/public'

interface ProjectRow {
  id: string; slug: string; titre_fr: string; titre_en: string | null
  description_courte_fr: string; description_courte_en: string | null
  description_longue_fr: string; description_longue_en: string | null
  image_url: string; image_alt_fr: string; image_alt_en: string | null
  technologies: string[]; lien_demo: string | null; lien_code: string | null; ordre: number
}

function localize(row: ProjectRow, locale: Locale): ProjectRecord {
  return {
    slug: row.slug, number: row.ordre + 1,
    title: locale === 'en' ? row.titre_en || row.titre_fr : row.titre_fr,
    shortDescription: locale === 'en' ? row.description_courte_en || row.description_courte_fr : row.description_courte_fr,
    longDescription: locale === 'en' ? row.description_longue_en || row.description_longue_fr : row.description_longue_fr,
    image: { src: row.image_url, alt: locale === 'en' ? row.image_alt_en || row.image_alt_fr : row.image_alt_fr },
    technologies: row.technologies ?? [],
    links: { demo: row.lien_demo ?? undefined, code: row.lien_code ?? undefined },
  }
}

export const getPublishedProjects = cache(async (locale: Locale): Promise<ProjectRecord[]> => {
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase.from('projets').select('*').eq('statut', 'publie').order('ordre')
    if (error || !data) return []
    return (data as unknown as ProjectRow[]).map((row) => localize(row, locale))
  } catch { return [] }
})

export const getPublishedProject = cache(async (locale: Locale, slug: string): Promise<ProjectRecord | null> => {
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase.from('projets').select('*').eq('slug', slug).eq('statut', 'publie').maybeSingle()
    if (error || !data) return null
    return localize(data as unknown as ProjectRow, locale)
  } catch { return null }
})
