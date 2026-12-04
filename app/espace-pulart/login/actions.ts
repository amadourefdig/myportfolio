'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import {
  createAdminLoginLockoutClient,
  getAdminLoginLockoutKeyHash,
  isAdminLoginLockoutEnabled,
  parseAdminLoginLockoutResult,
} from '@/lib/security/admin-login-lockout'

export type LoginState = { error: string | null; retryAfterSeconds?: number; lockoutUntil?: number }

const unavailable = (): LoginState => ({ error: 'Connexion temporairement indisponible. Réessayez plus tard.' })

export async function signIn(_previousState: LoginState, formData: FormData): Promise<LoginState> {
  const email = formData.get('email')
  const password = formData.get('password')

  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
    return { error: 'Adresse e-mail ou mot de passe invalide.' }
  }

  const lockoutEnabled = isAdminLoginLockoutEnabled()
  let lockoutClient: ReturnType<typeof createAdminLoginLockoutClient> | null = null
  let lockoutKeyHash: string | null = null

  try {
    if (lockoutEnabled) {
      lockoutClient = createAdminLoginLockoutClient()
      lockoutKeyHash = await getAdminLoginLockoutKeyHash()
      const { data, error } = await lockoutClient.rpc('check_admin_login_lockout', { p_key_hash: lockoutKeyHash })
      const lockout = parseAdminLoginLockoutResult(data)

      if (error || !lockout) return unavailable()
      if (lockout.is_blocked) {
        return {
          error: 'Trop de tentatives. La connexion est temporairement bloquée.',
          retryAfterSeconds: lockout.retry_after_seconds,
          lockoutUntil: Date.now() + lockout.retry_after_seconds * 1000,
        }
      }
    }

    const supabase = await createClient()
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    if (error) {
      if (lockoutClient && lockoutKeyHash) {
        const { data, error: recordError } = await lockoutClient.rpc('record_admin_login_failure', { p_key_hash: lockoutKeyHash })
        const lockout = parseAdminLoginLockoutResult(data)
        if (recordError || !lockout) return unavailable()
        if (lockout.is_blocked) {
          return {
            error: 'Trop de tentatives. La connexion est temporairement bloquée.',
            retryAfterSeconds: lockout.retry_after_seconds,
            lockoutUntil: Date.now() + lockout.retry_after_seconds * 1000,
          }
        }
      }
      return { error: 'Connexion impossible. Vérifiez vos identifiants.' }
    }

    if (lockoutClient && lockoutKeyHash) {
      await lockoutClient.rpc('clear_admin_login_failures', { p_key_hash: lockoutKeyHash })
    }
  } catch {
    return unavailable()
  }

  redirect('/espace-pulart')
}
