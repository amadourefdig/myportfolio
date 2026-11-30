'use client'

import { useActionState } from 'react'
import { signIn, type LoginState } from './actions'

const initialState: LoginState = { error: null }

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, initialState)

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
          className="min-h-12 rounded-xl border border-ink/20 bg-page px-4 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
        />
      </div>
      {state.error && <p role="alert" className="text-sm font-medium text-error">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="min-h-12 rounded-xl bg-accent px-6 font-heading text-lg font-bold text-white transition-colors hover:bg-accent-hover active:bg-accent-active disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? 'Connexion…' : 'Se connecter'}
      </button>
    </form>
  )
}
