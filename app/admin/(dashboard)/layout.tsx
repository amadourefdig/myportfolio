import type { ReactNode } from 'react'
import { signOut } from './actions'

export default function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="min-h-screen bg-page text-foreground">
      <header className="border-b border-ink/10 bg-surface">
        <div className="mx-auto flex min-h-16 max-w-content items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <p className="font-heading font-bold">Pulart <span className="font-normal text-muted">/ Admin</span></p>
          <form action={signOut}>
            <button type="submit" className="min-h-11 rounded-xl border-2 border-link px-4 font-heading text-sm font-semibold text-link hover:bg-link hover:text-on-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link">
              Se déconnecter
            </button>
          </form>
        </div>
      </header>
      <main className="mx-auto w-full max-w-content px-4 py-12 sm:px-6 lg:px-8">{children}</main>
    </div>
  )
}
