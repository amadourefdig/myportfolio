import { cache } from 'react'
import { createPublicClient } from '@/lib/supabase/public'

export interface PublicSocialLink { id: string; network: string; url: string; order: number }

interface SocialLinkRow { id: string; reseau: string; url: string; ordre: number }

export const getPublishedSocialLinks = cache(async (): Promise<PublicSocialLink[]> => {
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase.from('liens_sociaux').select('id,reseau,url,ordre').eq('publie', true).order('ordre')
    if (error || !data) return []
    return (data as unknown as SocialLinkRow[]).map((row) => ({ id: row.id, network: row.reseau, url: row.url, order: row.ordre }))
  } catch {
    return []
  }
})
