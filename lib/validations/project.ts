import { z } from 'zod'

const optionalText = (max: number) => z.string().trim().max(max, `${max} caractères maximum.`).transform((value) => value || null)
const optionalUrl = z.string().trim().max(2048).refine((value) => !value || z.url().safeParse(value).success, 'Adresse web invalide.').transform((value) => value || null)
const optionalFile = z.preprocess((value) => value instanceof File && value.size === 0 ? undefined : value,
  z.file().max(2 * 1024 * 1024, '2 Mo maximum.').mime(['image/jpeg', 'image/png', 'image/webp'], 'Format JPG, PNG ou WebP requis.').optional())

export const projectSchema = z.object({
  id: z.string().uuid().optional().or(z.literal('')),
  slug: z.string().trim().min(1, 'Le slug est obligatoire.').max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Utilise des minuscules, chiffres et tirets.'),
  titleFr: z.string().trim().min(1, 'Le titre français est obligatoire.').max(160),
  titleEn: optionalText(160),
  shortFr: z.string().trim().min(1, 'La description courte est obligatoire.').max(300),
  shortEn: optionalText(300),
  longFr: z.string().trim().min(1, 'La description détaillée est obligatoire.').max(5000),
  longEn: optionalText(5000),
  altFr: z.string().trim().min(1, 'Le texte alternatif est obligatoire.').max(250),
  altEn: optionalText(250),
  technologies: z.string().max(1000).transform((value) => [...new Set(value.split(',').map((item) => item.trim()).filter(Boolean))].slice(0, 20)),
  demoUrl: optionalUrl,
  codeUrl: optionalUrl,
  status: z.enum(['publie', 'masque']),
  order: z.coerce.number().int().min(0).max(9999),
  image: optionalFile,
  currentImageUrl: z.string().url().optional().or(z.literal('')),
  confirmImageReplacement: z.preprocess((value) => value === 'on', z.boolean()),
}).superRefine((value, ctx) => {
  if (value.status === 'publie') {
    for (const key of ['titleEn', 'shortEn', 'longEn'] as const) {
      if (!value[key]) ctx.addIssue({ code: 'custom', path: [key], message: 'Requis pour publier.' })
    }
  }
})

export type ProjectFieldErrors = Partial<Record<keyof z.input<typeof projectSchema>, string>>

export function projectFieldErrors(error: z.ZodError): ProjectFieldErrors {
  const errors: ProjectFieldErrors = {}
  for (const issue of error.issues) {
    const field = issue.path[0]
    if (typeof field === 'string') errors[field as keyof ProjectFieldErrors] ??= issue.message
  }
  return errors
}
