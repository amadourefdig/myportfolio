'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { Suspense } from 'react'
import { AdminNavigation } from './AdminNavigation'
import { AdminThemeToggle } from './AdminThemeToggle'

export function AdminShell({ children, signOutAction, logoUrl, darkLogoUrl }: { children: ReactNode; signOutAction: () => Promise<void>; logoUrl: string | null; darkLogoUrl: string | null }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (!sidebarOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSidebarOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [sidebarOpen])

  return <div className="flex min-h-screen flex-col bg-page text-foreground">
    <header className="border-b border-ink/10 bg-surface">
      <div className="mx-auto flex min-h-16 w-full max-w-screen-2xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label={sidebarOpen ? 'Fermer la navigation' : 'Ouvrir la navigation'}
            aria-controls="admin-sidebar"
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen((isOpen) => !isOpen)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl text-foreground hover:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link md:hidden"
          >
            {sidebarOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
          <Link href="/espace-pulart" aria-label="Accueil de l’Admin Pulart" className="inline-flex min-h-11 items-center gap-3 font-heading font-bold text-foreground">
            {logoUrl ? <Image src={logoUrl} alt="Logo Pulart" width={160} height={52} priority className={`h-10 w-auto max-w-36 object-contain ${darkLogoUrl ? 'dark:hidden' : ''}`} /> : <span className={darkLogoUrl ? 'dark:hidden' : ''}>Pulart</span>}
            {darkLogoUrl && <Image src={darkLogoUrl} alt="Logo Pulart" width={160} height={52} priority className="hidden h-10 w-auto max-w-36 object-contain dark:block" />}
            <span className="font-normal text-muted">/ Admin</span>
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <AdminThemeToggle />
          <form action={signOutAction}>
            <button type="submit" className="min-h-11 rounded-xl border-2 border-link px-4 font-heading text-sm font-semibold text-link hover:bg-link hover:text-on-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link">
              Se déconnecter
            </button>
          </form>
        </div>
      </div>
    </header>
    <div className="mx-auto flex w-full max-w-screen-2xl flex-1 flex-col md:flex-row">
      <aside id="admin-sidebar" className={`${sidebarOpen ? 'block' : 'hidden'} w-full border-b border-ink/10 bg-surface md:block md:w-64 md:shrink-0 md:border-b-0 md:border-r`}>
        <div className="grid gap-4 p-4 md:sticky md:top-0 md:p-6">
          <p className="px-4 font-heading text-xs font-semibold uppercase tracking-micro-label text-muted">Navigation Admin</p>
          <AdminNavigation onNavigate={() => setSidebarOpen(false)} />
        </div>
      </aside>
      <main className="min-w-0 flex-1 px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        <Suspense fallback={<p role="status" className="text-muted">Chargement de l’espace Admin…</p>}>
          {children}
        </Suspense>
      </main>
    </div>
  </div>
}
