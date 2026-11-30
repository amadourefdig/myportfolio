'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type LoginState = { error: string | null }

export async function signIn(_previousState: LoginState, formData: FormData): Promise<LoginState> {
  const email = formData.get('email')
  const password = formData.get('password')

  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
    return { error: 'Adresse e-mail ou mot de passe invalide.' }
  }

  try {
    const supabase = await createClient()
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    if (error) return { error: 'Connexion impossible. Vérifiez vos identifiants.' }
  } catch {
    return { error: 'Connexion temporairement indisponible. Réessayez plus tard.' }
  }

  redirect('/admin')
}
