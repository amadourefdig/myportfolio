'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { maintenanceFieldErrors, maintenanceSchema, type MaintenanceFieldErrors } from '@/lib/validations/maintenance'

export interface MaintenanceActionState {
  status: 'idle' | 'success' | 'error'
  message: string
  fieldErrors: MaintenanceFieldErrors
}

const fail = (message: string, fieldErrors: MaintenanceFieldErrors = {}): MaintenanceActionState => ({ status: 'error', message, fieldErrors })

export async function saveMaintenance(_previous: MaintenanceActionState, formData: FormData): Promise<MaintenanceActionState> {
  const { supabase } = await requireAdmin()
  const parsed = maintenanceSchema.safeParse(Object.fromEntries(formData.entries()))
  if (!parsed.success) return fail('Vérifie les champs signalés.', maintenanceFieldErrors(parsed.error))

  const value = parsed.data
  const { error } = await supabase.from('apparence').upsert({
    id: 1,
    maintenance_active: value.enabled,
    maintenance_titre_fr: value.titleFr,
    maintenance_titre_en: value.titleEn,
    maintenance_message_fr: value.messageFr,
    maintenance_message_en: value.messageEn,
    maintenance_cta_fr: value.ctaLabelFr,
    maintenance_cta_en: value.ctaLabelEn,
    maintenance_cta_url: value.ctaUrl,
    modifie_le: new Date().toISOString(),
  }, { onConflict: 'id' })

  if (error) return fail('Enregistrement impossible. Vérifie que la migration Maintenance a été appliquée, puis réessaie.')

  revalidatePath('/espace-pulart/maintenance')
  revalidatePath('/fr')
  revalidatePath('/en')
  revalidatePath('/fr/projets/[slug]', 'page')
  revalidatePath('/en/projets/[slug]', 'page')
  return { status: 'success', message: value.enabled ? 'Le mode maintenance est activé.' : 'Le mode maintenance est désactivé.', fieldErrors: {} }
}
