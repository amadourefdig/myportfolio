import type { ReactNode } from 'react'
import Link from 'next/link'
import { Suspense } from 'react'
import { signOut } from './actions'
import { AdminNavigation } from '@/components/admin/AdminNavigation'
import { AdminThemeToggle } from '@/components/admin/AdminThemeToggle'

export default function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="min-h-screen bg-page text-foreground">
      <header className="border-b border-ink/10 bg-surface">
        <div className="mx-auto flex min-h-16 max-w-content items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="font-heading font-bold text-foreground">Pulart <span className="font-normal text-muted">/ Admin</span></Link>
            <AdminNavigation />
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <AdminThemeToggle />
            <form action={signOut}>
              <button type="submit" className="min-h-11 rounded-xl border-2 border-link px-4 font-heading text-sm font-semibold text-link hover:bg-link hover:text-on-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link">
                Se déconnecter
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-content px-4 py-12 sm:px-6 lg:px-8">
        <Suspense fallback={<p role="status" className="text-muted">Chargement de l’espace Admin…</p>}>
          {children}
        </Suspense>
      </main>
    </div>
  )
}
