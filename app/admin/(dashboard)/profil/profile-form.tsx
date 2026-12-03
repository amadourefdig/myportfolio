'use client'

import { useActionState, useState, type FormEvent } from 'react'
import Image from 'next/image'
import { AlertCircle, CheckCircle2 } from 'lucide-react'
import { AdminField } from '@/components/admin/AdminField'
import { RemoveImageButton } from '@/components/admin/RemoveImageButton'
import {
  profileFieldErrorsFromZod,
  profileSchema,
  profileValuesFromFormData,
  type ProfileFieldErrors,
} from '@/lib/validations/profile'
import type { ProfileRecord } from '@/types/profile'
import { saveProfile, type ProfileActionState } from './actions'

const initialState: ProfileActionState = { status: 'idle', message: '', fieldErrors: {} }
const inputClassName = 'min-h-12 w-full rounded-xl border border-ink/20 bg-page px-4 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link'

interface ProfileFormProps {
  profile: ProfileRecord | null
}

export function ProfileForm({ profile }: ProfileFormProps) {
  const [state, action, pending] = useActionState(saveProfile, initialState)
  const [language, setLanguage] = useState<'fr' | 'en'>('fr')
  const [clientErrors, setClientErrors] = useState<ProfileFieldErrors>({})
  const errors = { ...state.fieldErrors, ...clientErrors }

  function validateBeforeSubmit(event: FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget)
    const result = profileSchema.safeParse(profileValuesFromFormData(formData))

    if (!result.success) {
      event.preventDefault()
      setClientErrors(profileFieldErrorsFromZod(result.error))
      return
    }

    setClientErrors({})
  }

  return (
    <form action={action} onSubmit={validateBeforeSubmit} className="grid gap-8" encType="multipart/form-data">
      <div>
        <div className="mb-6 flex gap-2" role="tablist" aria-label="Langue des champs du profil">
          <button type="button" role="tab" aria-controls="profile-fr-panel" aria-selected={language === 'fr'} className="min-h-11 rounded-full border-2 border-link px-5 font-heading text-sm font-semibold text-link aria-selected:bg-link aria-selected:text-on-link" onClick={() => setLanguage('fr')}>FR</button>
          <button type="button" role="tab" aria-controls="profile-en-panel" aria-selected={language === 'en'} className="min-h-11 rounded-full border-2 border-link px-5 font-heading text-sm font-semibold text-link aria-selected:bg-link aria-selected:text-on-link" onClick={() => setLanguage('en')}>EN</button>
        </div>

        <div id="profile-fr-panel" hidden={language !== 'fr'} className="grid gap-6" role="tabpanel" aria-label="Contenu français">
              <AdminField id="nameFr" label="Nom affiché (français)" error={errors.nameFr}>
                <input id="nameFr" name="nameFr" autoComplete="name" maxLength={100} defaultValue={profile?.nom_fr ?? ''} aria-required="true" aria-invalid={Boolean(errors.nameFr)} aria-describedby={errors.nameFr ? 'nameFr-error' : undefined} className={inputClassName} />
              </AdminField>
              <AdminField id="titleFr" label="Titre professionnel (français)" error={errors.titleFr}>
                <input id="titleFr" name="titleFr" maxLength={160} defaultValue={profile?.titre_fr ?? ''} aria-required="true" aria-invalid={Boolean(errors.titleFr)} aria-describedby={errors.titleFr ? 'titleFr-error' : undefined} className={inputClassName} />
              </AdminField>
              <AdminField id="introductionFr" label="Accroche (français)" error={errors.introductionFr}>
                <textarea id="introductionFr" name="introductionFr" maxLength={500} rows={3} defaultValue={profile?.accroche_fr ?? ''} aria-required="true" aria-invalid={Boolean(errors.introductionFr)} aria-describedby={errors.introductionFr ? 'introductionFr-error' : undefined} className={inputClassName} />
              </AdminField>
              <AdminField id="aboutFr" label="À propos (français)" error={errors.aboutFr} hint="Facultatif · 4 000 caractères maximum.">
                <textarea id="aboutFr" name="aboutFr" maxLength={4000} rows={6} defaultValue={profile?.a_propos_fr ?? ''} aria-invalid={Boolean(errors.aboutFr)} aria-describedby={errors.aboutFr ? 'aboutFr-error' : 'aboutFr-hint'} className={inputClassName} />
              </AdminField>
        </div>
        <div id="profile-en-panel" hidden={language !== 'en'} className="grid gap-6" role="tabpanel" aria-label="Contenu anglais">
              <AdminField id="nameEn" label="Nom affiché (anglais)" error={errors.nameEn} hint="Facultatif · le français sera utilisé si ce champ est vide.">
                <input id="nameEn" name="nameEn" autoComplete="name" maxLength={100} defaultValue={profile?.nom_en ?? ''} aria-invalid={Boolean(errors.nameEn)} aria-describedby={errors.nameEn ? 'nameEn-error' : 'nameEn-hint'} className={inputClassName} />
              </AdminField>
              <AdminField id="titleEn" label="Titre professionnel (anglais)" error={errors.titleEn} hint="Facultatif · le français sera utilisé si ce champ est vide.">
                <input id="titleEn" name="titleEn" maxLength={160} defaultValue={profile?.titre_en ?? ''} aria-invalid={Boolean(errors.titleEn)} aria-describedby={errors.titleEn ? 'titleEn-error' : 'titleEn-hint'} className={inputClassName} />
              </AdminField>
              <AdminField id="introductionEn" label="Accroche (anglais)" error={errors.introductionEn} hint="Facultatif · le français sera utilisé si ce champ est vide.">
                <textarea id="introductionEn" name="introductionEn" maxLength={500} rows={3} defaultValue={profile?.accroche_en ?? ''} aria-invalid={Boolean(errors.introductionEn)} aria-describedby={errors.introductionEn ? 'introductionEn-error' : 'introductionEn-hint'} className={inputClassName} />
              </AdminField>
              <AdminField id="aboutEn" label="À propos (anglais)" error={errors.aboutEn} hint="Facultatif · le français sera utilisé si ce champ est vide.">
                <textarea id="aboutEn" name="aboutEn" maxLength={4000} rows={6} defaultValue={profile?.a_propos_en ?? ''} aria-invalid={Boolean(errors.aboutEn)} aria-describedby={errors.aboutEn ? 'aboutEn-error' : 'aboutEn-hint'} className={inputClassName} />
              </AdminField>
        </div>
      </div>

      <section className="grid gap-6 border-t border-foreground/10 pt-8" aria-labelledby="profile-contact-heading">
        <h2 id="profile-contact-heading" className="font-heading text-xl font-semibold">Coordonnées</h2>
        <AdminField id="email" label="Adresse e-mail" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={254} defaultValue={profile?.email ?? ''} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} className={inputClassName} />
        </AdminField>
        <AdminField id="whatsapp" label="Numéro WhatsApp" error={errors.whatsapp} hint="Ajoute l’indicatif pays pour créer un lien de contact fiable.">
          <input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" maxLength={32} defaultValue={profile?.whatsapp ?? ''} aria-invalid={Boolean(errors.whatsapp)} aria-describedby={errors.whatsapp ? 'whatsapp-error' : 'whatsapp-hint'} className={inputClassName} />
        </AdminField>
      </section>

      <section className="grid gap-6 border-t border-foreground/10 pt-8" aria-labelledby="profile-status-heading">
        <h2 id="profile-status-heading" className="font-heading text-xl font-semibold">Badge professionnel</h2>
        <AdminField id="professionalStatus" label="Situation actuelle" error={errors.professionalStatus} hint="Facultatif · le badge apparaîtra sur le portfolio public.">
          <select id="professionalStatus" name="professionalStatus" defaultValue={profile?.statut_professionnel ?? ''} aria-invalid={Boolean(errors.professionalStatus)} className={inputClassName}>
            <option value="">Aucun badge</option>
            <option value="en_poste">En poste</option>
            <option value="en_stage">En stage</option>
            <option value="disponible">Disponible</option>
            <option value="freelance">Disponible en freelance</option>
          </select>
        </AdminField>
      </section>

      <section className="grid gap-6 border-t border-foreground/10 pt-8" aria-labelledby="profile-files-heading">
        <h2 id="profile-files-heading" className="font-heading text-xl font-semibold">Photos, identité visuelle et CV</h2>
        <AdminField id="logo" label="Logo de la barre de navigation" error={errors.logo} hint="PNG ou WebP avec fond transparent conseillé · 2 Mo maximum.">
          {profile?.logo_url && <><Image src={profile.logo_url} alt="Aperçu du logo de Pulart" width={160} height={64} className="h-16 w-fit max-w-40 rounded-lg border border-foreground/10 bg-surface object-contain p-2" /><a href={profile.logo_url} target="_blank" rel="noreferrer" className="min-h-11 w-fit text-link underline underline-offset-4">Ouvrir le logo actuel</a><RemoveImageButton target="logo_url" imageUrl={profile.logo_url} /></>}
          <input id="logo" name="logo" type="file" accept="image/png,image/webp" aria-invalid={Boolean(errors.logo)} aria-describedby={errors.logo ? 'logo-error' : 'logo-hint'} className="min-h-12 w-full rounded-xl border border-ink/20 bg-page p-2 text-sm text-foreground file:mr-4 file:min-h-9 file:rounded-lg file:border-0 file:bg-link file:px-3 file:font-semibold file:text-on-link" />
          {profile?.logo_url && <label className="flex min-h-11 items-center gap-3 text-sm text-foreground"><input name="confirmLogoReplacement" type="checkbox" className="size-5 accent-link" />Je confirme le remplacement du logo actuel.</label>}
        </AdminField>
        <AdminField id="logoDark" label="Logo pour le mode sombre" error={errors.logoDark} hint="Facultatif · affiché quand le thème sombre est actif · PNG ou WebP · 2 Mo maximum.">
          {profile?.logo_sombre_url && <><Image src={profile.logo_sombre_url} alt="Aperçu du logo Pulart pour le mode sombre" width={160} height={64} className="h-16 w-fit max-w-40 rounded-lg border border-foreground/10 bg-surface object-contain p-2" /><a href={profile.logo_sombre_url} target="_blank" rel="noreferrer" className="min-h-11 w-fit text-link underline underline-offset-4">Ouvrir le logo sombre actuel</a><RemoveImageButton target="logo_sombre_url" imageUrl={profile.logo_sombre_url} /></>}
          <input id="logoDark" name="logoDark" type="file" accept="image/png,image/webp" aria-invalid={Boolean(errors.logoDark)} aria-describedby={errors.logoDark ? 'logoDark-error' : 'logoDark-hint'} className="min-h-12 w-full rounded-xl border border-ink/20 bg-page p-2 text-sm text-foreground file:mr-4 file:min-h-9 file:rounded-lg file:border-0 file:bg-link file:px-3 file:font-semibold file:text-on-link" />
          {profile?.logo_sombre_url && <label className="flex min-h-11 items-center gap-3 text-sm text-foreground"><input name="confirmLogoDarkReplacement" type="checkbox" className="size-5 accent-link" />Je confirme le remplacement du logo sombre actuel.</label>}
        </AdminField>
        <AdminField id="favicon" label="Favicon et icône de l’application" error={errors.favicon} hint="PNG carré · 512 Ko maximum. Cette image sert aussi d’icône quand tu ajoutes l’Admin à l’écran d’accueil ou aux favoris. Si tu n’en ajoutes pas, le favicon Pulart par défaut est utilisé.">
          {profile?.favicon_url && <><a href={profile.favicon_url} target="_blank" rel="noreferrer" className="min-h-11 w-fit text-link underline underline-offset-4">Voir le favicon actuel</a><RemoveImageButton target="favicon_url" imageUrl={profile.favicon_url} /></>}
          <input id="favicon" name="favicon" type="file" accept="image/png" aria-invalid={Boolean(errors.favicon)} aria-describedby={errors.favicon ? 'favicon-error' : 'favicon-hint'} className="min-h-12 w-full rounded-xl border border-ink/20 bg-page p-2 text-sm text-foreground file:mr-4 file:min-h-9 file:rounded-lg file:border-0 file:bg-link file:px-3 file:font-semibold file:text-on-link" />
          {profile?.favicon_url && <label className="flex min-h-11 items-center gap-3 text-sm text-foreground"><input name="confirmFaviconReplacement" type="checkbox" className="size-5 accent-link" />Je confirme le remplacement du favicon actuel.</label>}
        </AdminField>
        <AdminField id="photo" label="Photo de profil" error={errors.photo} hint="JPG, PNG ou WebP · 2 Mo maximum.">
          {profile?.photo_url && <><a href={profile.photo_url} target="_blank" rel="noreferrer" className="min-h-11 w-fit text-link underline underline-offset-4">Voir la photo actuelle</a><RemoveImageButton target="photo_url" imageUrl={profile.photo_url} /></>}
          <input id="photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" aria-invalid={Boolean(errors.photo)} aria-describedby={errors.photo ? 'photo-error' : 'photo-hint'} className="min-h-12 w-full rounded-xl border border-ink/20 bg-page p-2 text-sm text-foreground file:mr-4 file:min-h-9 file:rounded-lg file:border-0 file:bg-link file:px-3 file:font-semibold file:text-on-link" />
          {profile?.photo_url && <label className="flex min-h-11 items-center gap-3 text-sm text-foreground"><input name="confirmPhotoReplacement" type="checkbox" className="size-5 accent-link" />Je confirme le remplacement de la photo actuelle.</label>}
        </AdminField>
        <AdminField id="heroPhoto" label="Photo du Hero" error={errors.heroPhoto} hint="Image différente de la photo À propos · JPG, PNG ou WebP · 2 Mo maximum. Elle s’affiche en entier, sans recadrage.">
          {profile?.photo_hero_url && <><a href={profile.photo_hero_url} target="_blank" rel="noreferrer" className="min-h-11 w-fit text-link underline underline-offset-4">Voir la photo actuelle du Hero</a><RemoveImageButton target="photo_hero_url" imageUrl={profile.photo_hero_url} /></>}
          <input id="heroPhoto" name="heroPhoto" type="file" accept="image/jpeg,image/png,image/webp" aria-invalid={Boolean(errors.heroPhoto)} aria-describedby={errors.heroPhoto ? 'heroPhoto-error' : 'heroPhoto-hint'} className="min-h-12 w-full rounded-xl border border-ink/20 bg-page p-2 text-sm text-foreground file:mr-4 file:min-h-9 file:rounded-lg file:border-0 file:bg-link file:px-3 file:font-semibold file:text-on-link" />
          {profile?.photo_hero_url && <label className="flex min-h-11 items-center gap-3 text-sm text-foreground"><input name="confirmHeroPhotoReplacement" type="checkbox" className="size-5 accent-link" />Je confirme le remplacement de la photo du Hero.</label>}
        </AdminField>
        <AdminField id="galleryPhoto" label="Photo centrale de la Galerie" error={errors.galleryPhoto} hint="Choisis librement une photo qui sera affichée au centre de la Galerie · JPG, PNG ou WebP · 2 Mo maximum.">
          {profile?.photo_galerie_url && <><a href={profile.photo_galerie_url} target="_blank" rel="noreferrer" className="min-h-11 w-fit text-link underline underline-offset-4">Voir la photo actuelle de la Galerie</a><RemoveImageButton target="photo_galerie_url" imageUrl={profile.photo_galerie_url} /></>}
          <input id="galleryPhoto" name="galleryPhoto" type="file" accept="image/jpeg,image/png,image/webp" aria-invalid={Boolean(errors.galleryPhoto)} aria-describedby={errors.galleryPhoto ? 'galleryPhoto-error' : 'galleryPhoto-hint'} className="min-h-12 w-full rounded-xl border border-ink/20 bg-page p-2 text-sm text-foreground file:mr-4 file:min-h-9 file:rounded-lg file:border-0 file:bg-link file:px-3 file:font-semibold file:text-on-link" />
          {profile?.photo_galerie_url && <label className="flex min-h-11 items-center gap-3 text-sm text-foreground"><input name="confirmGalleryPhotoReplacement" type="checkbox" className="size-5 accent-link" />Je confirme le remplacement de la photo centrale de la Galerie.</label>}
        </AdminField>
        <AdminField id="cv" label="CV (PDF)" error={errors.cv} hint="PDF uniquement · 5 Mo maximum.">
          {profile?.url_cv && <a href={profile.url_cv} target="_blank" rel="noreferrer" className="min-h-11 w-fit text-link underline underline-offset-4">Voir le CV actuel</a>}
          <input id="cv" name="cv" type="file" accept="application/pdf" aria-invalid={Boolean(errors.cv)} aria-describedby={errors.cv ? 'cv-error' : 'cv-hint'} className="min-h-12 w-full rounded-xl border border-ink/20 bg-page p-2 text-sm text-foreground file:mr-4 file:min-h-9 file:rounded-lg file:border-0 file:bg-link file:px-3 file:font-semibold file:text-on-link" />
          {profile?.url_cv && <label className="flex min-h-11 items-center gap-3 text-sm text-foreground"><input name="confirmCvReplacement" type="checkbox" className="size-5 accent-link" />Je confirme le remplacement du CV actuel.</label>}
        </AdminField>
      </section>

      <label className="flex min-h-12 items-center gap-3 rounded-xl border border-foreground/10 p-4 font-medium">
        <input name="publish" type="checkbox" defaultChecked={profile?.publie ?? false} className="size-5 accent-link" />
        Publier mon profil sur le portfolio
      </label>

      {state.message && (
        <p role={state.status === 'error' ? 'alert' : 'status'} className={state.status === 'error' ? 'flex items-center gap-2 font-medium text-error' : 'flex items-center gap-2 font-medium text-success'}>
          {state.status === 'error' ? <AlertCircle aria-hidden="true" className="size-5 shrink-0" /> : <CheckCircle2 aria-hidden="true" className="size-5 shrink-0" />}
          {state.message}
        </p>
      )}

      <button type="submit" disabled={pending} className="min-h-12 w-fit rounded-xl bg-accent px-6 font-heading text-lg font-bold text-white transition-colors hover:bg-accent-hover active:bg-accent-active disabled:cursor-not-allowed disabled:opacity-50">
        {pending ? 'Enregistrement…' : 'Enregistrer le profil'}
      </button>
    </form>
  )
}
