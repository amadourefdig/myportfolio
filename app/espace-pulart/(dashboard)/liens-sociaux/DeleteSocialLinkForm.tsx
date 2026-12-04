'use client'

import type { FormEvent } from 'react'
import { deleteSocialLink } from './actions'

export function DeleteSocialLinkForm({ id }: { id: string }) {
  function confirmDelete(event: FormEvent<HTMLFormElement>) {
    if (!window.confirm('Supprimer ce lien social ? Cette action est définitive.')) event.preventDefault()
  }
  return <form action={deleteSocialLink} onSubmit={confirmDelete}>
    <input type="hidden" name="id" value={id} />
    <button type="submit" className="min-h-11 rounded-xl border border-error px-4 font-semibold text-error">Supprimer le lien</button>
  </form>
}
