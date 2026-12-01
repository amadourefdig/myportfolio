'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navigationLinks = [
  { href: '/admin/profil', label: 'Mon profil' },
  { href: '/admin/competences', label: 'Compétences' },
  { href: '/admin/projets', label: 'Projets' },
  { href: '/admin/experiences', label: 'Expérience et formation' },
  { href: '/admin/liens-sociaux', label: 'Réseaux sociaux' },
  { href: '/admin/messages', label: 'Messages' },
  { href: '/admin/seo', label: 'Référencement' },
]

export function AdminNavigation() {
  const pathname = usePathname()

  return <nav aria-label="Navigation Admin" className="flex flex-wrap items-center gap-1">
    {navigationLinks.map(({ href, label }) => {
      const isActive = pathname === href || pathname.startsWith(`${href}/`)
      return <Link
        key={href}
        href={href}
        aria-current={isActive ? 'page' : undefined}
        className={`inline-flex min-h-11 items-center rounded-xl px-3 font-heading text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link ${isActive ? 'bg-link/10 text-link' : 'text-foreground hover:bg-foreground/5'}`}
      >{label}</Link>
    })}
  </nav>
}
