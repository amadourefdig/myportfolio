'use client'

import { useActionState, useState, type FormEvent } from 'react'
import { AdminField } from '@/components/admin/AdminField'
import { skillSchema, type SkillFieldErrors } from '@/lib/validations/skill'
import { saveSkill, type SkillActionState } from './actions'

type SkillValues = {
  id?: string; nom_fr?: string; nom_en?: string | null; categorie_fr?: string
  categorie_en?: string | null; niveau?: number | null; icone?: string | null
  ordre?: number; publie?: boolean
}

const initial: SkillActionState = { status: 'idle', message: '', fieldErrors: {} }
const control = 'min-h-12 w-full rounded-xl border border-ink/20 bg-page px-4 py-3 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link'
const iconOptions = ['Palette', 'Megaphone', 'PenTool', 'BarChart3', 'Camera', 'Lightbulb'] as const

export function SkillForm({ skill }: { skill: SkillValues | null }) {
  const [state, formAction, pending] = useActionState(saveSkill, initial)
  const [clientErrors, setClientErrors] = useState<SkillFieldErrors>({})
  const field = (name: keyof SkillFieldErrors) => clientErrors[name] ?? state.fieldErrors[name]

  function validate(event: FormEvent<HTMLFormElement>) {
    const parsed = skillSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget).entries()))
    if (parsed.success) { setClientErrors({}); return }
    event.preventDefault()
    const errors: SkillFieldErrors = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (typeof key === 'string') errors[key as keyof SkillFieldErrors] ??= issue.message
    }
    setClientErrors(errors)
  }

  return <form action={formAction} onSubmit={validate} className="grid gap-6">
    {skill?.id && <input type="hidden" name="id" value={skill.id} />}
    <div className="grid gap-6 md:grid-cols-2">
      <AdminField id="nameFr" label="Nom (français)" error={field('nameFr')}><input id="nameFr" name="nameFr" required defaultValue={skill?.nom_fr ?? ''} className={control} /></AdminField>
      <AdminField id="nameEn" label="Nom (anglais)" error={field('nameEn')}><input id="nameEn" name="nameEn" defaultValue={skill?.nom_en ?? ''} className={control} /></AdminField>
      <AdminField id="categoryFr" label="Catégorie (français)" error={field('categoryFr')}><input id="categoryFr" name="categoryFr" required defaultValue={skill?.categorie_fr ?? ''} className={control} /></AdminField>
      <AdminField id="categoryEn" label="Catégorie (anglais)" error={field('categoryEn')}><input id="categoryEn" name="categoryEn" defaultValue={skill?.categorie_en ?? ''} className={control} /></AdminField>
      <AdminField id="level" label="Niveau" error={field('level')} hint="Facultatif, de 1 à 5"><select id="level" name="level" defaultValue={skill?.niveau ?? ''} className={control}><option value="">Non renseigné</option>{[1, 2, 3, 4, 5].map((level) => <option key={level} value={level}>{level} / 5</option>)}</select></AdminField>
      <AdminField id="icon" label="Icône"><select id="icon" name="icon" defaultValue={skill?.icone ?? ''} className={control}><option value="">Aucune</option>{iconOptions.map((icon) => <option key={icon} value={icon}>{icon}</option>)}</select></AdminField>
      <AdminField id="order" label="Ordre d’affichage" error={field('order')}><input id="order" name="order" type="number" min="0" max="9999" defaultValue={skill?.ordre ?? 0} className={control} /></AdminField>
      <AdminField id="publish" label="Visibilité"><select id="publish" name="publish" defaultValue={skill?.publie ? 'on' : ''} className={control}><option value="">Masquée</option><option value="on">Publiée</option></select></AdminField>
    </div>
    {state.message && <p role={state.status === 'error' ? 'alert' : 'status'} className={state.status === 'error' ? 'text-error' : 'text-success'}>{state.message}</p>}
    <button type="submit" disabled={pending} className="min-h-12 w-fit rounded-xl bg-accent px-6 font-heading font-bold text-white hover:bg-accent-hover disabled:opacity-60">{pending ? 'Enregistrement…' : skill ? 'Enregistrer les modifications' : 'Créer la compétence'}</button>
  </form>
}
