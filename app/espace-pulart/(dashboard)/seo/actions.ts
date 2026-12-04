'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { seoFieldErrors, seoSchema, type SeoFieldErrors } from '@/lib/validations/seo'

export interface SeoActionState { status: 'idle' | 'success' | 'error'; message: string; fieldErrors: SeoFieldErrors }
const fail = (message: string, fieldErrors: SeoFieldErrors = {}): SeoActionState => ({ status: 'error', message, fieldErrors })

export async function saveSeo(_previous: SeoActionState, formData: FormData): Promise<SeoActionState> {
  const { supabase } = await requireAdmin()
  const parsed = seoSchema.safeParse(Object.fromEntries(formData.entries()))
  if (!parsed.success) return fail('Vérifie les champs signalés.', seoFieldErrors(parsed.error))

  const value = parsed.data
  const { error } = await supabase.from('seo').upsert({
    id: 1,
    titre_fr: value.titleFr,
    titre_en: value.titleEn,
    description_fr: value.descriptionFr,
    description_en: value.descriptionEn,
    image_partage_url: value.imageUrl,
    publie: value.publish,
    modifie_le: new Date().toISOString(),
  }, { onConflict: 'id' })

  if (error) return fail('Enregistrement impossible pour le moment. Réessaie.')
  revalidatePath('/fr')
  revalidatePath('/en')
  revalidatePath('/espace-pulart/seo')
  return { status: 'success', message: 'Réglages SEO enregistrés.', fieldErrors: {} }
}
