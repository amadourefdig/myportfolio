'use client'

import type { FormEvent } from 'react'
import { deleteSkill } from './actions'

export function DeleteSkillForm({ id }: { id: string }) {
  function confirmDelete(event: FormEvent<HTMLFormElement>) {
    if (!window.confirm('Supprimer cette compétence ? Cette action est définitive.')) event.preventDefault()
  }
  return <form action={deleteSkill} onSubmit={confirmDelete}>
    <input type="hidden" name="id" value={id} />
    <button type="submit" className="min-h-11 rounded-xl border border-error px-4 font-semibold text-error">Supprimer la compétence</button>
  </form>
}
