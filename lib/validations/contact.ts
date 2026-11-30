import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().pipe(z.email()),
  message: z.string().trim().min(10).max(5000),
  website: z.string().max(200),
  startedAt: z.coerce.number().int().positive(),
})

export type ContactFormValues = z.output<typeof contactSchema>
