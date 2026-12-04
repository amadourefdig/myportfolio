'use client'

import { useActionState, useEffect, useState } from 'react'
import { signIn, type LoginState } from './actions'

const initialState: LoginState = { error: null }

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, initialState)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!state.lockoutUntil) return
    const interval = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(interval)
  }, [state.lockoutUntil])

  const retrySeconds = state.lockoutUntil
    ? Math.max(0, Math.ceil((state.lockoutUntil - now) / 1000))
    : state.retryAfterSeconds ?? 0
  const countdown = `${Math.floor(retrySeconds / 60)}:${String(retrySeconds % 60).padStart(2, '0')}`

  return (
    <form action={action} className="mt-8 grid gap-6">
      <div className="grid gap-2">
        <label htmlFor="email" className="font-heading text-sm font-semibold">Adresse e-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          disabled={retrySeconds > 0}
          className="min-h-12 rounded-xl border border-ink/20 bg-page px-4 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="password" className="font-heading text-sm font-semibold">Mot de passe</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          disabled={retrySeconds > 0}
          className="min-h-12 rounded-xl border border-ink/20 bg-page px-4 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
        />
      </div>
      {state.error && <p role="alert" className="text-sm font-medium text-error">{state.error}{retrySeconds > 0 && <span className="mt-1 block">Réessayez dans {countdown}.</span>}</p>}
      <button
        type="submit"
        disabled={pending || retrySeconds > 0}
        className="min-h-12 rounded-xl bg-accent px-6 font-heading text-lg font-bold text-white transition-colors hover:bg-accent-hover active:bg-accent-active disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? 'Connexion…' : retrySeconds > 0 ? `Réessayez dans ${countdown}` : 'Se connecter'}
      </button>
    </form>
  )
}
