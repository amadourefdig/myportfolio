'use client'

import { deleteResource } from './actions'

export function DeleteResourceButton({ id }: { id: string }) {
  return <form action={deleteResource} onSubmit={(event) => { if (!window.confirm('Supprimer définitivement cette ressource ?')) event.preventDefault() }}>
    <input type="hidden" name="id" value={id} />
    <button className="min-h-11 rounded-lg border border-error/40 px-3 text-sm font-semibold text-error">Supprimer</button>
  </form>
}
