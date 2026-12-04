'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { galleryCreationFieldErrors, galleryCreationSchema, type GalleryCreationFieldErrors } from '@/lib/validations/gallery-creation'

export interface GalleryCreationActionState {
  status: 'idle' | 'success' | 'error'
  message: string
  fieldErrors: GalleryCreationFieldErrors
}

const fail = (message: string, fieldErrors: GalleryCreationFieldErrors = {}): GalleryCreationActionState => ({ status: 'error', message, fieldErrors })

function hasValidImageSignature(bytes: Uint8Array, mime: string) {
  if (mime === 'image/jpeg') return bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255
  if (mime === 'image/png') return [137, 80, 78, 71, 13, 10, 26, 10].every((byte, index) => bytes[index] === byte)
  return mime === 'image/webp'
    && String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF'
    && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP'
}

function getOwnedImagePath(imageUrl: string) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!supabaseUrl || !imageUrl) return null
  try {
    const url = new URL(imageUrl)
    const prefix = '/storage/v1/object/public/images/'
    if (url.origin !== new URL(supabaseUrl).origin || !url.pathname.startsWith(prefix)) return null
    const path = decodeURIComponent(url.pathname.slice(prefix.length))
    return path && !path.split('/').some((part) => !part || part === '.' || part === '..') ? path : null
  } catch {
    return null
  }
}

export async function saveGalleryCreation(_previous: GalleryCreationActionState, formData: FormData): Promise<GalleryCreationActionState> {
  const { supabase } = await requireAdmin()
  const parsed = galleryCreationSchema.safeParse(Object.fromEntries(formData.entries()))
  if (!parsed.success) return fail('Vérifie les champs signalés.', galleryCreationFieldErrors(parsed.error))
  const value = parsed.data
  const id = value.id || null
  let currentImageUrl = ''

  if (id) {
    const { data, error } = await supabase.from('realisations_galerie').select('id,image_url').eq('id', id).maybeSingle()
    if (error || !data) return fail('Cette réalisation est introuvable.')
    currentImageUrl = data.image_url
  }
  if (value.image && currentImageUrl && !value.confirmImageReplacement) {
    return fail('Confirme le remplacement de l’image.', { image: 'Confirmation requise.' })
  }
  if (value.status === 'publie' && !value.image && !currentImageUrl) {
    return fail('Ajoute une image avant de publier.', { image: 'Image obligatoire pour publier.' })
  }

  let imageUrl = currentImageUrl
  let uploadedPath: string | null = null
  if (value.image) {
    const signature = new Uint8Array(await value.image.slice(0, 12).arrayBuffer())
    if (!hasValidImageSignature(signature, value.image.type)) return fail('Le fichier ne correspond pas à une image valide.', { image: 'Image invalide.' })
    const extension = value.image.type === 'image/jpeg' ? 'jpg' : value.image.type === 'image/png' ? 'png' : 'webp'
    uploadedPath = `realisations/${crypto.randomUUID()}.${extension}`
    const { data, error } = await supabase.storage.from('images').upload(uploadedPath, value.image, { contentType: value.image.type, upsert: false })
    if (error || !data) return fail('Impossible d’envoyer l’image pour le moment.')
    imageUrl = supabase.storage.from('images').getPublicUrl(data.path).data.publicUrl
  }

  const payload = {
    titre_fr: value.titleFr,
    titre_en: value.titleEn,
    categorie_fr: value.categoryFr,
    categorie_en: value.categoryEn,
    description_fr: value.descriptionFr,
    description_en: value.descriptionEn,
    image_url: imageUrl,
    image_alt_fr: value.altFr,
    image_alt_en: value.altEn,
    statut: value.status,
    ordre: value.order,
  }
  const result = id
    ? await supabase.from('realisations_galerie').update(payload).eq('id', id)
    : await supabase.from('realisations_galerie').insert(payload)

  if (result.error) {
    if (uploadedPath) await supabase.storage.from('images').remove([uploadedPath])
    return fail('Enregistrement impossible pour le moment.')
  }
  if (uploadedPath && currentImageUrl) {
    const oldPath = getOwnedImagePath(currentImageUrl)
    if (oldPath) await supabase.storage.from('images').remove([oldPath])
  }

  revalidatePath('/[locale]', 'page')
  revalidatePath('/espace-pulart/realisations')
  return { status: 'success', message: id ? 'Réalisation mise à jour.' : 'Réalisation ajoutée.', fieldErrors: {} }
}

export async function deleteGalleryCreation(formData: FormData) {
  const { supabase } = await requireAdmin()
  const id = formData.get('id')
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id)) return
  const { data } = await supabase.from('realisations_galerie').select('image_url').eq('id', id).maybeSingle()
  const { error } = await supabase.from('realisations_galerie').delete().eq('id', id)
  if (error) return
  if (data?.image_url) {
    const imagePath = getOwnedImagePath(data.image_url)
    if (imagePath) await supabase.storage.from('images').remove([imagePath])
  }
  revalidatePath('/[locale]', 'page')
  revalidatePath('/espace-pulart/realisations')
}
