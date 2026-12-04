'use client'

import { useActionState, useState, type FormEvent } from 'react'
import { AdminField } from '@/components/admin/AdminField'
import { RemoveImageButton } from '@/components/admin/RemoveImageButton'
import { seoSchema, type SeoFieldErrors } from '@/lib/validations/seo'
import { saveSeo, type SeoActionState } from './actions'

export interface SeoValues {
  titre_fr: string | null
  titre_en: string | null
  description_fr: string | null
  description_en: string | null
  image_partage_url: string | null
  publie: boolean
}

const initial: SeoActionState = { status: 'idle', message: '', fieldErrors: {} }
const control = 'min-h-12 w-full rounded-xl border border-ink/20 bg-page px-4 py-3 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link'

export function SeoForm({ settings, loadError = '' }: { settings: SeoValues | null; loadError?: string }) {
  const [state, formAction, pending] = useActionState(saveSeo, initial)
  const [clientErrors, setClientErrors] = useState<SeoFieldErrors>({})
  const field = (name: keyof SeoFieldErrors) => clientErrors[name] ?? state.fieldErrors[name]

  function validate(event: FormEvent<HTMLFormElement>) {
    const parsed = seoSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget).entries()))
    if (parsed.success) { setClientErrors({}); return }
    event.preventDefault()
    const errors: SeoFieldErrors = {}
    for (const issue of parsed.error.issues) {
      const name = issue.path[0]
      if (typeof name === 'string') errors[name as keyof SeoFieldErrors] ??= issue.message
    }
    setClientErrors(errors)
  }

  return <form action={formAction} onSubmit={validate} className="glass-surface mt-8 grid gap-6 rounded-3xl p-6 sm:p-8">
    <div className="grid gap-6 md:grid-cols-2">
      <AdminField id="titleFr" label="Titre de la page (français)" error={field('titleFr')} hint="70 caractères maximum.">
        <input id="titleFr" name="titleFr" defaultValue={settings?.titre_fr ?? ''} maxLength={70} className={control} />
      </AdminField>
      <AdminField id="titleEn" label="Titre de la page (anglais)" error={field('titleEn')} hint="Facultatif · reprend le français s’il est vide.">
        <input id="titleEn" name="titleEn" defaultValue={settings?.titre_en ?? ''} maxLength={70} className={control} />
      </AdminField>
      <AdminField id="descriptionFr" label="Description (français)" error={field('descriptionFr')} hint="180 caractères maximum.">
        <textarea id="descriptionFr" name="descriptionFr" defaultValue={settings?.description_fr ?? ''} maxLength={180} rows={4} className={control} />
      </AdminField>
      <AdminField id="descriptionEn" label="Description (anglais)" error={field('descriptionEn')} hint="Facultatif · reprend le français si elle est vide.">
        <textarea id="descriptionEn" name="descriptionEn" defaultValue={settings?.description_en ?? ''} maxLength={180} rows={4} className={control} />
      </AdminField>
    </div>
    <AdminField id="imageUrl" label="Image de partage" error={field('imageUrl')} hint="URL HTTPS ou HTTP. Laisse vide pour utiliser la photo du Hero.">
      {settings?.image_partage_url && <RemoveImageButton target="seo" imageUrl={settings.image_partage_url} />}
      <input id="imageUrl" name="imageUrl" type="url" defaultValue={settings?.image_partage_url ?? ''} className={control} />
    </AdminField>
    <label htmlFor="publishSeo" className="flex min-h-11 items-center gap-3 text-foreground">
      <input id="publishSeo" name="publish" type="checkbox" defaultChecked={settings?.publie ?? false} className="size-5 accent-link" />
      Publier ces métadonnées sur les pages de partage
    </label>
    {loadError && <p role="alert" className="text-error">{loadError}</p>}
    {state.message && <p role={state.status === 'error' ? 'alert' : 'status'} className={state.status === 'error' ? 'text-error' : 'text-success'}>{state.message}</p>}
    <button type="submit" disabled={pending || Boolean(loadError)} className="min-h-12 w-fit rounded-xl bg-link px-6 font-heading font-bold text-on-link hover:bg-link/90 disabled:opacity-60">
      {pending ? 'Enregistrement…' : 'Enregistrer les réglages SEO'}
    </button>
  </form>
}
