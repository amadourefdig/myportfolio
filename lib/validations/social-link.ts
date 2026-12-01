import { z } from 'zod'

export const socialLinkSchema = z.object({
  id: z.string().uuid().optional().or(z.literal('')),
  network: z.string().trim().min(1, 'Le nom du réseau est obligatoire.').max(50),
  url: z.string().trim().url('Indique une adresse valide.').max(500).refine((value) => /^https?:\/\//i.test(value), 'L’adresse doit commencer par http:// ou https://.'),
  order: z.coerce.number().int().min(0).max(9999),
  publish: z.preprocess((value) => value === 'on', z.boolean()),
})

export type SocialLinkFieldErrors = Partial<Record<keyof z.input<typeof socialLinkSchema>, string>>

export function socialLinkFieldErrors(error: z.ZodError): SocialLinkFieldErrors {
  const errors: SocialLinkFieldErrors = {}
  for (const issue of error.issues) {
    const field = issue.path[0]
    if (typeof field === 'string') errors[field as keyof SocialLinkFieldErrors] ??= issue.message
  }
  return errors
}
