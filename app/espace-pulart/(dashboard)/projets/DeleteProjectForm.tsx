'use client'

import type { FormEvent } from 'react'
import { deleteProject } from './actions'

export function DeleteProjectForm({ id }: { id: string }) {
  function confirmDelete(event: FormEvent<HTMLFormElement>) {
    if (!window.confirm('Supprimer ce projet ? Cette action est définitive.')) event.preventDefault()
  }
  return <form action={deleteProject} onSubmit={confirmDelete}>
    <input type="hidden" name="id" value={id} />
    <button type="submit" className="min-h-11 rounded-xl border border-error px-4 font-semibold text-error">Supprimer le projet</button>
  </form>
}
