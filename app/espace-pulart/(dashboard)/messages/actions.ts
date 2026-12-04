'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/require-admin'

function validId(formData: FormData) {
  const id = formData.get('id')
  return typeof id === 'string' && /^[0-9a-f-]{36}$/i.test(id) ? id : null
}

export async function updateMessageStatus(formData: FormData) {
  const { supabase } = await requireAdmin()
  const id = validId(formData)
  const status = formData.get('status')
  if (!id || (status !== 'lu' && status !== 'non_lu')) return
  await supabase.from('messages').update({ statut: status, modifie_le: new Date().toISOString() }).eq('id', id)
  revalidatePath('/espace-pulart/messages')
}

export async function deleteMessage(formData: FormData) {
  const { supabase } = await requireAdmin()
  const id = validId(formData)
  if (!id) return
  await supabase.from('messages').delete().eq('id', id)
  revalidatePath('/espace-pulart/messages')
}
