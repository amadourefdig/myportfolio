'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { DeleteResourceButton } from './DeleteResourceButton'

export interface ResourceLibraryEntry {
  id: string
  titre: string
  description: string | null
  type: 'fichier' | 'lien'
  module: string | null
  thematique: string | null
  competence: string | null
  href: string | null
}

const controlClass = 'min-h-11 w-full rounded-xl border border-foreground/15 bg-page px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link'

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr')
}

export function ResourceLibrary({ resources }: { resources: ResourceLibraryEntry[] }) {
  const [query, setQuery] = useState('')
  const [moduleFilter, setModuleFilter] = useState('')
  const [themeFilter, setThemeFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')

  const modules = useMemo(() => [...new Set(resources.map((item) => item.module).filter((value): value is string => Boolean(value)))].sort((a, b) => a.localeCompare(b, 'fr')), [resources])
  const themes = useMemo(() => [...new Set(resources.map((item) => item.thematique).filter((value): value is string => Boolean(value)))].sort((a, b) => a.localeCompare(b, 'fr')), [resources])
  const filteredResources = useMemo(() => {
    const search = normalize(query.trim())
    return resources.filter((item) => {
      const searchable = normalize([item.titre, item.description ?? '', item.module ?? '', item.thematique ?? '', item.competence ?? ''].join(' '))
      return (!search || searchable.includes(search))
        && (!moduleFilter || item.module === moduleFilter)
        && (!themeFilter || item.thematique === themeFilter)
        && (!typeFilter || item.type === typeFilter)
    })
  }, [resources, query, moduleFilter, themeFilter, typeFilter])

  const hasFilters = Boolean(query || moduleFilter || themeFilter || typeFilter)
  const resetFilters = () => {
    setQuery('')
    setModuleFilter('')
    setThemeFilter('')
    setTypeFilter('')
  }

  return (
    <section aria-labelledby="resource-library-title" className="grid min-w-0 content-start gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="resource-library-title" className="font-heading text-xl font-semibold">Bibliothèque</h2>
          <p className="mt-1 text-sm text-muted" aria-live="polite">
            {filteredResources.length} résultat{filteredResources.length === 1 ? '' : 's'} sur {resources.length} ressource{resources.length === 1 ? '' : 's'}
          </p>
        </div>
        {hasFilters && <button type="button" onClick={resetFilters} className="min-h-11 rounded-lg px-3 text-sm font-semibold text-link underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-link">Effacer les filtres</button>}
      </div>

      <div className="glass-surface grid gap-3 rounded-2xl p-4 sm:grid-cols-2 xl:grid-cols-4">
        <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2 xl:col-span-1">
          <span>Rechercher</span>
          <input className={controlClass} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Titre, description…" aria-label="Rechercher une ressource" />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          <span>Module</span>
          <select className={controlClass} value={moduleFilter} onChange={(event) => setModuleFilter(event.target.value)} aria-label="Filtrer par module">
            <option value="">Tous les modules</option>
            {modules.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          <span>Thématique</span>
          <select className={controlClass} value={themeFilter} onChange={(event) => setThemeFilter(event.target.value)} aria-label="Filtrer par thématique">
            <option value="">Toutes les thématiques</option>
            {themes.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          <span>Type</span>
          <select className={controlClass} value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)} aria-label="Filtrer par type de ressource">
            <option value="">Tous les types</option>
            <option value="fichier">Fichier pédagogique</option>
            <option value="lien">Lien externe</option>
          </select>
        </label>
      </div>

      {resources.length === 0 ? <p className="glass-surface rounded-2xl p-6 text-muted">Aucune ressource enregistrée pour le moment.</p> : filteredResources.length === 0 ? (
        <p className="glass-surface rounded-2xl p-6 text-muted">Aucune ressource ne correspond à ces critères. Modifie ou efface les filtres.</p>
      ) : (
        <div className="glass-surface overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[64rem] border-collapse text-left text-sm">
              <thead className="bg-foreground/[0.04] text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Ressource</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Module</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Thématique</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Compétence</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Type</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-foreground/10">
                {filteredResources.map((item) => (
                  <tr key={item.id} className="align-top transition-colors hover:bg-link/[0.035]">
                    <td className="max-w-sm px-4 py-4">
                      <p className="font-semibold text-foreground">{item.titre}</p>
                      {item.description && <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{item.description}</p>}
                      {item.href ? <a href={item.href} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-link">Ouvrir la ressource</a> : item.type === 'fichier' && <p className="mt-2 text-xs text-muted">Fichier indisponible</p>}
                    </td>
                    <td className="px-4 py-4 text-muted">{item.module || '—'}</td>
                    <td className="px-4 py-4 text-muted">{item.thematique || '—'}</td>
                    <td className="px-4 py-4 text-muted">{item.competence || '—'}</td>
                    <td className="px-4 py-4">
                      <span className="inline-flex min-h-8 items-center rounded-full bg-link/10 px-3 text-xs font-semibold text-link">{item.type === 'lien' ? 'Lien externe' : 'Fichier'}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-2">
                        <Link className="inline-flex min-h-11 items-center rounded-lg border border-foreground/15 px-3 text-sm font-semibold hover:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-link" href={`/espace-pulart/ressources?id=${encodeURIComponent(item.id)}`}>Modifier</Link>
                        <DeleteResourceButton id={item.id} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  )
}
