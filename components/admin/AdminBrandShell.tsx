import type { ReactNode } from 'react'
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { AdminShell } from './AdminShell'

export async function AdminBrandShell({ children, signOutAction }: { children: ReactNode; signOutAction: () => Promise<void> }) {
  await connection()
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase.from('profil').select('logo_url,logo_sombre_url').eq('id', 1).maybeSingle()
  const { data: fallbackData } = error
    ? await supabase.from('profil').select('logo_url').eq('id', 1).maybeSingle()
    : { data: null }

  return <AdminShell signOutAction={signOutAction} logoUrl={data?.logo_url ?? fallbackData?.logo_url ?? null} darkLogoUrl={data?.logo_sombre_url ?? null}>{children}</AdminShell>
}
