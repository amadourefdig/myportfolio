import { z } from 'zod'

const fileSchema = z.preprocess((value) => value instanceof File && value.size === 0 ? undefined : value,
  z.file().max(20 * 1024 * 1024, '20 Mo maximum.').mime([
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ], 'Format autorisé : PDF, DOCX, PPTX ou XLSX.').optional())

export const resourceSchema = z.object({
  id: z.preprocess((value) => value === '' ? undefined : value, z.uuid().optional()),
  title: z.string().trim().min(1).max(160),
  description: z.string().trim().max(2000).transform((value) => value || null),
  type: z.enum(['fichier', 'lien']),
  module: z.string().trim().max(120).transform((value) => value || null),
  theme: z.string().trim().max(120).transform((value) => value || null),
  competenceId: z.preprocess((value) => value === '' ? null : value, z.uuid().nullable()),
  externalUrl: z.preprocess(
    (value) => typeof value === 'string' ? value : '',
    z.string().trim().max(500).transform((value) => value || null).refine((value) => !value || /^https:\/\/[^\s]+$/i.test(value), 'Saisis un lien HTTPS valide.'),
  ),
  file: fileSchema,
  confirmFileReplacement: z.preprocess((value) => value === 'on', z.boolean()),
}).superRefine((value, context) => {
  if (value.type === 'lien' && !value.externalUrl) context.addIssue({ code: 'custom', path: ['externalUrl'], message: 'Le lien est obligatoire.' })
  if (value.type === 'fichier' && !value.file && !value.id) context.addIssue({ code: 'custom', path: ['file'], message: 'Ajoute un fichier.' })
})

export type ResourceValues = z.output<typeof resourceSchema>
