'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { certificationSchema } from '@/lib/validations/certification'

export interface CertificationActionState { status: 'idle' | 'success' | 'error'; message: string }
const fail = (message: string): CertificationActionState => ({ status: 'error', message })

export async function saveCertification(_previous: CertificationActionState, formData: FormData): Promise<CertificationActionState> {
  const { supabase } = await requireAdmin()
  const parsed = certificationSchema.safeParse(Object.fromEntries(formData.entries()))
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? 'Vérifie les champs et réessaie.')
  const value = parsed.data
  let oldPath: string | null = null
  if (value.id) {
    const { data, error } = await supabase.from('certifications').select('chemin_attestation').eq('id', value.id).maybeSingle()
    if (error || !data) return fail('Cette certification est introuvable.')
    oldPath = data.chemin_attestation
  }
  if (value.file && oldPath && !value.confirmFileReplacement) return fail('Confirme le remplacement de l’attestation actuelle.')

  let newPath = oldPath
  if (value.file) {
    const signature = new Uint8Array(await value.file.slice(0, 5).arrayBuffer())
    if (String.fromCharCode(...signature) !== '%PDF-') return fail('Le fichier ne correspond pas à un PDF valide.')
    newPath = `${crypto.randomUUID()}.pdf`
    const { error } = await supabase.storage.from('documents-prives').upload(newPath, value.file, { contentType: 'application/pdf', upsert: false })
    if (error) return fail('Impossible de téléverser le certificat. Réessaie.')
  }
  const payload = {
    nom_fr: value.nameFr, nom_en: value.nameEn, organisme_fr: value.organizationFr, organisme_en: value.organizationEn,
    description_fr: value.descriptionFr, description_en: value.descriptionEn, date_obtention: value.obtainedAt,
    lien_verification: value.verificationUrl, chemin_attestation: newPath, afficher_sur_portfolio: value.showOnPortfolio, ordre: value.order,
  }
  const result = value.id
    ? await supabase.from('certifications').update(payload).eq('id', value.id)
    : await supabase.from('certifications').insert(payload)
  if (result.error) {
    if (value.file && newPath) await supabase.storage.from('documents-prives').remove([newPath])
    return fail('Enregistrement impossible pour le moment.')
  }
  if (oldPath && oldPath !== newPath) await supabase.storage.from('documents-prives').remove([oldPath])
  revalidatePath('/[locale]', 'page')
  revalidatePath('/espace-pulart/certifications')
  return { status: 'success', message: value.id ? 'Certification mise à jour.' : 'Certification ajoutée.' }
}

export async function deleteCertification(formData: FormData) {
  const { supabase } = await requireAdmin()
  const id = formData.get('id')
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id)) return
  const { data } = await supabase.from('certifications').select('chemin_attestation').eq('id', id).maybeSingle()
  const { error } = await supabase.from('certifications').delete().eq('id', id)
  if (error) return
  if (data?.chemin_attestation && !data.chemin_attestation.split('/').some((part: string) => part === '..')) await supabase.storage.from('documents-prives').remove([data.chemin_attestation])
  revalidatePath('/[locale]', 'page')
  revalidatePath('/espace-pulart/certifications')
}
