import { z } from 'zod'

const optionalText = (maximum: number) => z.string().trim().max(maximum, `${maximum} caractères maximum.`).transform((value) => value || null)

const ctaUrlSchema = z.string().trim().max(500, '500 caractères maximum.').refine((value) => {
  if (!value) return true
  if (value.startsWith('/') && !value.startsWith('//')) return true
  try {
    const url = new URL(value)
    return ['https:', 'http:', 'mailto:', 'tel:'].includes(url.protocol)
  } catch {
    return false
  }
}, 'Saisis un lien interne, HTTPS, HTTP, e-mail ou téléphone valide.')
  .transform((value) => value || null)

export const maintenanceSchema = z.object({
  enabled: z.preprocess((value) => value === 'on', z.boolean()),
  titleFr: optionalText(120),
  titleEn: optionalText(120),
  messageFr: optionalText(500),
  messageEn: optionalText(500),
  ctaLabelFr: optionalText(60),
  ctaLabelEn: optionalText(60),
  ctaUrl: ctaUrlSchema,
}).superRefine((value, context) => {
  if (!value.enabled) return
  const requiredFields = [
    ['titleFr', value.titleFr],
    ['titleEn', value.titleEn],
    ['messageFr', value.messageFr],
    ['messageEn', value.messageEn],
    ['ctaLabelFr', value.ctaLabelFr],
    ['ctaLabelEn', value.ctaLabelEn],
    ['ctaUrl', value.ctaUrl],
  ] as const

  for (const [field, fieldValue] of requiredFields) {
    if (!fieldValue) context.addIssue({ code: 'custom', path: [field], message: 'Ce champ est requis pour activer la maintenance.' })
  }
})

export type MaintenanceFieldName = keyof z.input<typeof maintenanceSchema>
export type MaintenanceFieldErrors = Partial<Record<MaintenanceFieldName, string>>

export function maintenanceFieldErrors(error: z.ZodError): MaintenanceFieldErrors {
  const errors: MaintenanceFieldErrors = {}
  for (const issue of error.issues) {
    const name = issue.path[0]
    if (typeof name === 'string') errors[name as MaintenanceFieldName] ??= issue.message
  }
  return errors
}
