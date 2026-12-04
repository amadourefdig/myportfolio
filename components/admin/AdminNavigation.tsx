'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navigationLinks = [
  { href: '/espace-pulart/profil', label: 'Mon profil' },
  { href: '/espace-pulart/competences', label: 'Compétences' },
  { href: '/espace-pulart/projets', label: 'Projets' },
  { href: '/espace-pulart/realisations', label: 'Galerie' },
  { href: '/espace-pulart/experiences', label: 'Expérience et formation' },
  { href: '/espace-pulart/ressources', label: 'Cours et ressources' },
  { href: '/espace-pulart/certifications', label: 'Certifications' },
  { href: '/espace-pulart/liens-sociaux', label: 'Réseaux sociaux' },
  { href: '/espace-pulart/messages', label: 'Messages' },
  { href: '/espace-pulart/maintenance', label: 'Maintenance' },
  { href: '/espace-pulart/seo', label: 'Référencement' },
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
