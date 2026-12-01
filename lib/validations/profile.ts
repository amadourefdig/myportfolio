import { z } from 'zod'

const optionalText = (maximum: number) =>
  z.string().trim().max(maximum, `Le texte ne peut pas dépasser ${maximum} caractères.`)
    .transform((value) => value || null)

const optionalFile = (maximum: number, mimeTypes: string[]) =>
  z.preprocess(
    (value) => value instanceof File && value.size === 0 ? undefined : value,
    z.file().max(maximum, 'Le fichier dépasse la taille autorisée.').mime(mimeTypes, 'Format de fichier non autorisé.').optional(),
  )

export const profileSchema = z.object({
  nameFr: z.string().trim().min(1, 'Le nom en français est obligatoire.').max(100, '100 caractères maximum.'),
  nameEn: optionalText(100),
  titleFr: z.string().trim().min(1, 'Le titre en français est obligatoire.').max(160, '160 caractères maximum.'),
  titleEn: optionalText(160),
  introductionFr: z.string().trim().min(1, 'L’accroche en français est obligatoire.').max(500, '500 caractères maximum.'),
  introductionEn: optionalText(500),
  aboutFr: optionalText(4000),
  aboutEn: optionalText(4000),
  email: z.string().trim().max(254, '254 caractères maximum.')
    .refine((value) => !value || z.email().safeParse(value).success, 'Adresse e-mail invalide.')
    .transform((value) => value || null),
  whatsapp: z.string().trim().max(32, '32 caractères maximum.')
    .refine((value) => !value || /^[+()\d .-]{7,32}$/.test(value), 'Numéro WhatsApp invalide.')
    .transform((value) => value || null),
  publish: z.preprocess((value) => value === 'on', z.boolean()),
  professionalStatus: z.preprocess((value) => value === '' ? null : value, z.enum(['en_poste', 'en_stage', 'disponible', 'freelance']).nullable()),
  photo: optionalFile(2 * 1024 * 1024, ['image/jpeg', 'image/png', 'image/webp']),
  heroPhoto: optionalFile(2 * 1024 * 1024, ['image/jpeg', 'image/png', 'image/webp']),
  galleryPhoto: optionalFile(2 * 1024 * 1024, ['image/jpeg', 'image/png', 'image/webp']),
  logo: optionalFile(2 * 1024 * 1024, ['image/png', 'image/webp']),
  logoDark: optionalFile(2 * 1024 * 1024, ['image/png', 'image/webp']),
  favicon: optionalFile(512 * 1024, ['image/png']),
  cv: optionalFile(5 * 1024 * 1024, ['application/pdf']),
})

export type ProfileFormValues = z.output<typeof profileSchema>
export type ProfileFieldName = keyof ProfileFormValues
export type ProfileFieldErrors = Partial<Record<ProfileFieldName, string>>

export function profileValuesFromFormData(formData: FormData) {
  return Object.fromEntries(formData.entries())
}

export function profileFieldErrorsFromZod(error: z.ZodError): ProfileFieldErrors {
  const allowedFields = new Set<ProfileFieldName>([
    'nameFr', 'nameEn', 'titleFr', 'titleEn', 'introductionFr',
    'introductionEn', 'aboutFr', 'aboutEn', 'email', 'whatsapp',
    'publish', 'professionalStatus', 'photo', 'heroPhoto', 'galleryPhoto', 'logo', 'logoDark', 'favicon', 'cv',
  ])
  const fieldErrors: ProfileFieldErrors = {}

  for (const issue of error.issues) {
    const field = issue.path[0]
    if (typeof field === 'string' && allowedFields.has(field as ProfileFieldName)) {
      fieldErrors[field as ProfileFieldName] ??= issue.message
    }
  }

  return fieldErrors
}
