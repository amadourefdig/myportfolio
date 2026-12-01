import { z } from 'zod'

const optionalText = (max: number) => z.string().trim().max(max).transform((value) => value || null)
const certificateFile = z.preprocess((value) => value instanceof File && value.size === 0 ? undefined : value,
  z.file().max(20 * 1024 * 1024, '20 Mo maximum.').mime(['application/pdf'], 'Seuls les certificats PDF sont acceptés.').optional())

export const certificationSchema = z.object({
  id: z.preprocess((value) => value === '' ? undefined : value, z.uuid().optional()),
  nameFr: z.string().trim().min(1).max(160), nameEn: optionalText(160),
  organizationFr: z.string().trim().min(1).max(160), organizationEn: optionalText(160),
  descriptionFr: optionalText(1000), descriptionEn: optionalText(1000),
  obtainedAt: z.iso.date(),
  verificationUrl: z.string().trim().max(500).transform((value) => value || null).refine((value) => !value || /^https:\/\/[^\s]+$/i.test(value), 'Le lien doit commencer par https://.'),
  showOnPortfolio: z.preprocess((value) => value === 'on', z.boolean()),
  order: z.coerce.number().int().min(0).max(9999),
  file: certificateFile,
  confirmFileReplacement: z.preprocess((value) => value === 'on', z.boolean()),
}).superRefine((value, context) => {
  if (value.showOnPortfolio) {
    for (const field of ['nameEn', 'organizationEn'] as const) if (!value[field]) context.addIssue({ code: 'custom', path: [field], message: 'Requis pour afficher sur les pages française et anglaise.' })
  }
})

export type CertificationValues = z.output<typeof certificationSchema>
