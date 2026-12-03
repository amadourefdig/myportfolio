'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navigationLinks = [
  { href: '/admin/profil', label: 'Mon profil' },
  { href: '/admin/competences', label: 'Compétences' },
  { href: '/admin/projets', label: 'Projets' },
  { href: '/admin/realisations', label: 'Galerie' },
  { href: '/admin/experiences', label: 'Expérience et formation' },
  { href: '/admin/ressources', label: 'Cours et ressources' },
  { href: '/admin/certifications', label: 'Certifications' },
  { href: '/admin/liens-sociaux', label: 'Réseaux sociaux' },
  { href: '/admin/messages', label: 'Messages' },
  { href: '/admin/maintenance', label: 'Maintenance' },
  { href: '/admin/seo', label: 'Référencement' },
]

export function AdminNavigation({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  return <nav aria-label="Navigation Admin" className="flex flex-col gap-1">
    {navigationLinks.map(({ href, label }) => {
      const isActive = pathname === href || pathname.startsWith(`${href}/`)
      return <Link
        key={href}
        href={href}
        aria-current={isActive ? 'page' : undefined}
        onClick={onNavigate}
        className={`inline-flex min-h-11 w-full items-center rounded-xl px-4 text-left font-heading text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link ${isActive ? 'bg-link/10 text-link' : 'text-foreground hover:bg-foreground/5'}`}
      >{label}</Link>
    })}
  </nav>
}
