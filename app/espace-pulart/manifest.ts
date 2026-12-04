import type { MetadataRoute } from 'next'
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  await connection()
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from('profil').select('favicon_url').eq('id', 1).maybeSingle()
  const hasCustomIcon = Boolean(data?.favicon_url)

  return {
    id: '/espace-pulart',
    name: 'Pulart — Administration',
    short_name: 'Pulart Admin',
    description: 'Espace d’administration du portfolio Pulart.',
    lang: 'fr',
    start_url: '/espace-pulart',
    scope: '/espace-pulart',
    display: 'standalone',
    icons: hasCustomIcon
      ? [
          { src: '/espace-pulart/pwa-icon-192/icon', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/espace-pulart/pwa-icon-512/icon', sizes: '512x512', type: 'image/png', purpose: 'any' },
        ]
      : [{ src: '/favicon-default.ico', sizes: 'any', type: 'image/x-icon', purpose: 'any' }],
  }
}
