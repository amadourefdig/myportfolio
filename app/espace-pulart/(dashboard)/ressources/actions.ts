'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { resourceSchema } from '@/lib/validations/resource'

export interface ResourceActionState { status: 'idle' | 'success' | 'error'; message: string }
const fail = (message: string): ResourceActionState => ({ status: 'error', message })

function validSignature(bytes: Uint8Array, mime: string) {
  if (mime === 'application/pdf') return String.fromCharCode(...bytes.slice(0, 5)) === '%PDF-'
  return bytes[0] === 0x50 && bytes[1] === 0x4b
}

export async function saveResource(_previous: ResourceActionState, formData: FormData): Promise<ResourceActionState> {
  const { supabase } = await requireAdmin()
  const parsed = resourceSchema.safeParse(Object.fromEntries(formData.entries()))
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? 'Vérifie les champs et réessaie.')
  const value = parsed.data
  let existingPath: string | null = null
  if (value.id) {
    const { data, error } = await supabase.from('ressources').select('chemin_fichier').eq('id', value.id).maybeSingle()
    if (error || !data) return fail('Cette ressource est introuvable.')
    existingPath = data.chemin_fichier
  }
  if (value.type === 'fichier' && existingPath && value.file && !value.confirmFileReplacement) return fail('Confirme le remplacement du fichier actuel.')
  if (value.type === 'fichier' && !value.file && !existingPath) return fail('Ajoute un fichier à cette ressource.')

  let path = value.type === 'fichier' ? existingPath : null
  if (value.file && value.type === 'fichier') {
    const bytes = new Uint8Array(await value.file.slice(0, 8).arrayBuffer())
    if (!validSignature(bytes, value.file.type)) return fail('Le fichier ne correspond pas à son format déclaré.')
    const extension = { 'application/pdf': 'pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx', 'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx' }[value.file.type]
    if (!extension) return fail('Format de fichier non autorisé.')
    path = `${crypto.randomUUID()}.${extension}`
    const { error } = await supabase.storage.from('documents-prives').upload(path, value.file, { contentType: value.file.type, upsert: false })
    if (error) return fail('Impossible de téléverser le fichier. Réessaie.')
  }

  const payload = { titre: value.title, description: value.description, type: value.type, module: value.module, thematique: value.theme, competence_id: value.competenceId, chemin_fichier: path, url_externe: value.type === 'lien' ? value.externalUrl : null }
  const result = value.id
    ? await supabase.from('ressources').update(payload).eq('id', value.id)
    : await supabase.from('ressources').insert(payload)
  if (result.error) {
    if (value.file && path) await supabase.storage.from('documents-prives').remove([path])
    return fail('Enregistrement impossible pour le moment.')
  }
  if (existingPath && path !== existingPath) await supabase.storage.from('documents-prives').remove([existingPath])
  revalidatePath('/espace-pulart/ressources')
  return { status: 'success', message: value.id ? 'Ressource mise à jour.' : 'Ressource ajoutée.' }
}

export async function deleteResource(formData: FormData) {
  const { supabase } = await requireAdmin()
  const id = formData.get('id')
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id)) return
  const { data } = await supabase.from('ressources').select('chemin_fichier').eq('id', id).maybeSingle()
  const { error } = await supabase.from('ressources').delete().eq('id', id)
  if (error) return
  if (data?.chemin_fichier && !data.chemin_fichier.split('/').some((part: string) => part === '..')) await supabase.storage.from('documents-prives').remove([data.chemin_fichier])
  revalidatePath('/espace-pulart/ressources')
}
