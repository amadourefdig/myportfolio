'use client'

import { useActionState, useState, type FormEvent } from 'react'
import { resourceSchema } from '@/lib/validations/resource'
import { saveResource, type ResourceActionState } from './actions'

const initial: ResourceActionState = { status: 'idle', message: '' }
const control = 'min-h-12 w-full rounded-xl border border-ink/20 bg-page px-4 text-foreground focus-visible:outline-2 focus-visible:outline-link'
interface Resource { id: string; titre: string; description: string | null; type: 'fichier' | 'lien'; module: string | null; thematique: string | null; competence_id: string | null; chemin_fichier: string | null; url_externe: string | null }
interface Skill { id: string; nom_fr: string }

export function ResourceForm({ resource, skills }: { resource: Resource | null; skills: Skill[] }) {
  const [state, action, pending] = useActionState(saveResource, initial)
  const [type, setType] = useState(resource?.type ?? 'fichier')
  const [clientError, setClientError] = useState('')
  function validate(event: FormEvent<HTMLFormElement>) {
    const parsed = resourceSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget).entries()))
    if (!parsed.success) { event.preventDefault(); setClientError(parsed.error.issues[0]?.message ?? 'Vérifie les champs.'); return }
    setClientError('')
  }
  return <form action={action} onSubmit={validate} className="grid gap-5" encType="multipart/form-data">
    {resource && <input type="hidden" name="id" value={resource.id} />}
    <label className="grid gap-2 text-sm font-semibold">Titre<input className={control} name="title" required maxLength={160} defaultValue={resource?.titre ?? ''} /></label>
    <label className="grid gap-2 text-sm font-semibold">Description<textarea className={control} name="description" rows={3} maxLength={2000} defaultValue={resource?.description ?? ''} /></label>
    <label className="grid gap-2 text-sm font-semibold">Type de ressource<select className={control} name="type" value={type} onChange={(event) => setType(event.target.value as 'fichier' | 'lien')}><option value="fichier">Fichier pédagogique</option><option value="lien">Lien externe</option></select></label>
    {type === 'fichier' ? <div className="grid gap-2"><label className="text-sm font-semibold" htmlFor="resource-file">Support de cours (PDF, DOCX, PPTX, XLSX · 20 Mo max.)</label><input className={control} id="resource-file" name="file" type="file" accept=".pdf,.docx,.pptx,.xlsx" required={!resource?.chemin_fichier} />{resource?.chemin_fichier && <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" name="confirmFileReplacement" className="size-5 accent-link" />Confirmer le remplacement du fichier</label>}</div> : <label className="grid gap-2 text-sm font-semibold">URL HTTPS<input className={control} name="externalUrl" type="url" defaultValue={resource?.url_externe ?? ''} placeholder="https://…" required /></label>}
    <div className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 text-sm font-semibold">Module<input className={control} name="module" maxLength={120} defaultValue={resource?.module ?? ''} /></label><label className="grid gap-2 text-sm font-semibold">Thématique<input className={control} name="theme" maxLength={120} defaultValue={resource?.thematique ?? ''} /></label></div>
    <label className="grid gap-2 text-sm font-semibold">Compétence associée<select className={control} name="competenceId" defaultValue={resource?.competence_id ?? ''}><option value="">Aucune compétence</option>{skills.map((skill) => <option key={skill.id} value={skill.id}>{skill.nom_fr}</option>)}</select></label>
    {clientError && <p role="alert" className="text-error">{clientError}</p>}{state.message && <p role={state.status === 'error' ? 'alert' : 'status'} className={state.status === 'error' ? 'text-error' : 'text-success'}>{state.message}</p>}
    <button disabled={pending} className="min-h-12 w-fit rounded-xl bg-accent px-5 font-semibold text-white disabled:opacity-60">{pending ? 'Enregistrement…' : resource ? 'Enregistrer les modifications' : 'Ajouter la ressource'}</button>
  </form>
}
