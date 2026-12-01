import { z } from 'zod'

export const experienceSchema = z.object({
  id: z.string().uuid().optional().or(z.literal('')),
  titleFr: z.string().trim().min(1, 'Le titre en français est obligatoire.').max(150),
  titleEn: z.string().trim().max(150).transform((value) => value || null),
  organization: z.string().trim().min(1, 'L’établissement ou l’organisation est obligatoire.').max(150),
  startDate: z.string().date('Indique une date de début valide.'),
  endDate: z.string().transform((value) => value || null).pipe(z.string().date().nullable()),
  descriptionFr: z.string().trim().min(1, 'La description en français est obligatoire.').max(2000),
  descriptionEn: z.string().trim().max(2000).transform((value) => value || null),
  type: z.enum(['experience', 'formation']),
  order: z.coerce.number().int().min(0).max(9999),
  publish: z.preprocess((value) => value === 'on', z.boolean()),
}).refine((value) => !value.endDate || value.endDate >= value.startDate, {
  message: 'La date de fin doit être postérieure à la date de début.', path: ['endDate'],
})

export type ExperienceFieldErrors = Partial<Record<keyof z.input<typeof experienceSchema>, string>>

export function experienceFieldErrors(error: z.ZodError): ExperienceFieldErrors {
  const errors: ExperienceFieldErrors = {}
  for (const issue of error.issues) {
    const field = issue.path[0]
    if (typeof field === 'string') errors[field as keyof ExperienceFieldErrors] ??= issue.message
  }
  return errors
}
