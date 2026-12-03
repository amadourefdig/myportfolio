import { cache } from 'react'
import type { Locale } from '@/lib/messages'
import { createPublicClient } from '@/lib/supabase/public'

export interface GalleryCreationRecord {
  id: string
  title: string
  category: string | null
  description: string | null
  image: { src: string; alt: string }
  order: number
}

interface GalleryCreationRow {
  id: string
  titre_fr: string
  titre_en: string | null
  categorie_fr: string | null
  categorie_en: string | null
  description_fr: string | null
  description_en: string | null
  image_url: string
  image_alt_fr: string
  image_alt_en: string | null
  ordre: number
}

export const getPublishedGalleryCreations = cache(async (locale: Locale): Promise<GalleryCreationRecord[]> => {
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('realisations_galerie')
      .select('id,titre_fr,titre_en,categorie_fr,categorie_en,description_fr,description_en,image_url,image_alt_fr,image_alt_en,ordre')
      .eq('statut', 'publie')
      .order('ordre')
    if (error || !data) return []

    return (data as unknown as GalleryCreationRow[]).map((row) => ({
      id: row.id,
      title: locale === 'en' ? row.titre_en || row.titre_fr : row.titre_fr,
      category: locale === 'en' ? row.categorie_en || row.categorie_fr : row.categorie_fr,
      description: locale === 'en' ? row.description_en || row.description_fr : row.description_fr,
      image: { src: row.image_url, alt: locale === 'en' ? row.image_alt_en || row.image_alt_fr : row.image_alt_fr },
      order: row.ordre,
    }))
  } catch {
    return []
  }
})
