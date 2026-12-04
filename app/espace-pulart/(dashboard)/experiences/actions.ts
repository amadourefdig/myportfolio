'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { experienceFieldErrors, experienceSchema, type ExperienceFieldErrors } from '@/lib/validations/experience'

export interface ExperienceActionState { status: 'idle' | 'success' | 'error'; message: string; fieldErrors: ExperienceFieldErrors }
const fail = (message: string, fieldErrors: ExperienceFieldErrors = {}): ExperienceActionState => ({ status: 'error', message, fieldErrors })

export async function saveExperience(_previous: ExperienceActionState, formData: FormData): Promise<ExperienceActionState> {
  const { supabase } = await requireAdmin()
  const parsed = experienceSchema.safeParse(Object.fromEntries(formData.entries()))
  if (!parsed.success) return fail('Vérifie les champs signalés.', experienceFieldErrors(parsed.error))
  const value = parsed.data
  const payload = {
    intitule_fr: value.titleFr, intitule_en: value.titleEn, organisation: value.organization,
    date_debut: value.startDate, date_fin: value.endDate,
    description_fr: value.descriptionFr, description_en: value.descriptionEn,
    type: value.type, ordre: value.order, publie: value.publish, modifie_le: new Date().toISOString(),
  }
  if (value.id) {
    const { data: existing, error } = await supabase.from('experiences').select('id').eq('id', value.id).maybeSingle()
    if (error || !existing) return fail('L’expérience ou la formation demandée est introuvable.')
  }
  const result = value.id
    ? await supabase.from('experiences').update(payload).eq('id', value.id)
    : await supabase.from('experiences').insert(payload)
  if (result.error) return fail('Enregistrement impossible pour le moment. Réessaie.')
  revalidatePath('/[locale]', 'page')
  revalidatePath('/espace-pulart/experiences')
  return { status: 'success', message: value.id ? 'Parcours enregistré.' : 'Parcours créé.', fieldErrors: {} }
}

export async function deleteExperience(formData: FormData) {
  const { supabase } = await requireAdmin()
  const id = formData.get('id')
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id)) return
  await supabase.from('experiences').delete().eq('id', id)
  revalidatePath('/[locale]', 'page')
  revalidatePath('/espace-pulart/experiences')
}
