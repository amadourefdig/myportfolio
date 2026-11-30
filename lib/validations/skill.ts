import { z } from 'zod'

const iconNames = ['Palette', 'Megaphone', 'PenTool', 'BarChart3', 'Camera', 'Lightbulb'] as const

export const skillSchema = z.object({
  id: z.string().uuid().optional().or(z.literal('')),
  nameFr: z.string().trim().min(1, 'Le nom en français est obligatoire.').max(100),
  nameEn: z.string().trim().max(100).transform((value) => value || null),
  categoryFr: z.string().trim().min(1, 'La catégorie en français est obligatoire.').max(100),
  categoryEn: z.string().trim().max(100).transform((value) => value || null),
  level: z.preprocess((value) => value === '' || value === undefined ? null : value, z.coerce.number().int().min(1).max(5).nullable()),
  icon: z.enum(iconNames).or(z.literal('')).transform((value) => value || null),
  order: z.coerce.number().int().min(0).max(9999),
  publish: z.preprocess((value) => value === 'on', z.boolean()),
})

export type SkillFieldErrors = Partial<Record<keyof z.input<typeof skillSchema>, string>>

export function skillFieldErrors(error: z.ZodError): SkillFieldErrors {
  const errors: SkillFieldErrors = {}
  for (const issue of error.issues) {
    const field = issue.path[0]
    if (typeof field === 'string') errors[field as keyof SkillFieldErrors] ??= issue.message
  }
  return errors
}
