'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/require-admin'

export interface ImageRemovalState {
  status: 'idle' | 'success' | 'error'
  message: string
}

const failure = (message: string): ImageRemovalState => ({ status: 'error', message })

const profileImageColumns = [
  'photo_url',
  'photo_hero_url',
  'photo_galerie_url',
  'logo_url',
  'logo_sombre_url',
  'favicon_url',
] as const

type ProfileImageColumn = typeof profileImageColumns[number]

function getOwnedImagePath(imageUrl: string) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!supabaseUrl || !imageUrl) return null

  try {
    const url = new URL(imageUrl)
    if (url.origin !== new URL(supabaseUrl).origin) return null
    const prefix = '/storage/v1/object/public/images/'
    if (!url.pathname.startsWith(prefix)) return null

    const path = decodeURIComponent(url.pathname.slice(prefix.length))
    if (!path || path.split('/').some((part) => !part || part === '.' || part === '..')) return null
    return path
  } catch {
    return null
  }
}

function hasSameStorageImage(value: unknown, imageUrl: string, imagePath: string) {
  if (typeof value !== 'string' || !value) return false
  if (value === imageUrl) return true
  return getOwnedImagePath(value) === imagePath
}

export async function removePortfolioImage(
  _previous: ImageRemovalState,
  formData: FormData,
): Promise<ImageRemovalState> {
  const { supabase } = await requireAdmin()
  const target = formData.get('target')
  const imageUrl = formData.get('imageUrl')
  const recordId = formData.get('recordId')

  if (typeof imageUrl !== 'string' || !imageUrl || imageUrl.length > 2048) {
    return failure('Image introuvable ou adresse invalide.')
  }

  if (typeof target === 'string' && (profileImageColumns as readonly string[]).includes(target)) {
    const column = target as ProfileImageColumn
    const { data: profile, error: readError } = await supabase.from('profil').select('*').eq('id', 1).maybeSingle()
    if (readError || !profile) return failure('Impossible de charger le profil.')
    if ((profile as Record<string, unknown>)[column] !== imageUrl) return failure('Cette image a déjà été modifiée. Recharge la page.')

    const { error } = await supabase.from('profil').update({ [column]: null }).eq('id', 1)
    if (error) return failure('Impossible de retirer cette image du profil.')
  } else if (target === 'project') {
    if (typeof recordId !== 'string' || !/^[0-9a-f-]{36}$/i.test(recordId)) return failure('Projet introuvable.')
    const { data: project, error: readError } = await supabase.from('projets').select('image_url').eq('id', recordId).maybeSingle()
    if (readError || !project) return failure('Impossible de charger ce projet.')
    if (project.image_url !== imageUrl) return failure('Cette image a déjà été modifiée. Recharge la page.')

    const { error } = await supabase.from('projets').update({ image_url: '' }).eq('id', recordId)
    if (error) return failure('Impossible de retirer l’image du projet.')
  } else if (target === 'gallery-creation') {
    if (typeof recordId !== 'string' || !/^[0-9a-f-]{36}$/i.test(recordId)) return failure('Réalisation introuvable.')
    const { data: creation, error: readError } = await supabase.from('realisations_galerie').select('image_url').eq('id', recordId).maybeSingle()
    if (readError || !creation) return failure('Impossible de charger cette réalisation.')
    if (creation.image_url !== imageUrl) return failure('Cette image a déjà été modifiée. Recharge la page.')

    const { error } = await supabase.from('realisations_galerie').update({ image_url: '', statut: 'masque' }).eq('id', recordId)
    if (error) return failure('Impossible de retirer l’image de la réalisation.')
  } else if (target === 'seo') {
    const { data: seo, error: readError } = await supabase.from('seo').select('image_partage_url').eq('id', 1).maybeSingle()
    if (readError || !seo) return failure('Impossible de charger les réglages de partage.')
    if (seo.image_partage_url !== imageUrl) return failure('Cette image a déjà été modifiée. Recharge la page.')

    const { error } = await supabase.from('seo').update({ image_partage_url: null }).eq('id', 1)
    if (error) return failure('Impossible de retirer l’image des réglages de partage.')
  } else {
    return failure('Emplacement d’image non reconnu.')
  }

  const imagePath = getOwnedImagePath(imageUrl)
  let message = 'Image retirée du portfolio.'

  if (imagePath) {
    const [profileResult, projectsResult, galleryResult, seoResult] = await Promise.all([
      supabase.from('profil').select('*').eq('id', 1).maybeSingle(),
      supabase.from('projets').select('image_url'),
      supabase.from('realisations_galerie').select('image_url'),
      supabase.from('seo').select('image_partage_url').eq('id', 1).maybeSingle(),
    ])
    const canCheckReferences = !profileResult.error && !projectsResult.error && !galleryResult.error && !seoResult.error

    if (!canCheckReferences) {
      message += ' Le fichier est conservé, car ses autres utilisations n’ont pas pu être vérifiées.'
    } else {
      const profile = profileResult.data as Record<string, unknown> | null
      const profileStillUsesImage = profileImageColumns.some((column) => hasSameStorageImage(profile?.[column], imageUrl, imagePath))
      const projectStillUsesImage = projectsResult.data?.some((project) => hasSameStorageImage(project.image_url, imageUrl, imagePath)) ?? false
      const galleryStillUsesImage = galleryResult.data?.some((creation) => hasSameStorageImage(creation.image_url, imageUrl, imagePath)) ?? false
      const seoStillUsesImage = hasSameStorageImage(seoResult.data?.image_partage_url, imageUrl, imagePath)

      if (profileStillUsesImage || projectStillUsesImage || galleryStillUsesImage || seoStillUsesImage) {
        message += ' Le fichier est conservé, car il est encore utilisé ailleurs.'
      } else {
        const { error } = await supabase.storage.from('images').remove([imagePath])
        if (error) message += ' Le fichier reste dans le stockage, car sa suppression a échoué.'
      }
    }
  }

  revalidatePath('/[locale]', 'layout')
  revalidatePath('/[locale]/projets/[slug]', 'page')
  revalidatePath('/espace-pulart', 'layout')
  revalidatePath('/espace-pulart/profil')
  revalidatePath('/espace-pulart/projets')
  revalidatePath('/espace-pulart/realisations')
  revalidatePath('/espace-pulart/seo')

  return { status: 'success', message }
}
