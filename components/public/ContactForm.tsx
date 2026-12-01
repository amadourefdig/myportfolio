'use client'

import { useActionState, useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { contactSchema } from '@/lib/validations/contact'
import type { Locale, SiteMessages } from '@/lib/messages'
import { sendContactMessage, type ContactActionState } from '@/app/[locale]/(public)/contact/actions'

const initialState: ContactActionState = { status: 'idle', message: '' }
const inputClassName = 'min-h-12 w-full rounded-xl border border-foreground/30 bg-page px-4 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link'

export function ContactForm({ locale, copy }: { locale: Locale; copy: SiteMessages['contact'] }) {
  const [state, action, pending] = useActionState(sendContactMessage.bind(null, locale), initialState)
  const [clientError, setClientError] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  const clientSchema = contactSchema.omit({ startedAt: true })

  const refreshStartTime = useCallback(() => {
    const field = formRef.current?.elements.namedItem('startedAt')
    if (field instanceof HTMLInputElement) field.value = String(Date.now())
  }, [])

  useEffect(() => {
    refreshStartTime()
  }, [refreshStartTime])

  useEffect(() => {
    if (state.status === 'success') {
      formRef.current?.reset()
      refreshStartTime()
    }
  }, [refreshStartTime, state.status])

  function validateBeforeSubmit(event: FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget)
    const result = clientSchema.safeParse(Object.fromEntries(formData.entries()))
    if (!result.success) {
      event.preventDefault()
      const fields = new Set(result.error.issues.map((issue) => issue.path[0]))
      setClientError(fields.has('name') ? copy.invalidName : fields.has('email') ? copy.invalidEmail : copy.invalidMessage)
      return
    }
    const startedAt = formData.get('startedAt')
    if (typeof startedAt !== 'string' || !/^\d+$/.test(startedAt) || Number(startedAt) <= 0) {
      event.preventDefault()
      refreshStartTime()
      setClientError(copy.formPreparing)
      return
    }
    setClientError('')
  }

  return (
    <form ref={formRef} action={action} onSubmit={validateBeforeSubmit} data-scroll-reveal className="glass-surface grid w-full max-w-3xl gap-5 rounded-2xl p-6 md:p-8">
      <input type="hidden" name="startedAt" defaultValue="" />
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto size-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="grid gap-2 font-medium" htmlFor="contact-name">
        {copy.nameLabel}
        <input id="contact-name" name="name" required maxLength={100} autoComplete="name" className={inputClassName} />
      </label>
      <label className="grid gap-2 font-medium" htmlFor="contact-email">
        {copy.senderEmailLabel}
        <input id="contact-email" name="email" type="email" required maxLength={254} autoComplete="email" className={inputClassName} />
      </label>
      <label className="grid gap-2 font-medium" htmlFor="contact-message">
        {copy.messageLabel}
        <textarea id="contact-message" name="message" required minLength={10} maxLength={5000} rows={6} className={`${inputClassName} py-3`} />
      </label>
      {clientError && <p role="alert" className="font-medium text-error">{clientError}</p>}
      {state.message && (
        <p role={state.status === 'error' ? 'alert' : 'status'} className={state.status === 'error' ? 'font-medium text-error' : 'font-medium text-success'}>
          {state.message}
        </p>
      )}
      <button type="submit" disabled={pending} className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-gold px-5 font-heading text-lg font-semibold text-ink transition-colors hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit">
        {pending ? copy.sendingLabel : copy.submitLabel}
      </button>
    </form>
  )
}
