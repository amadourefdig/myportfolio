'use client'

import { deleteCertification } from './actions'

export function DeleteCertificationButton({ id }: { id: string }) {
  return <form action={deleteCertification} onSubmit={(event) => { if (!window.confirm('Supprimer définitivement cette certification et son attestation ?')) event.preventDefault() }}>
    <input type="hidden" name="id" value={id} />
    <button className="min-h-11 rounded-lg border border-error/40 px-3 text-sm font-semibold text-error">Supprimer</button>
  </form>
}
