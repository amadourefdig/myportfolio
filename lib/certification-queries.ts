import { cache } from 'react'
import type { Locale } from '@/lib/messages'
import { createPublicClient } from '@/lib/supabase/public'

export interface PublicCertification {
  id: string
  name: string
  organization: string
  description: string | null
  obtainedAt: string
  verificationUrl: string | null
  order: number
}

interface CertificationRow {
  id: string
  nom_fr: string
  nom_en: string | null
  organisme_fr: string
  organisme_en: string | null
  description_fr: string | null
  description_en: string | null
  date_obtention: string
  lien_verification: string | null
  ordre: number
}

export const getPublishedCertifications = cache(async (locale: Locale): Promise<PublicCertification[]> => {
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase.from('certifications')
      .select('id,nom_fr,nom_en,organisme_fr,organisme_en,description_fr,description_en,date_obtention,lien_verification,ordre')
      .eq('afficher_sur_portfolio', true).order('ordre').order('date_obtention', { ascending: false })
    if (error || !data) return []
    return (data as unknown as CertificationRow[]).map((row) => ({
      id: row.id,
      name: locale === 'en' ? row.nom_en || row.nom_fr : row.nom_fr,
      organization: locale === 'en' ? row.organisme_en || row.organisme_fr : row.organisme_fr,
      description: locale === 'en' ? row.description_en || row.description_fr : row.description_fr,
      obtainedAt: row.date_obtention,
      verificationUrl: row.lien_verification,
      order: row.ordre,
    }))
  } catch {
    return []
  }
})
