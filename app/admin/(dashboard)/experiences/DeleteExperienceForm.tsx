'use client'

import type { FormEvent } from 'react'
import { deleteExperience } from './actions'

export function DeleteExperienceForm({ id }: { id: string }) {
  function confirmDelete(event: FormEvent<HTMLFormElement>) {
    if (!window.confirm('Supprimer cet élément du parcours ? Cette action est définitive.')) event.preventDefault()
  }
  return <form action={deleteExperience} onSubmit={confirmDelete}>
    <input type="hidden" name="id" value={id} />
    <button type="submit" className="min-h-11 rounded-xl border border-error px-4 font-semibold text-error">Supprimer cet élément</button>
  </form>
}
