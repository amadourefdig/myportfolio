'use client'

import { useActionState, useState, type FormEvent } from 'react'
import { AdminField } from '@/components/admin/AdminField'
import { maintenanceSchema, type MaintenanceFieldErrors } from '@/lib/validations/maintenance'
import { saveMaintenance, type MaintenanceActionState } from './actions'

export interface MaintenanceValues {
  maintenance_active: boolean
  maintenance_titre_fr: string | null
  maintenance_titre_en: string | null
  maintenance_message_fr: string | null
  maintenance_message_en: string | null
  maintenance_cta_fr: string | null
  maintenance_cta_en: string | null
  maintenance_cta_url: string | null
}

const initial: MaintenanceActionState = { status: 'idle', message: '', fieldErrors: {} }
const control = 'min-h-12 w-full rounded-xl border border-ink/20 bg-page px-4 py-3 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link'

export function MaintenanceForm({ settings, loadError = '' }: { settings: MaintenanceValues | null; loadError?: string }) {
  const [state, formAction, pending] = useActionState(saveMaintenance, initial)
  const [clientErrors, setClientErrors] = useState<MaintenanceFieldErrors>({})
  const field = (name: keyof MaintenanceFieldErrors) => clientErrors[name] ?? state.fieldErrors[name]

  function validate(event: FormEvent<HTMLFormElement>) {
    const parsed = maintenanceSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget).entries()))
    if (parsed.success) { setClientErrors({}); return }
    event.preventDefault()
    const errors: MaintenanceFieldErrors = {}
    for (const issue of parsed.error.issues) {
      const name = issue.path[0]
      if (typeof name === 'string') errors[name as keyof MaintenanceFieldErrors] ??= issue.message
    }
    setClientErrors(errors)
  }

  return <form action={formAction} onSubmit={validate} className="glass-surface mt-8 grid gap-8 rounded-3xl p-6 sm:p-8">
    <label htmlFor="maintenanceEnabled" className="flex min-h-12 items-center gap-3 font-heading font-semibold text-foreground">
      <input id="maintenanceEnabled" name="enabled" type="checkbox" defaultChecked={settings?.maintenance_active ?? false} className="size-5 accent-link" />
      Activer la page de maintenance sur le site public
    </label>

    <div className="grid gap-6 border-t border-foreground/10 pt-6">
      <h2 className="font-heading text-xl font-semibold">Contenu français</h2>
      <AdminField id="titleFr" label="Titre" error={field('titleFr')}>
        <input id="titleFr" name="titleFr" defaultValue={settings?.maintenance_titre_fr ?? ''} maxLength={120} className={control} />
      </AdminField>
      <AdminField id="messageFr" label="Message" error={field('messageFr')}>
        <textarea id="messageFr" name="messageFr" defaultValue={settings?.maintenance_message_fr ?? ''} maxLength={500} rows={4} className={control} />
      </AdminField>
      <AdminField id="ctaLabelFr" label="Texte du bouton" error={field('ctaLabelFr')}>
        <input id="ctaLabelFr" name="ctaLabelFr" defaultValue={settings?.maintenance_cta_fr ?? ''} maxLength={60} className={control} />
      </AdminField>
    </div>

    <div className="grid gap-6 border-t border-foreground/10 pt-6">
      <h2 className="font-heading text-xl font-semibold">Contenu anglais</h2>
      <AdminField id="titleEn" label="Titre" error={field('titleEn')}>
        <input id="titleEn" name="titleEn" defaultValue={settings?.maintenance_titre_en ?? ''} maxLength={120} className={control} />
      </AdminField>
      <AdminField id="messageEn" label="Message" error={field('messageEn')}>
        <textarea id="messageEn" name="messageEn" defaultValue={settings?.maintenance_message_en ?? ''} maxLength={500} rows={4} className={control} />
      </AdminField>
      <AdminField id="ctaLabelEn" label="Texte du bouton" error={field('ctaLabelEn')}>
        <input id="ctaLabelEn" name="ctaLabelEn" defaultValue={settings?.maintenance_cta_en ?? ''} maxLength={60} className={control} />
      </AdminField>
    </div>

    <AdminField id="ctaUrl" label="Destination du bouton" error={field('ctaUrl')} hint="Lien interne (par exemple /fr#contact), site externe, e-mail ou téléphone.">
      <input id="ctaUrl" name="ctaUrl" type="text" inputMode="url" defaultValue={settings?.maintenance_cta_url ?? ''} maxLength={500} className={control} />
    </AdminField>

    {loadError && <p role="alert" className="text-error">{loadError}</p>}
    {state.message && <p role={state.status === 'error' ? 'alert' : 'status'} className={state.status === 'error' ? 'text-error' : 'text-success'}>{state.message}</p>}
    <button type="submit" disabled={pending || Boolean(loadError)} className="min-h-12 w-fit rounded-xl bg-link px-6 font-heading font-bold text-on-link hover:bg-link/90 disabled:opacity-60">
      {pending ? 'Enregistrement…' : 'Enregistrer les réglages'}
    </button>
  </form>
}
