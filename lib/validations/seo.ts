import { z } from 'zod'

const optionalText = (maximum: number) => z.string().trim().max(maximum, `${maximum} caractères maximum.`).transform((value) => value || null)

const optionalImageUrl = z.string().trim().max(2048, 'URL trop longue.')
  .refine((value) => {
    if (!value) return true
    try {
      const url = new URL(value)
      return url.protocol === 'https:' || url.protocol === 'http:'
    } catch {
      return false
    }
  }, 'Saisis une URL d’image valide en HTTPS ou HTTP.')
  .transform((value) => value || null)

export const seoSchema = z.object({
  titleFr: z.string().trim().max(70, '70 caractères maximum.').transform((value) => value || null),
  titleEn: optionalText(70),
  descriptionFr: z.string().trim().max(180, '180 caractères maximum.').transform((value) => value || null),
  descriptionEn: optionalText(180),
  imageUrl: optionalImageUrl,
  publish: z.preprocess((value) => value === 'on', z.boolean()),
}).superRefine((value, context) => {
  if (!value.publish) return
  if (!value.titleFr) context.addIssue({ code: 'custom', path: ['titleFr'], message: 'Un titre français est requis pour publier.' })
  if (!value.descriptionFr) context.addIssue({ code: 'custom', path: ['descriptionFr'], message: 'Une description française est requise pour publier.' })
})

export type SeoFieldName = keyof z.input<typeof seoSchema>
export type SeoFieldErrors = Partial<Record<SeoFieldName, string>>

export function seoFieldErrors(error: z.ZodError): SeoFieldErrors {
  const errors: SeoFieldErrors = {}
  for (const issue of error.issues) {
    const name = issue.path[0]
    if (typeof name === 'string') errors[name as SeoFieldName] ??= issue.message
  }
  return errors
}
