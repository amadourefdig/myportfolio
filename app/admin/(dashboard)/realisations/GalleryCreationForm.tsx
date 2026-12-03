'use client'

import Image from 'next/image'
import { useActionState, useState, type FormEvent } from 'react'
import { RemoveImageButton } from '@/components/admin/RemoveImageButton'
import { galleryCreationSchema, type GalleryCreationFieldErrors } from '@/lib/validations/gallery-creation'
import { saveGalleryCreation, type GalleryCreationActionState } from './actions'

interface GalleryCreation {
  id: string
  titre_fr: string
  titre_en: string | null
  categorie_fr: string | null
  categorie_en: string | null
  description_fr: string | null
  description_en: string | null
  image_url: string
  image_alt_fr: string
  image_alt_en: string | null
  statut: 'publie' | 'masque'
  ordre: number
}

const initial: GalleryCreationActionState = { status: 'idle', message: '', fieldErrors: {} }
const control = 'min-h-12 w-full rounded-xl border border-ink/20 bg-page px-4 py-3 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link'

export function GalleryCreationForm({ creation }: { creation: GalleryCreation | null }) {
  const [state, action, pending] = useActionState(saveGalleryCreation, initial)
  const [clientErrors, setClientErrors] = useState<GalleryCreationFieldErrors>({})
  const error = (field: keyof GalleryCreationFieldErrors) => clientErrors[field] ?? state.fieldErrors[field]
  function validate(event: FormEvent<HTMLFormElement>) {
    const parsed = galleryCreationSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget).entries()))
    if (parsed.success) { setClientErrors({}); return }
    event.preventDefault()
    const errors: GalleryCreationFieldErrors = {}
    for (const issue of parsed.error.issues) {
      const field = issue.path[0]
      if (typeof field === 'string') errors[field as keyof GalleryCreationFieldErrors] ??= issue.message
    }
    setClientErrors(errors)
  }
  return <form action={action} onSubmit={validate} className="grid gap-5" encType="multipart/form-data">
    {creation && <input type="hidden" name="id" value={creation.id} />}
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-semibold">Titre (français)<input className={control} name="titleFr" required maxLength={160} defaultValue={creation?.titre_fr ?? ''} aria-invalid={Boolean(error('titleFr'))} />{error('titleFr') && <span className="text-error">{error('titleFr')}</span>}</label>
      <label className="grid gap-2 text-sm font-semibold">Titre (anglais)<input className={control} name="titleEn" maxLength={160} defaultValue={creation?.titre_en ?? ''} aria-invalid={Boolean(error('titleEn'))} />{error('titleEn') && <span className="text-error">{error('titleEn')}</span>}</label>
      <label className="grid gap-2 text-sm font-semibold">Catégorie (français)<input className={control} name="categoryFr" maxLength={80} placeholder="Identité visuelle, affiche…" defaultValue={creation?.categorie_fr ?? ''} /></label>
      <label className="grid gap-2 text-sm font-semibold">Catégorie (anglais)<input className={control} name="categoryEn" maxLength={80} placeholder="Visual identity, poster…" defaultValue={creation?.categorie_en ?? ''} /></label>
      <label className="grid gap-2 text-sm font-semibold">Description (français)<textarea className={control} name="descriptionFr" rows={4} maxLength={1200} defaultValue={creation?.description_fr ?? ''} /></label>
      <label className="grid gap-2 text-sm font-semibold">Description (anglais)<textarea className={control} name="descriptionEn" rows={4} maxLength={1200} defaultValue={creation?.description_en ?? ''} /></label>
      <label className="grid gap-2 text-sm font-semibold">Texte alternatif de l’image (français)<input className={control} name="altFr" required maxLength={250} defaultValue={creation?.image_alt_fr ?? ''} aria-invalid={Boolean(error('altFr'))} />{error('altFr') && <span className="text-error">{error('altFr')}</span>}</label>
      <label className="grid gap-2 text-sm font-semibold">Texte alternatif de l’image (anglais)<input className={control} name="altEn" maxLength={250} defaultValue={creation?.image_alt_en ?? ''} /></label>
      <label className="grid gap-2 text-sm font-semibold">Ordre d’affichage<input className={control} name="order" type="number" min={0} max={9999} defaultValue={creation?.ordre ?? 0} aria-invalid={Boolean(error('order'))} />{error('order') && <span className="text-error">{error('order')}</span>}</label>
      <label className="grid gap-2 text-sm font-semibold">Visibilité<select className={control} name="status" defaultValue={creation?.statut ?? 'masque'}><option value="masque">Masquée</option><option value="publie">Publiée</option></select></label>
    </div>
    <label className="grid gap-2 text-sm font-semibold">Image (JPG, PNG ou WebP · 2 Mo maximum)<input className={control} name="image" type="file" accept="image/jpeg,image/png,image/webp" aria-invalid={Boolean(error('image'))} />{error('image') && <span className="text-error">{error('image')}</span>}</label>
    {creation?.image_url && <div className="grid justify-items-start gap-3">
      <Image src={creation.image_url} alt={creation.image_alt_fr || creation.titre_fr} width={480} height={320} className="h-auto max-h-64 w-fit max-w-full rounded-xl border border-foreground/10 object-contain" />
      <RemoveImageButton target="gallery-creation" recordId={creation.id} imageUrl={creation.image_url} />
    </div>}
    {creation?.image_url && <label className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" name="confirmImageReplacement" className="size-5 accent-link" />Je confirme le remplacement de l’image actuelle.</label>}
    {state.message && <p role={state.status === 'error' ? 'alert' : 'status'} className={state.status === 'error' ? 'text-error' : 'text-success'}>{state.message}</p>}
    <button type="submit" disabled={pending} className="min-h-12 w-fit rounded-xl bg-accent px-6 font-heading font-bold text-white disabled:opacity-60">{pending ? 'Enregistrement…' : creation ? 'Enregistrer la réalisation' : 'Ajouter à la Galerie'}</button>
  </form>
}
