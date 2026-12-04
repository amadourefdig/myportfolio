'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { socialLinkFieldErrors, socialLinkSchema, type SocialLinkFieldErrors } from '@/lib/validations/social-link'

export interface SocialLinkActionState { status: 'idle' | 'success' | 'error'; message: string; fieldErrors: SocialLinkFieldErrors }
const fail = (message: string, fieldErrors: SocialLinkFieldErrors = {}): SocialLinkActionState => ({ status: 'error', message, fieldErrors })

export async function saveSocialLink(_previous: SocialLinkActionState, formData: FormData): Promise<SocialLinkActionState> {
  const { supabase } = await requireAdmin()
  const parsed = socialLinkSchema.safeParse(Object.fromEntries(formData.entries()))
  if (!parsed.success) return fail('Vérifie les champs signalés.', socialLinkFieldErrors(parsed.error))
  const value = parsed.data
  const payload = { reseau: value.network, url: value.url, ordre: value.order, publie: value.publish, modifie_le: new Date().toISOString() }
  if (value.id) {
    const { data: existing, error } = await supabase.from('liens_sociaux').select('id').eq('id', value.id).maybeSingle()
    if (error || !existing) return fail('Le lien demandé est introuvable.')
  }
  const result = value.id
    ? await supabase.from('liens_sociaux').update(payload).eq('id', value.id)
    : await supabase.from('liens_sociaux').insert(payload)
  if (result.error) return fail('Enregistrement impossible pour le moment. Réessaie.')
  revalidatePath('/[locale]', 'layout')
  revalidatePath('/espace-pulart/liens-sociaux')
  return { status: 'success', message: value.id ? 'Lien enregistré.' : 'Lien créé.', fieldErrors: {} }
}

export async function deleteSocialLink(formData: FormData) {
  const { supabase } = await requireAdmin()
  const id = formData.get('id')
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id)) return
  await supabase.from('liens_sociaux').delete().eq('id', id)
  revalidatePath('/[locale]', 'layout')
  revalidatePath('/espace-pulart/liens-sociaux')
}
