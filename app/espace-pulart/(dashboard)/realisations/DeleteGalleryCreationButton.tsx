'use client'

import type { FormEvent } from 'react'
import { deleteGalleryCreation } from './actions'

export function DeleteGalleryCreationButton({ id }: { id: string }) {
  function confirmDelete(event: FormEvent<HTMLFormElement>) {
    if (!window.confirm('Supprimer cette réalisation et son image ? Cette action est définitive.')) event.preventDefault()
  }
  return <form action={deleteGalleryCreation} onSubmit={confirmDelete}>
    <input type="hidden" name="id" value={id} />
    <button type="submit" className="min-h-11 rounded-xl border border-error px-4 font-semibold text-error">Supprimer</button>
  </form>
}
