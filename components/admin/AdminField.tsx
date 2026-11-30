import type { ReactNode } from 'react'

interface AdminFieldProps {
  id: string
  label: string
  error?: string
  hint?: string
  children: ReactNode
}

export function AdminField({ id, label, error, hint, children }: AdminFieldProps) {
  const descriptionId = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="font-heading text-sm font-semibold text-foreground">{label}</label>
      {children}
      {hint && <p id={`${id}-hint`} className="text-sm text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} className="text-sm font-medium text-error">{error}</p>}
      {descriptionId && <span className="sr-only" aria-live="polite">{error}</span>}
    </div>
  )
}
