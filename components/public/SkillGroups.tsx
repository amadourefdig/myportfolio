'use client'

import { useState } from 'react'
import { BarChart3, Camera, Lightbulb, Megaphone, Palette, PenTool, Sparkles, type LucideIcon } from 'lucide-react'
import type { SiteMessages } from '@/lib/messages'
import type { PublicSkill } from '@/lib/skill-queries'

const initialVisibleGroups = 2
const skillIcons: Record<string, LucideIcon> = { Palette, Megaphone, PenTool, BarChart3, Camera, Lightbulb }

interface SkillGroupsProps {
  groups: [string, PublicSkill[]][]
  copy: SiteMessages['skills']
}

export function SkillGroups({ groups, copy }: SkillGroupsProps) {
  const [expanded, setExpanded] = useState(false)
  const visibleGroups = expanded ? groups : groups.slice(0, initialVisibleGroups)
  const hiddenGroupCount = Math.max(0, groups.length - initialVisibleGroups)

  return (
    <div className="grid gap-6">
      <div id="skill-groups" className="grid gap-5 sm:grid-cols-2" data-scroll-reveal-stagger>
        {visibleGroups.map(([category, categorySkills]) => (
          <article key={category} data-scroll-reveal className="glass-surface rounded-2xl p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="min-w-0 flex-1 break-words font-heading text-xl font-semibold text-foreground">{category}</h3>
              <span className="shrink-0 rounded-full bg-link/10 px-3 py-1 text-sm font-medium text-link">
                {categorySkills.length} {categorySkills.length === 1 ? copy.skillSingular : copy.skillPlural}
              </span>
            </div>
            <ul className="mt-4 grid gap-3">
              {categorySkills.map((skill) => {
                const Icon = skill.icon ? skillIcons[skill.icon] ?? Sparkles : Sparkles
                const level = skill.level
                return (
                  <li key={skill.id} className="flex items-center gap-3 rounded-xl bg-page/70 p-3">
                    <span aria-hidden="true" className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-link/10 text-link">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-foreground">{skill.name}</p>
                      {level !== null && (
                        <div className="mt-2 flex items-center gap-3">
                          <div role="img" aria-label={`${copy.levelLabel} ${level}/5`} className="flex min-w-0 flex-1 gap-1.5">
                            {Array.from({ length: 5 }, (_, index) => (
                              <span key={index} aria-hidden="true" className={`h-1.5 flex-1 rounded-full ${index < level ? 'bg-link' : 'bg-foreground/10'}`} />
                            ))}
                          </div>
                          <span aria-hidden="true" className="shrink-0 text-sm font-medium text-muted">{level}/5</span>
                        </div>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </article>
        ))}
      </div>

      {hiddenGroupCount > 0 && (
        <button
          type="button"
          data-scroll-reveal
          aria-expanded={expanded}
          aria-controls="skill-groups"
          onClick={() => setExpanded((current) => !current)}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 justify-self-stretch rounded-xl border-2 border-link px-5 font-heading font-semibold text-link transition-colors hover:bg-link hover:text-on-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link sm:w-fit sm:justify-self-center"
        >
          {expanded
            ? copy.showLess
            : `${copy.showMore} · ${hiddenGroupCount} ${hiddenGroupCount === 1 ? copy.categorySingular : copy.categoryPlural}`}
        </button>
      )}
    </div>
  )
}
