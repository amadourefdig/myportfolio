'use client'

import { useActionState, useState, type FormEvent } from 'react'
import { certificationSchema } from '@/lib/validations/certification'
import { saveCertification, type CertificationActionState } from './actions'

const initial: CertificationActionState = { status: 'idle', message: '' }
const control = 'min-h-12 w-full rounded-xl border border-ink/20 bg-page px-4 text-foreground focus-visible:outline-2 focus-visible:outline-link'
interface Certification { id: string; nom_fr: string; nom_en: string | null; organisme_fr: string; organisme_en: string | null; description_fr: string | null; description_en: string | null; date_obtention: string; lien_verification: string | null; chemin_attestation: string | null; afficher_sur_portfolio: boolean; ordre: number }

export function CertificationForm({ certification }: { certification: Certification | null }) {
  const [state, action, pending] = useActionState(saveCertification, initial)
  const [clientError, setClientError] = useState('')
  function validate(event: FormEvent<HTMLFormElement>) {
    const parsed = certificationSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget).entries()))
    if (!parsed.success) { event.preventDefault(); setClientError(parsed.error.issues[0]?.message ?? 'Vérifie les champs.'); return }
    setClientError('')
  }
  return <form action={action} onSubmit={validate} className="grid gap-5" encType="multipart/form-data">
    {certification && <input type="hidden" name="id" value={certification.id} />}
    <div className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 text-sm font-semibold">Nom (français)<input className={control} name="nameFr" required maxLength={160} defaultValue={certification?.nom_fr ?? ''} /></label><label className="grid gap-2 text-sm font-semibold">Nom (anglais)<input className={control} name="nameEn" maxLength={160} defaultValue={certification?.nom_en ?? ''} /></label></div>
    <div className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 text-sm font-semibold">Organisme (français)<input className={control} name="organizationFr" required maxLength={160} defaultValue={certification?.organisme_fr ?? ''} /></label><label className="grid gap-2 text-sm font-semibold">Organisme (anglais)<input className={control} name="organizationEn" maxLength={160} defaultValue={certification?.organisme_en ?? ''} /></label></div>
    <div className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 text-sm font-semibold">Description (français)<textarea className={control} name="descriptionFr" rows={3} maxLength={1000} defaultValue={certification?.description_fr ?? ''} /></label><label className="grid gap-2 text-sm font-semibold">Description (anglais)<textarea className={control} name="descriptionEn" rows={3} maxLength={1000} defaultValue={certification?.description_en ?? ''} /></label></div>
    <label className="grid gap-2 text-sm font-semibold">Date d’obtention<input className={control} name="obtainedAt" type="date" required defaultValue={certification?.date_obtention ?? ''} /></label>
    <label className="grid gap-2 text-sm font-semibold">Lien de vérification (facultatif)<input className={control} name="verificationUrl" type="url" placeholder="https://…" defaultValue={certification?.lien_verification ?? ''} /></label>
    <label className="grid gap-2 text-sm font-semibold">Attestation ou certificat (PDF · 20 Mo maximum)<input className={control} name="file" type="file" accept="application/pdf,.pdf" />{certification?.chemin_attestation && <span className="text-xs font-normal text-muted">Une attestation privée est déjà téléversée.</span>}</label>
    {certification?.chemin_attestation && <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" name="confirmFileReplacement" className="size-5 accent-link" />Confirmer le remplacement de l’attestation</label>}
    <label className="grid gap-2 text-sm font-semibold">Ordre d’affichage<input className={control} name="order" type="number" min={0} max={9999} defaultValue={certification?.ordre ?? 0} /></label>
    <label className="flex min-h-12 items-center gap-3 rounded-xl border border-foreground/10 p-4 font-medium"><input type="checkbox" name="showOnPortfolio" defaultChecked={certification?.afficher_sur_portfolio ?? false} className="size-5 accent-link" />Afficher cette certification sur le portfolio</label>
    {clientError && <p role="alert" className="text-error">{clientError}</p>}{state.message && <p role={state.status === 'error' ? 'alert' : 'status'} className={state.status === 'error' ? 'text-error' : 'text-success'}>{state.message}</p>}
    <button disabled={pending} className="min-h-12 w-fit rounded-xl bg-accent px-5 font-semibold text-white disabled:opacity-60">{pending ? 'Enregistrement…' : certification ? 'Enregistrer la certification' : 'Ajouter la certification'}</button>
  </form>
}
