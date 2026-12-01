import { cache } from 'react'
import type { Locale } from '@/lib/messages'
import { createPublicClient } from '@/lib/supabase/public'

export interface PublicExperience {
  id: string
  title: string
  organization: string
  startDate: string
  endDate: string | null
  description: string
  type: 'experience' | 'formation'
  order: number
}

interface ExperienceRow {
  id: string; intitule_fr: string; intitule_en: string | null; organisation: string
  date_debut: string; date_fin: string | null; description_fr: string
  description_en: string | null; type: 'experience' | 'formation'; ordre: number
}

export const getPublishedExperiences = cache(async (locale: Locale): Promise<PublicExperience[]> => {
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase.from('experiences').select('id,intitule_fr,intitule_en,organisation,date_debut,date_fin,description_fr,description_en,type,ordre').eq('publie', true).order('ordre').order('date_debut', { ascending: false })
    if (error || !data) return []
    return (data as unknown as ExperienceRow[]).map((row) => ({
      id: row.id,
      title: locale === 'en' ? row.intitule_en || row.intitule_fr : row.intitule_fr,
      organization: row.organisation,
      startDate: row.date_debut,
      endDate: row.date_fin,
      description: locale === 'en' ? row.description_en || row.description_fr : row.description_fr,
      type: row.type,
      order: row.ordre,
    }))
  } catch {
    return []
  }
})
