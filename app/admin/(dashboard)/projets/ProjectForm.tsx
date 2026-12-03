'use client'

import Image from 'next/image'
import { useActionState, useState, type FormEvent } from 'react'
import { AdminField } from '@/components/admin/AdminField'
import { RemoveImageButton } from '@/components/admin/RemoveImageButton'
import { projectSchema, type ProjectFieldErrors } from '@/lib/validations/project'
import { saveProject, type ProjectActionState } from './actions'

type ProjectValues = {
  id?: string; slug?: string; titre_fr?: string; titre_en?: string | null
  description_courte_fr?: string; description_courte_en?: string | null
  description_longue_fr?: string; description_longue_en?: string | null
  image_url?: string; image_alt_fr?: string; image_alt_en?: string | null
  technologies?: string[]; lien_demo?: string | null; lien_code?: string | null
  statut?: 'publie' | 'masque'; ordre?: number
}

const initial: ProjectActionState = { status: 'idle', message: '', fieldErrors: {} }
const control = 'min-h-12 w-full rounded-xl border border-ink/20 bg-page px-4 py-3 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link'

export function ProjectForm({ project }: { project: ProjectValues | null }) {
  const [state, formAction, pending] = useActionState(saveProject, initial)
  const [clientErrors, setClientErrors] = useState<ProjectFieldErrors>({})
  const field = (name: keyof ProjectActionState['fieldErrors']) => clientErrors[name] ?? state.fieldErrors[name]
  function validate(event: FormEvent<HTMLFormElement>) {
    const parsed = projectSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget).entries()))
    if (parsed.success) { setClientErrors({}); return }
    event.preventDefault()
    const errors: ProjectFieldErrors = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (typeof key === 'string') errors[key as keyof ProjectFieldErrors] ??= issue.message
    }
    setClientErrors(errors)
  }
  return <form action={formAction} onSubmit={validate} className="grid gap-6">
    {project?.id && <input type="hidden" name="id" value={project.id} />}
    <input type="hidden" name="currentImageUrl" value={project?.image_url ?? ''} />
    <div className="grid gap-6 md:grid-cols-2">
      <AdminField id="slug" label="Slug (adresse du projet)" error={field('slug')} hint="Exemple : campagne-rebranding"><input id="slug" name="slug" required defaultValue={project?.slug ?? ''} className={control} /></AdminField>
      <AdminField id="order" label="Ordre d’affichage" error={field('order')}><input id="order" name="order" type="number" min="0" max="9999" defaultValue={project?.ordre ?? 0} className={control} /></AdminField>
      <AdminField id="titleFr" label="Titre (français)" error={field('titleFr')}><input id="titleFr" name="titleFr" required defaultValue={project?.titre_fr ?? ''} className={control} /></AdminField>
      <AdminField id="titleEn" label="Titre (anglais)" error={field('titleEn')}><input id="titleEn" name="titleEn" defaultValue={project?.titre_en ?? ''} className={control} /></AdminField>
      <AdminField id="shortFr" label="Description courte (français)" error={field('shortFr')}><textarea id="shortFr" name="shortFr" required rows={3} defaultValue={project?.description_courte_fr ?? ''} className={control} /></AdminField>
      <AdminField id="shortEn" label="Description courte (anglais)" error={field('shortEn')}><textarea id="shortEn" name="shortEn" rows={3} defaultValue={project?.description_courte_en ?? ''} className={control} /></AdminField>
      <AdminField id="longFr" label="Description détaillée (français)" error={field('longFr')}><textarea id="longFr" name="longFr" required rows={6} defaultValue={project?.description_longue_fr ?? ''} className={control} /></AdminField>
      <AdminField id="longEn" label="Description détaillée (anglais)" error={field('longEn')}><textarea id="longEn" name="longEn" rows={6} defaultValue={project?.description_longue_en ?? ''} className={control} /></AdminField>
      <AdminField id="altFr" label="Texte alternatif image (français)" error={field('altFr')}><input id="altFr" name="altFr" required defaultValue={project?.image_alt_fr ?? ''} className={control} /></AdminField>
      <AdminField id="altEn" label="Texte alternatif image (anglais)" error={field('altEn')}><input id="altEn" name="altEn" defaultValue={project?.image_alt_en ?? ''} className={control} /></AdminField>
      <AdminField id="technologies" label="Technologies" error={field('technologies')} hint="Sépare-les par des virgules"><input id="technologies" name="technologies" defaultValue={project?.technologies?.join(', ') ?? ''} className={control} /></AdminField>
      <AdminField id="status" label="Visibilité"><select id="status" name="status" defaultValue={project?.statut ?? 'masque'} className={control}><option value="masque">Masqué</option><option value="publie">Publié</option></select></AdminField>
      <AdminField id="demoUrl" label="Lien de démonstration" error={field('demoUrl')}><input id="demoUrl" name="demoUrl" type="url" defaultValue={project?.lien_demo ?? ''} className={control} /></AdminField>
      <AdminField id="codeUrl" label="Lien du code" error={field('codeUrl')}><input id="codeUrl" name="codeUrl" type="url" defaultValue={project?.lien_code ?? ''} className={control} /></AdminField>
      <AdminField id="image" label="Image du projet" error={field('image')} hint="JPG, PNG ou WebP, 2 Mo maximum">
        {project?.image_url && <>
          <Image src={project.image_url} alt={project.image_alt_fr || project.titre_fr || 'Aperçu du projet'} width={480} height={270} className="h-auto max-h-56 w-fit max-w-full rounded-xl border border-foreground/10 object-contain" />
          <RemoveImageButton target="project" recordId={project.id} imageUrl={project.image_url} />
        </>}
        <input id="image" name="image" type="file" accept="image/jpeg,image/png,image/webp" className={control} />
      </AdminField>
    </div>
    {project?.image_url && <label className="flex min-h-11 items-center gap-3 text-sm text-foreground"><input type="checkbox" name="confirmImageReplacement" className="size-5 accent-link" /> Je confirme le remplacement de l’image actuelle.</label>}
    {state.message && <p role={state.status === 'error' ? 'alert' : 'status'} className={state.status === 'error' ? 'text-error' : 'text-success'}>{state.message}</p>}
    <button type="submit" disabled={pending} className="min-h-12 w-fit rounded-xl bg-accent px-6 font-heading font-bold text-white hover:bg-accent-hover disabled:opacity-60">{pending ? 'Enregistrement…' : project ? 'Enregistrer les modifications' : 'Créer le projet'}</button>
  </form>
}
