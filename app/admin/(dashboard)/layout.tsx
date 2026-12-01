import type { ReactNode } from 'react'
import { Suspense } from 'react'
import { signOut } from './actions'
import { AdminShell } from '@/components/admin/AdminShell'
import { AdminBrandShell } from '@/components/admin/AdminBrandShell'

export default function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <Suspense fallback={<AdminShell signOutAction={signOut} logoUrl={null} darkLogoUrl={null}>{children}</AdminShell>}>
    <AdminBrandShell signOutAction={signOut}>{children}</AdminBrandShell>
  </Suspense>
}
