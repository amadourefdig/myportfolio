'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { skillFieldErrors, skillSchema, type SkillFieldErrors } from '@/lib/validations/skill'

export interface SkillActionState { status: 'idle' | 'success' | 'error'; message: string; fieldErrors: SkillFieldErrors }
const fail = (message: string, fieldErrors: SkillFieldErrors = {}): SkillActionState => ({ status: 'error', message, fieldErrors })

export async function saveSkill(_previous: SkillActionState, formData: FormData): Promise<SkillActionState> {
  const { supabase } = await requireAdmin()
  const parsed = skillSchema.safeParse(Object.fromEntries(formData.entries()))
  if (!parsed.success) return fail('Vérifie les champs signalés.', skillFieldErrors(parsed.error))
  const value = parsed.data
  const payload = {
    nom_fr: value.nameFr,
    nom_en: value.nameEn,
    categorie_fr: value.categoryFr,
    categorie_en: value.categoryEn,
    niveau: value.level,
    icone: value.icon,
    ordre: value.order,
    publie: value.publish,
    modifie_le: new Date().toISOString(),
  }

  if (value.id) {
    const { data: existing, error } = await supabase.from('competences').select('id').eq('id', value.id).maybeSingle()
    if (error || !existing) return fail('La compétence demandée est introuvable.')
  }
  const result = value.id
    ? await supabase.from('competences').update(payload).eq('id', value.id)
    : await supabase.from('competences').insert(payload)
  if (result.error) return fail('Enregistrement impossible pour le moment. Réessaie.')

  revalidatePath('/[locale]', 'page')
  revalidatePath('/espace-pulart/competences')
  return { status: 'success', message: value.id ? 'Compétence enregistrée.' : 'Compétence créée.', fieldErrors: {} }
}

export async function deleteSkill(formData: FormData) {
  const { supabase } = await requireAdmin()
  const id = formData.get('id')
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id)) return
  await supabase.from('competences').delete().eq('id', id)
  revalidatePath('/[locale]', 'page')
  revalidatePath('/espace-pulart/competences')
}
