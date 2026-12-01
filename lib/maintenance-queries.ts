import { createPublicClient } from '@/lib/supabase/public'
import type { Locale } from '@/lib/messages'

interface MaintenanceRecord {
  maintenance_active: boolean
  maintenance_titre_fr: string | null
  maintenance_titre_en: string | null
  maintenance_message_fr: string | null
  maintenance_message_en: string | null
  maintenance_cta_fr: string | null
  maintenance_cta_en: string | null
  maintenance_cta_url: string | null
}

export interface MaintenanceCopy {
  title: string
  message: string
  ctaLabel: string
  ctaUrl: string
}

export async function getPublicMaintenance(locale: Locale): Promise<MaintenanceCopy | null> {
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase.from('apparence').select(
      'maintenance_active,maintenance_titre_fr,maintenance_titre_en,maintenance_message_fr,maintenance_message_en,maintenance_cta_fr,maintenance_cta_en,maintenance_cta_url',
    ).eq('id', 1).maybeSingle()
    if (error || !data) return null

    const settings = data as unknown as MaintenanceRecord
    if (!settings.maintenance_active || !settings.maintenance_cta_url) return null

    const title = (locale === 'en' ? settings.maintenance_titre_en : null) || settings.maintenance_titre_fr
    const message = (locale === 'en' ? settings.maintenance_message_en : null) || settings.maintenance_message_fr
    const ctaLabel = (locale === 'en' ? settings.maintenance_cta_en : null) || settings.maintenance_cta_fr
    if (!title || !message || !ctaLabel) return null

    return { title, message, ctaLabel, ctaUrl: settings.maintenance_cta_url }
  } catch {
    return null
  }
}
