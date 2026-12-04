'use client'

import { useActionState, useState, type FormEvent } from 'react'
import { AdminField } from '@/components/admin/AdminField'
import { experienceSchema, type ExperienceFieldErrors } from '@/lib/validations/experience'
import { saveExperience, type ExperienceActionState } from './actions'

type ExperienceValues = {
  id?: string; intitule_fr?: string; intitule_en?: string | null; organisation?: string
  date_debut?: string; date_fin?: string | null; description_fr?: string; description_en?: string | null
  type?: 'experience' | 'formation'; ordre?: number; publie?: boolean
}
const initial: ExperienceActionState = { status: 'idle', message: '', fieldErrors: {} }
const control = 'min-h-12 w-full rounded-xl border border-ink/15 bg-page px-4 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link'

export function ExperienceForm({ experience }: { experience: ExperienceValues | null }) {
  const [state, action, pending] = useActionState(saveExperience, initial)
  const [clientErrors, setClientErrors] = useState<ExperienceFieldErrors>({})
  const field = (name: keyof ExperienceFieldErrors) => clientErrors[name] ?? state.fieldErrors[name]
  function validate(event: FormEvent<HTMLFormElement>) {
    const parsed = experienceSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget).entries()))
    if (parsed.success) { setClientErrors({}); return }
    event.preventDefault()
    const errors: ExperienceFieldErrors = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (typeof key === 'string') errors[key as keyof ExperienceFieldErrors] ??= issue.message
    }
    setClientErrors(errors)
  }
  return <form action={action} onSubmit={validate} className="grid gap-5">
    <input type="hidden" name="id" value={experience?.id ?? ''} />
    <AdminField id="type" label="Type de parcours"><select id="type" name="type" defaultValue={experience?.type ?? 'experience'} className={control}><option value="experience">Expérience professionnelle</option><option value="formation">Formation</option></select></AdminField>
    <AdminField id="titleFr" label="Intitulé (français)" error={field('titleFr')}><input id="titleFr" name="titleFr" required maxLength={150} defaultValue={experience?.intitule_fr ?? ''} className={control} /></AdminField>
    <AdminField id="titleEn" label="Intitulé (anglais)"><input id="titleEn" name="titleEn" maxLength={150} defaultValue={experience?.intitule_en ?? ''} className={control} /></AdminField>
    <AdminField id="organization" label="Établissement ou organisation" error={field('organization')}><input id="organization" name="organization" required maxLength={150} defaultValue={experience?.organisation ?? ''} className={control} /></AdminField>
    <div className="grid gap-5 sm:grid-cols-2">
      <AdminField id="startDate" label="Date de début" error={field('startDate')}><input id="startDate" name="startDate" type="date" required defaultValue={experience?.date_debut ?? ''} className={control} /></AdminField>
      <AdminField id="endDate" label="Date de fin (vide si en cours)" error={field('endDate')}><input id="endDate" name="endDate" type="date" defaultValue={experience?.date_fin ?? ''} className={control} /></AdminField>
    </div>
    <AdminField id="descriptionFr" label="Description (français)" error={field('descriptionFr')}><textarea id="descriptionFr" name="descriptionFr" required maxLength={2000} rows={5} defaultValue={experience?.description_fr ?? ''} className={control} /></AdminField>
    <AdminField id="descriptionEn" label="Description (anglais)"><textarea id="descriptionEn" name="descriptionEn" maxLength={2000} rows={5} defaultValue={experience?.description_en ?? ''} className={control} /></AdminField>
    <AdminField id="order" label="Ordre d’affichage" error={field('order')}><input id="order" name="order" type="number" min="0" max="9999" defaultValue={experience?.ordre ?? 0} className={control} /></AdminField>
    <AdminField id="publish" label="Visibilité"><select id="publish" name="publish" defaultValue={experience?.publie ? 'on' : ''} className={control}><option value="">Masquée</option><option value="on">Publiée</option></select></AdminField>
    {state.message && <p role={state.status === 'error' ? 'alert' : 'status'} className={state.status === 'error' ? 'text-error' : 'text-success'}>{state.message}</p>}
    <button type="submit" disabled={pending} className="min-h-12 w-fit rounded-xl bg-accent px-6 font-heading font-bold text-white hover:bg-accent-hover disabled:opacity-60">{pending ? 'Enregistrement…' : experience ? 'Enregistrer les modifications' : 'Créer le parcours'}</button>
  </form>
}
