import { cache } from 'react'
import type { Locale } from '@/lib/messages'
import { createPublicClient } from '@/lib/supabase/public'
import type { LocalizedProfile, ProfileRecord } from '@/types/profile'

export const getPublishedProfile = cache(async (locale: Locale): Promise<LocalizedProfile | null> => {
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('profil')
      .select('nom_fr, nom_en, titre_fr, titre_en, accroche_fr, accroche_en, a_propos_fr, a_propos_en, email, whatsapp, url_cv, photo_url, photo_hero_url, photo_galerie_url, logo_url, logo_sombre_url, favicon_url, statut_professionnel')
      .eq('id', 1)
      .eq('publie', true)
      .maybeSingle()

    let profile: ProfileRecord | null = data as unknown as ProfileRecord | null
    if (error) {
      const brandResult = await supabase
        .from('profil')
        .select('nom_fr, nom_en, titre_fr, titre_en, accroche_fr, accroche_en, a_propos_fr, a_propos_en, email, whatsapp, url_cv, photo_url, photo_hero_url, photo_galerie_url, logo_url, favicon_url')
        .eq('id', 1)
        .eq('publie', true)
        .maybeSingle()
      if (!brandResult.error) {
        profile = brandResult.data as unknown as ProfileRecord | null
      } else {
        const galleryResult = await supabase
          .from('profil')
          .select('nom_fr, nom_en, titre_fr, titre_en, accroche_fr, accroche_en, a_propos_fr, a_propos_en, email, whatsapp, url_cv, photo_url, photo_hero_url, photo_galerie_url')
          .eq('id', 1)
          .eq('publie', true)
          .maybeSingle()
        if (galleryResult.error) {
          const heroResult = await supabase
            .from('profil')
            .select('nom_fr, nom_en, titre_fr, titre_en, accroche_fr, accroche_en, a_propos_fr, a_propos_en, email, whatsapp, url_cv, photo_url, photo_hero_url')
            .eq('id', 1)
            .eq('publie', true)
            .maybeSingle()
          if (heroResult.error) {
            const legacyResult = await supabase
              .from('profil')
              .select('nom_fr, nom_en, titre_fr, titre_en, accroche_fr, accroche_en, a_propos_fr, a_propos_en, email, whatsapp, url_cv, photo_url')
              .eq('id', 1)
              .eq('publie', true)
              .maybeSingle()
            if (legacyResult.error) return null
            profile = legacyResult.data as unknown as ProfileRecord | null
          } else {
            profile = heroResult.data as unknown as ProfileRecord | null
          }
        } else {
          profile = galleryResult.data as unknown as ProfileRecord | null
        }
      }
    }

    if (!profile) return null
    return {
      name: (locale === 'en' ? profile.nom_en : null) || profile.nom_fr || '',
      title: (locale === 'en' ? profile.titre_en : null) || profile.titre_fr || '',
      introduction: (locale === 'en' ? profile.accroche_en : null) || profile.accroche_fr || '',
      about: (locale === 'en' ? profile.a_propos_en : null) || profile.a_propos_fr,
      email: profile.email,
      whatsapp: profile.whatsapp,
      cvUrl: profile.url_cv,
      photoUrl: profile.photo_url,
      heroPhotoUrl: profile.photo_hero_url ?? null,
      galleryPhotoUrl: profile.photo_galerie_url ?? null,
      logoUrl: profile.logo_url ?? null,
      darkLogoUrl: profile.logo_sombre_url ?? null,
      faviconUrl: profile.favicon_url ?? null,
      professionalStatus: profile.statut_professionnel ?? null,
    }
  } catch {
    return null
  }
})
