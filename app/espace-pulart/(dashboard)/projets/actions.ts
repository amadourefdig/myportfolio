'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { projectFieldErrors, projectSchema, type ProjectFieldErrors } from '@/lib/validations/project'

export interface ProjectActionState { status: 'idle' | 'success' | 'error'; message: string; fieldErrors: ProjectFieldErrors }
const fail = (message: string, fieldErrors: ProjectFieldErrors = {}): ProjectActionState => ({ status: 'error', message, fieldErrors })

function expectedImage(bytes: Uint8Array, mime: string) {
  if (mime === 'image/jpeg') return bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255
  if (mime === 'image/png') return [137, 80, 78, 71, 13, 10, 26, 10].every((byte, index) => bytes[index] === byte)
  return mime === 'image/webp' && String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP'
}

export async function saveProject(_previous: ProjectActionState, formData: FormData): Promise<ProjectActionState> {
  const { supabase } = await requireAdmin()
  const parsed = projectSchema.safeParse(Object.fromEntries(formData.entries()))
  if (!parsed.success) return fail('Vérifie les champs signalés.', projectFieldErrors(parsed.error))
  const value = parsed.data
  const savedProjectId = value.id
  let currentImageUrl = ''
  if (savedProjectId) {
    const { data: existing, error } = await supabase.from('projets').select('id,image_url').eq('id', savedProjectId).maybeSingle()
    if (error || !existing) return fail('Le projet demandé est introuvable.')
    currentImageUrl = existing.image_url
  }
  if (value.status === 'publie' && (!value.titleEn || !value.shortEn || !value.longEn)) {
    return fail('Un projet doit avoir ses textes français et anglais avant publication.', {
      titleEn: 'Requis pour publier.', shortEn: 'Requis pour publier.', longEn: 'Requis pour publier.',
    })
  }
  if (!value.image && !currentImageUrl && !value.id) return fail('Ajoute une image au projet.', { image: 'Image obligatoire.' })
  if (value.image && currentImageUrl && !value.confirmImageReplacement) return fail('Confirme le remplacement de l’image.', { image: 'Confirmation requise.' })

  let imageUrl = currentImageUrl
  let uploadedPath: string | null = null
  if (value.image) {
    const signature = new Uint8Array(await value.image.slice(0, 12).arrayBuffer())
    if (!expectedImage(signature, value.image.type)) return fail('Le fichier ne correspond pas à une image valide.', { image: 'Image invalide.' })
    const extension = value.image.type === 'image/jpeg' ? 'jpg' : value.image.type === 'image/png' ? 'png' : 'webp'
    uploadedPath = `${crypto.randomUUID()}.${extension}`
    const { data, error } = await supabase.storage.from('images').upload(uploadedPath, value.image, { contentType: value.image.type, upsert: false })
    if (error || !data) return fail('Impossible d’envoyer l’image pour le moment.')
    imageUrl = supabase.storage.from('images').getPublicUrl(data.path).data.publicUrl
  }

  const payload = {
    slug: value.slug, titre_fr: value.titleFr, titre_en: value.titleEn,
    description_courte_fr: value.shortFr, description_courte_en: value.shortEn,
    description_longue_fr: value.longFr, description_longue_en: value.longEn,
    image_url: imageUrl, image_alt_fr: value.altFr, image_alt_en: value.altEn,
    technologies: value.technologies, lien_demo: value.demoUrl, lien_code: value.codeUrl,
    statut: value.status, ordre: value.order, modifie_le: new Date().toISOString(),
  }
  const result = savedProjectId
    ? await supabase.from('projets').update(payload).eq('id', savedProjectId)
    : await supabase.from('projets').insert(payload)
  if (result.error) {
    if (uploadedPath) await supabase.storage.from('images').remove([uploadedPath])
    return fail('Enregistrement impossible. Vérifie notamment que le slug est unique.')
  }

  if (value.image && value.confirmImageReplacement && currentImageUrl) {
    try {
      const url = new URL(currentImageUrl)
      const base = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL!).origin
      const prefix = '/storage/v1/object/public/images/'
      if (url.origin === base && url.pathname.startsWith(prefix)) {
        const oldPath = decodeURIComponent(url.pathname.slice(prefix.length))
        if (oldPath && !oldPath.split('/').some((part) => part === '..')) await supabase.storage.from('images').remove([oldPath])
      }
    } catch { /* L’ancien fichier est conservé si son chemin ne peut pas être vérifié. */ }
  }
  revalidatePath('/[locale]', 'page')
  revalidatePath('/[locale]/projets/[slug]', 'page')
  revalidatePath('/espace-pulart/projets')
  return { status: 'success', message: savedProjectId ? 'Projet enregistré.' : 'Projet créé.', fieldErrors: {} }
}

export async function deleteProject(formData: FormData) {
  const { supabase } = await requireAdmin()
  const id = formData.get('id')
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id)) return
  const { data: row } = await supabase.from('projets').select('image_url').eq('id', id).maybeSingle()
  const { error } = await supabase.from('projets').delete().eq('id', id)
  if (error) return
  if (row?.image_url) {
    try {
      const url = new URL(row.image_url)
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const prefix = '/storage/v1/object/public/images/'
      if (supabaseUrl && url.origin === new URL(supabaseUrl).origin && url.pathname.startsWith(prefix)) {
        const path = decodeURIComponent(url.pathname.slice(prefix.length))
        if (path && !path.split('/').some((part) => part === '..')) await supabase.storage.from('images').remove([path])
      }
    } catch { /* Le projet est supprimé ; un chemin non vérifiable n’est pas transmis au stockage. */ }
  }
  revalidatePath('/[locale]', 'page')
  revalidatePath('/espace-pulart/projets')
}
