'use server'

import { revalidatePath } from 'next/cache'
import {
  profileFieldErrorsFromZod,
  profileSchema,
  profileValuesFromFormData,
  type ProfileFieldErrors,
} from '@/lib/validations/profile'
import { requireAdmin } from '@/lib/supabase/require-admin'
import type { ProfileRecord } from '@/types/profile'

export interface ProfileActionState {
  status: 'idle' | 'success' | 'error'
  message: string
  fieldErrors: ProfileFieldErrors
}

const failure = (message: string, fieldErrors: ProfileFieldErrors = {}): ProfileActionState => ({
  status: 'error',
  message,
  fieldErrors,
})

function hasExpectedSignature(bytes: Uint8Array, mimeType: string) {
  if (mimeType === 'image/jpeg') return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
  if (mimeType === 'image/png') return [137, 80, 78, 71, 13, 10, 26, 10].every((byte, index) => bytes[index] === byte)
  if (mimeType === 'image/webp') {
    return String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF'
      && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP'
  }
  if (mimeType === 'application/pdf') return String.fromCharCode(...bytes.slice(0, 5)) === '%PDF-'
  return false
}

async function validFileSignature(file: File, requireSquarePng = false) {
  const bytes = new Uint8Array(await file.slice(0, requireSquarePng ? 24 : 12).arrayBuffer())
  if (!hasExpectedSignature(bytes, file.type)) return false
  if (!requireSquarePng) return true
  const dimensions = new DataView(bytes.buffer)
  return dimensions.getUint32(16) > 0 && dimensions.getUint32(16) === dimensions.getUint32(20)
}

function getStoragePath(urlValue: string | null, bucket: 'images' | 'cv') {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!supabaseUrl || !urlValue) return null

  try {
    const expectedOrigin = new URL(supabaseUrl).origin
    const url = new URL(urlValue)
    const prefix = `/storage/v1/object/public/${bucket}/`
    if (url.origin !== expectedOrigin || !url.pathname.startsWith(prefix)) return null

    const path = decodeURIComponent(url.pathname.slice(prefix.length))
    if (!path || path.split('/').some((segment) => !segment || segment === '.' || segment === '..')) return null
    return path
  } catch {
    return null
  }
}

export async function saveProfile(
  _previousState: ProfileActionState,
  formData: FormData,
): Promise<ProfileActionState> {
  const { supabase } = await requireAdmin()
  const parsed = profileSchema.safeParse(profileValuesFromFormData(formData))

  if (!parsed.success) {
    return failure('Vérifie les champs signalés et réessaie.', profileFieldErrorsFromZod(parsed.error))
  }

  const { data: currentData, error: currentError } = await supabase
    .from('profil')
    .select('*')
    .eq('id', 1)
    .maybeSingle()

  if (currentError) return failure('Impossible de charger le profil. Réessaie plus tard.')
  const current = currentData as unknown as ProfileRecord | null
  const { photo, heroPhoto, galleryPhoto, logo, logoDark, favicon, cv } = parsed.data
  const { error: heroColumnError } = await supabase.from('profil').select('photo_hero_url').eq('id', 1).maybeSingle()
  const heroColumnAvailable = !heroColumnError
  if (heroPhoto && !heroColumnAvailable) {
    return failure('La base doit d’abord recevoir la migration de la photo du Hero.', { heroPhoto: 'Migration de la base requise.' })
  }
  const { error: galleryColumnError } = await supabase.from('profil').select('photo_galerie_url').eq('id', 1).maybeSingle()
  const galleryColumnAvailable = !galleryColumnError
  if (galleryPhoto && !galleryColumnAvailable) {
    return failure('La base doit d’abord recevoir la migration de la photo de la Galerie.', { galleryPhoto: 'Migration de la base requise.' })
  }
  const { error: brandColumnsError } = await supabase.from('profil').select('logo_url,favicon_url').eq('id', 1).maybeSingle()
  const brandColumnsAvailable = !brandColumnsError
  if ((logo || favicon) && !brandColumnsAvailable) {
    return failure('La base doit d’abord recevoir la migration du logo et du favicon.', { [logo ? 'logo' : 'favicon']: 'Migration de la base requise.' })
  }
  const { error: darkLogoColumnError } = await supabase.from('profil').select('logo_sombre_url').eq('id', 1).maybeSingle()
  const darkLogoColumnAvailable = !darkLogoColumnError
  if (logoDark && !darkLogoColumnAvailable) {
    return failure('La base doit d’abord recevoir la migration du logo sombre.', { logoDark: 'Migration de la base requise.' })
  }
  const replacePhotoConfirmed = formData.get('confirmPhotoReplacement') === 'on'
  const replaceHeroPhotoConfirmed = formData.get('confirmHeroPhotoReplacement') === 'on'
  const replaceGalleryPhotoConfirmed = formData.get('confirmGalleryPhotoReplacement') === 'on'
  const replaceLogoConfirmed = formData.get('confirmLogoReplacement') === 'on'
  const replaceLogoDarkConfirmed = formData.get('confirmLogoDarkReplacement') === 'on'
  const replaceFaviconConfirmed = formData.get('confirmFaviconReplacement') === 'on'
  const replaceCvConfirmed = formData.get('confirmCvReplacement') === 'on'

  if (photo && current?.photo_url && !replacePhotoConfirmed) {
    return failure('Confirme le remplacement de la photo actuelle.', { photo: 'Confirmation requise.' })
  }
  if (heroPhoto && current?.photo_hero_url && !replaceHeroPhotoConfirmed) {
    return failure('Confirme le remplacement de la photo du Hero.', { heroPhoto: 'Confirmation requise.' })
  }
  if (galleryPhoto && current?.photo_galerie_url && !replaceGalleryPhotoConfirmed) {
    return failure('Confirme le remplacement de la photo centrale de la Galerie.', { galleryPhoto: 'Confirmation requise.' })
  }
  if (logo && current?.logo_url && !replaceLogoConfirmed) {
    return failure('Confirme le remplacement du logo actuel.', { logo: 'Confirmation requise.' })
  }
  if (logoDark && current?.logo_sombre_url && !replaceLogoDarkConfirmed) {
    return failure('Confirme le remplacement du logo sombre actuel.', { logoDark: 'Confirmation requise.' })
  }
  if (favicon && current?.favicon_url && !replaceFaviconConfirmed) {
    return failure('Confirme le remplacement du favicon actuel.', { favicon: 'Confirmation requise.' })
  }
  if (cv && current?.url_cv && !replaceCvConfirmed) {
    return failure('Confirme le remplacement du CV actuel.', { cv: 'Confirmation requise.' })
  }

  try {
    for (const file of [photo, heroPhoto, galleryPhoto, logo, logoDark, favicon, cv]) {
      if (file && !(await validFileSignature(file, file === favicon))) {
        return failure('Le contenu du fichier ne correspond pas à son format.', {
          [file === photo ? 'photo' : file === heroPhoto ? 'heroPhoto' : file === galleryPhoto ? 'galleryPhoto' : file === logo ? 'logo' : file === logoDark ? 'logoDark' : file === favicon ? 'favicon' : 'cv']: 'Fichier invalide.',
        })
      }
    }
  } catch {
    return failure('Impossible de vérifier les fichiers. Réessaie avec un autre fichier.')
  }

  const uploadedFiles: Array<{ bucket: 'images' | 'cv'; path: string }> = []
  let photoUrl = current?.photo_url ?? null
  let heroPhotoUrl = current?.photo_hero_url ?? null
  let galleryPhotoUrl = current?.photo_galerie_url ?? null
  let logoUrl = current?.logo_url ?? null
  let darkLogoUrl = current?.logo_sombre_url ?? null
  let faviconUrl = current?.favicon_url ?? null
  let cvUrl = current?.url_cv ?? null

  async function uploadFile(file: File, bucket: 'images' | 'cv') {
    const extensionByType: Record<string, string> = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/webp': 'webp',
      'application/pdf': 'pdf',
    }
    const path = `${crypto.randomUUID()}.${extensionByType[file.type]}`
    const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
      contentType: file.type,
      upsert: false,
    })
    if (error) throw new Error('upload')
    uploadedFiles.push({ bucket, path: data.path })
    return supabase.storage.from(bucket).getPublicUrl(data.path).data.publicUrl
  }

  try {
    if (photo) photoUrl = await uploadFile(photo, 'images')
    if (heroPhoto) heroPhotoUrl = await uploadFile(heroPhoto, 'images')
    if (galleryPhoto) galleryPhotoUrl = await uploadFile(galleryPhoto, 'images')
    if (logo) logoUrl = await uploadFile(logo, 'images')
    if (logoDark) darkLogoUrl = await uploadFile(logoDark, 'images')
    if (favicon) faviconUrl = await uploadFile(favicon, 'images')
    if (cv) cvUrl = await uploadFile(cv, 'cv')

    const profileUpdate = {
      id: 1,
      publie: parsed.data.publish,
      statut_professionnel: parsed.data.professionalStatus,
      nom_fr: parsed.data.nameFr,
      nom_en: parsed.data.nameEn,
      titre_fr: parsed.data.titleFr,
      titre_en: parsed.data.titleEn,
      accroche_fr: parsed.data.introductionFr,
      accroche_en: parsed.data.introductionEn,
      a_propos_fr: parsed.data.aboutFr,
      a_propos_en: parsed.data.aboutEn,
      email: parsed.data.email,
      whatsapp: parsed.data.whatsapp,
      photo_url: photoUrl,
      url_cv: cvUrl,
      ...(heroColumnAvailable ? { photo_hero_url: heroPhotoUrl } : {}),
      ...(galleryColumnAvailable ? { photo_galerie_url: galleryPhotoUrl } : {}),
      ...(brandColumnsAvailable ? { logo_url: logoUrl, favicon_url: faviconUrl } : {}),
      ...(darkLogoColumnAvailable ? { logo_sombre_url: darkLogoUrl } : {}),
    }
    const { error } = await supabase.from('profil').upsert(profileUpdate, { onConflict: 'id' })

    if (error) throw new Error('save')
  } catch {
    await Promise.all(uploadedFiles.map(({ bucket, path }) => supabase.storage.from(bucket).remove([path])))
    return failure('Enregistrement impossible pour le moment. Réessaie plus tard.')
  }

  const oldFilesToRemove = [
    photo && current?.photo_url && replacePhotoConfirmed
      ? { bucket: 'images' as const, path: getStoragePath(current.photo_url, 'images') }
      : null,
    heroPhoto && current?.photo_hero_url && replaceHeroPhotoConfirmed
      ? { bucket: 'images' as const, path: getStoragePath(current.photo_hero_url, 'images') }
      : null,
    galleryPhoto && current?.photo_galerie_url && replaceGalleryPhotoConfirmed
      ? { bucket: 'images' as const, path: getStoragePath(current.photo_galerie_url, 'images') }
      : null,
    logo && current?.logo_url && replaceLogoConfirmed
      ? { bucket: 'images' as const, path: getStoragePath(current.logo_url, 'images') }
      : null,
    logoDark && current?.logo_sombre_url && replaceLogoDarkConfirmed
      ? { bucket: 'images' as const, path: getStoragePath(current.logo_sombre_url, 'images') }
      : null,
    favicon && current?.favicon_url && replaceFaviconConfirmed
      ? { bucket: 'images' as const, path: getStoragePath(current.favicon_url, 'images') }
      : null,
    cv && current?.url_cv && replaceCvConfirmed
      ? { bucket: 'cv' as const, path: getStoragePath(current.url_cv, 'cv') }
      : null,
  ].filter((file): file is { bucket: 'images' | 'cv'; path: string } => Boolean(file?.path))

  await Promise.all(oldFilesToRemove.map(({ bucket, path }) => supabase.storage.from(bucket).remove([path])))
  revalidatePath('/[locale]', 'layout')
  revalidatePath('/espace-pulart', 'layout')

  return { status: 'success', message: 'Profil enregistré.', fieldErrors: {} }
}
