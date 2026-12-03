import { z } from 'zod'

const optionalText = (max: number) => z.string().trim().max(max, `${max} caractères maximum.`).transform((value) => value || null)
const optionalFile = z.preprocess(
  (value) => value instanceof File && value.size === 0 ? undefined : value,
  z.file().max(2 * 1024 * 1024, '2 Mo maximum.').mime(['image/jpeg', 'image/png', 'image/webp'], 'Format JPG, PNG ou WebP requis.').optional(),
)

export const galleryCreationSchema = z.object({
  id: z.string().uuid().optional().or(z.literal('')),
  titleFr: z.string().trim().min(1, 'Le titre français est obligatoire.').max(160),
  titleEn: optionalText(160),
  categoryFr: optionalText(80),
  categoryEn: optionalText(80),
  descriptionFr: optionalText(1200),
  descriptionEn: optionalText(1200),
  altFr: z.string().trim().min(1, 'Le texte alternatif français est obligatoire.').max(250),
  altEn: optionalText(250),
  status: z.enum(['publie', 'masque']),
  order: z.coerce.number().int().min(0).max(9999),
  image: optionalFile,
  confirmImageReplacement: z.preprocess((value) => value === 'on', z.boolean()),
})

export type GalleryCreationFieldErrors = Partial<Record<keyof z.input<typeof galleryCreationSchema>, string>>

export function galleryCreationFieldErrors(error: z.ZodError): GalleryCreationFieldErrors {
  const errors: GalleryCreationFieldErrors = {}
  for (const issue of error.issues) {
    const field = issue.path[0]
    if (typeof field === 'string') errors[field as keyof GalleryCreationFieldErrors] ??= issue.message
  }
  return errors
}
