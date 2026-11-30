import { cache } from 'react'
import type { Locale } from '@/lib/messages'
import { createPublicClient } from '@/lib/supabase/public'

export interface PublicSkill {
  id: string
  name: string
  category: string
  level: number | null
  icon: string | null
  order: number
}

interface SkillRow {
  id: string
  nom_fr: string
  nom_en: string | null
  categorie_fr: string
  categorie_en: string | null
  niveau: number | null
  icone: string | null
  ordre: number
}

export const getPublishedSkills = cache(async (locale: Locale): Promise<PublicSkill[]> => {
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase.from('competences').select('id,nom_fr,nom_en,categorie_fr,categorie_en,niveau,icone,ordre').eq('publie', true).order('ordre')
    if (error || !data) return []
    return (data as unknown as SkillRow[]).map((row) => ({
      id: row.id,
      name: locale === 'en' ? row.nom_en || row.nom_fr : row.nom_fr,
      category: locale === 'en' ? row.categorie_en || row.categorie_fr : row.categorie_fr,
      level: row.niveau,
      icon: row.icone,
      order: row.ordre,
    }))
  } catch {
    return []
  }
})
