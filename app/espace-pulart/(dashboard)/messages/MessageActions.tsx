'use client'

import type { FormEvent } from 'react'
import { deleteMessage, updateMessageStatus } from './actions'

export function MessageActions({ id, unread }: { id: string; unread: boolean }) {
  function confirmDelete(event: FormEvent<HTMLFormElement>) {
    if (!window.confirm('Supprimer définitivement ce message ?')) event.preventDefault()
  }
  return <div className="flex flex-wrap items-center gap-3">
    <form action={updateMessageStatus}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={unread ? 'lu' : 'non_lu'} />
      <button type="submit" className="min-h-11 rounded-xl border border-link px-4 font-semibold text-link hover:bg-link/10">{unread ? 'Marquer comme lu' : 'Marquer comme non lu'}</button>
    </form>
    <form action={deleteMessage} onSubmit={confirmDelete}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="min-h-11 rounded-xl border border-error px-4 font-semibold text-error">Supprimer</button>
    </form>
  </div>
}
