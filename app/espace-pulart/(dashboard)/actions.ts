'use server'

import { redirect } from 'next/navigation'
import { requireAdmin } from '@/lib/supabase/require-admin'

export async function signOut() {
  const { supabase } = await requireAdmin()
  await supabase.auth.signOut()
  redirect('/espace-pulart/login')
}
