import type { ReactNode } from 'react'
import { signOut } from './actions'
import { AdminShell } from '@/components/admin/AdminShell'

export default function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <AdminShell signOutAction={signOut}>{children}</AdminShell>
}
