import type { Locale } from '@/lib/messages'
import { createPublicClient } from '@/lib/supabase/public'

interface SeoRecord {
  titre_fr: string | null
  titre_en: string | null
  description_fr: string | null
  description_en: string | null
  image_partage_url: string | null
}

export interface LocalizedSeo {
  title: string | null
  description: string | null
  imageUrl: string | null
}

export async function getPublishedSeo(locale: Locale): Promise<LocalizedSeo | null> {
  try {
    const { data, error } = await createPublicClient()
      .from('seo')
      .select('titre_fr, titre_en, description_fr, description_en, image_partage_url')
      .eq('id', 1)
      .eq('publie', true)
      .maybeSingle()

    if (error || !data) return null
    const record = data as unknown as SeoRecord
    return {
      title: (locale === 'en' ? record.titre_en : null) || record.titre_fr,
      description: (locale === 'en' ? record.description_en : null) || record.description_fr,
      imageUrl: record.image_partage_url,
    }
  } catch {
    return null
  }
}
