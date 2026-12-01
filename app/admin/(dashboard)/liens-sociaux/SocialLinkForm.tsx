'use client'

import { useActionState, useState, type FormEvent } from 'react'
import { AdminField } from '@/components/admin/AdminField'
import { socialLinkSchema, type SocialLinkFieldErrors } from '@/lib/validations/social-link'
import { saveSocialLink, type SocialLinkActionState } from './actions'

type SocialLinkValues = { id?: string; reseau?: string; url?: string; ordre?: number; publie?: boolean }
const initial: SocialLinkActionState = { status: 'idle', message: '', fieldErrors: {} }
const control = 'min-h-12 w-full rounded-xl border border-ink/15 bg-page px-4 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link'

export function SocialLinkForm({ socialLink }: { socialLink: SocialLinkValues | null }) {
  const [state, formAction, pending] = useActionState(saveSocialLink, initial)
  const [clientErrors, setClientErrors] = useState<SocialLinkFieldErrors>({})
  const field = (name: keyof SocialLinkFieldErrors) => clientErrors[name] ?? state.fieldErrors[name]
  function validate(event: FormEvent<HTMLFormElement>) {
    const parsed = socialLinkSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget).entries()))
    if (parsed.success) { setClientErrors({}); return }
    event.preventDefault()
    const errors: SocialLinkFieldErrors = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (typeof key === 'string') errors[key as keyof SocialLinkFieldErrors] ??= issue.message
    }
    setClientErrors(errors)
  }
  return <form action={formAction} onSubmit={validate} className="grid gap-5">
    <input type="hidden" name="id" value={socialLink?.id ?? ''} />
    <AdminField id="network" label="Réseau social" error={field('network')}><input id="network" name="network" required maxLength={50} placeholder="Instagram, LinkedIn…" defaultValue={socialLink?.reseau ?? ''} className={control} /></AdminField>
    <AdminField id="url" label="Adresse du profil" error={field('url')}><input id="url" name="url" type="url" required maxLength={500} placeholder="https://…" defaultValue={socialLink?.url ?? ''} className={control} /></AdminField>
    <AdminField id="order" label="Ordre d’affichage" error={field('order')}><input id="order" name="order" type="number" min="0" max="9999" defaultValue={socialLink?.ordre ?? 0} className={control} /></AdminField>
    <AdminField id="publish" label="Visibilité"><select id="publish" name="publish" defaultValue={socialLink?.publie ? 'on' : ''} className={control}><option value="">Masqué</option><option value="on">Publié</option></select></AdminField>
    {state.message && <p role={state.status === 'error' ? 'alert' : 'status'} className={state.status === 'error' ? 'text-error' : 'text-success'}>{state.message}</p>}
    <button type="submit" disabled={pending} className="min-h-12 w-fit rounded-xl bg-accent px-6 font-heading font-bold text-white hover:bg-accent-hover disabled:opacity-60">{pending ? 'Enregistrement…' : socialLink ? 'Enregistrer les modifications' : 'Ajouter le lien'}</button>
  </form>
}
