import { createHmac } from 'node:crypto'
import { headers } from 'next/headers'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'

export interface AdminLoginLockoutResult {
  is_blocked: boolean
  retry_after_seconds: number
}

export function isAdminLoginLockoutEnabled() {
  return process.env.ADMIN_LOGIN_RATE_LIMIT_ENABLED === 'true'
}

export function createAdminLoginLockoutClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error('Admin login lockout configuration is incomplete.')
  }

  return createSupabaseClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  })
}

export async function getAdminLoginLockoutKeyHash() {
  const requestHeaders = await headers()
  const rawIp = requestHeaders.get('x-vercel-forwarded-for')
    ?? requestHeaders.get('x-real-ip')
    ?? requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim()

  if (!rawIp && process.env.NODE_ENV === 'production') {
    throw new Error('The request IP address is unavailable.')
  }

  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!serviceRoleKey) throw new Error('Admin login lockout configuration is incomplete.')

  return createHmac('sha256', serviceRoleKey)
    .update(rawIp?.trim() || 'localhost')
    .digest('hex')
}

export function parseAdminLoginLockoutResult(data: unknown): AdminLoginLockoutResult | null {
  const result = Array.isArray(data) ? data[0] : data
  if (typeof result !== 'object' || result === null) return null

  const record = result as Record<string, unknown>
  if (typeof record.is_blocked !== 'boolean' || typeof record.retry_after_seconds !== 'number') return null

  return {
    is_blocked: record.is_blocked,
    retry_after_seconds: Math.max(0, Math.ceil(record.retry_after_seconds)),
  }
}
