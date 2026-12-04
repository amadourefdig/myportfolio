'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Trash2 } from 'lucide-react'
import { removePortfolioImage, type ImageRemovalState } from '@/app/espace-pulart/(dashboard)/images/actions'

interface RemoveImageButtonProps {
  target: string
  imageUrl: string
  recordId?: string
}

const initialState: ImageRemovalState = { status: 'idle', message: '' }

export function RemoveImageButton({ target, imageUrl, recordId }: RemoveImageButtonProps) {
  const [state, setState] = useState(initialState)
  const [pending, startTransition] = useTransition()
  const router = useRouter()

  function removeImage() {
    if (!window.confirm('Supprimer cette image du portfolio ? Cette action ne peut pas être annulée.')) return

    const formData = new FormData()
    formData.set('target', target)
    formData.set('imageUrl', imageUrl)
    if (recordId) formData.set('recordId', recordId)

    startTransition(async () => {
      const result = await removePortfolioImage(initialState, formData)
      setState(result)
      if (result.status === 'success') router.refresh()
    })
  }

  return (
    <div className="grid justify-items-start gap-2">
      <button
        type="button"
        onClick={removeImage}
        disabled={pending}
        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-error/30 px-4 font-semibold text-error transition-colors hover:bg-error/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error disabled:cursor-wait disabled:opacity-60"
      >
        <Trash2 aria-hidden="true" className="size-4" />
        {pending ? 'Suppression…' : 'Supprimer l’image'}
      </button>
      {state.message ? (
        <p role={state.status === 'error' ? 'alert' : 'status'} className={state.status === 'error' ? 'text-sm text-error' : 'text-sm text-muted'}>
          {state.message}
        </p>
      ) : null}
    </div>
  )
}
