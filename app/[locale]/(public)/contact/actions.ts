'use server'

import { headers } from 'next/headers'
import { createPublicClient } from '@/lib/supabase/public'
import { contactSchema } from '@/lib/validations/contact'
import type { Locale } from '@/lib/messages'
import { allowContactAttempt } from '@/lib/security/contact-rate-limit'

export interface ContactActionState {
  status: 'idle' | 'success' | 'error'
  message: string
}

const genericError = (locale: Locale): ContactActionState => ({
  status: 'error',
  message: locale === 'en' ? 'Message not sent. Please try again later.' : 'Message non envoyé. Réessaie plus tard.',
})

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] as string)
}

export async function sendContactMessage(
  locale: Locale,
  _previousState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const safeLocale: Locale = locale === 'en' ? 'en' : 'fr'
  const parsed = contactSchema.safeParse(Object.fromEntries(formData.entries()))
  if (!parsed.success) return genericError(safeLocale)

  // Les robots remplissent ce champ piège : on répond comme si l'envoi avait réussi.
  if (parsed.data.website) {
    return { status: 'success', message: safeLocale === 'en' ? 'Your message has been sent.' : 'Ton message a bien été envoyé.' }
  }

  const now = Date.now()
  if (now - parsed.data.startedAt < 3000 || now - parsed.data.startedAt > 2 * 60 * 60 * 1000) {
    return genericError(safeLocale)
  }

  const requestHeaders = await headers()
  const address = requestHeaders.get('x-real-ip')
    ?? requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim()
    ?? 'local'
  if (!allowContactAttempt(address)) return genericError(safeLocale)

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!apiKey || !from) return genericError(safeLocale)

  try {
    const supabase = createPublicClient()
    const { data: profile, error } = await supabase
      .from('profil')
      .select('email')
      .eq('id', 1)
      .eq('publie', true)
      .maybeSingle()

    if (error || !profile?.email) return genericError(safeLocale)

    const name = escapeHtml(parsed.data.name)
    const email = escapeHtml(parsed.data.email)
    const message = escapeHtml(parsed.data.message).replace(/\r?\n/g, '<br>')
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [profile.email],
        reply_to: parsed.data.email,
        subject: `Portfolio Pulart — ${parsed.data.name.replace(/[\r\n]+/g, ' ')}`,
        text: `De : ${parsed.data.name}\nE-mail : ${parsed.data.email}\n\n${parsed.data.message}`,
        html: `<p><strong>De :</strong> ${name}</p><p><strong>E-mail :</strong> ${email}</p><p>${message}</p>`,
      }),
      signal: AbortSignal.timeout(10_000),
    })

    if (!response.ok) return genericError(safeLocale)
    return {
      status: 'success',
      message: safeLocale === 'en' ? 'Your message has been sent.' : 'Ton message a bien été envoyé.',
    }
  } catch {
    return genericError(safeLocale)
  }
}
