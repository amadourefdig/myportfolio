import type { ReactNode } from 'react'
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { AdminShell } from './AdminShell'

export async function AdminBrandShell({ children, signOutAction }: { children: ReactNode; signOutAction: () => Promise<void> }) {
  await connection()
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from('profil').select('logo_url').eq('id', 1).maybeSingle()

  return <AdminShell signOutAction={signOutAction} logoUrl={data?.logo_url ?? null}>{children}</AdminShell>
}
