import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { connection } from 'next/server'
import { createPublicClient } from '@/lib/supabase/public'
import { createClient } from '@/lib/supabase/server'

export async function generateMetadata(): Promise<Metadata> {
  await connection()
  try {
    const authenticatedClient = await createClient()
    const { data: { user } } = await authenticatedClient.auth.getUser()
    let faviconUrl: string | null = null

    if (user) {
      const { data } = await authenticatedClient.from('profil').select('favicon_url').eq('id', 1).maybeSingle()
      faviconUrl = data?.favicon_url ?? null
    }

    if (!faviconUrl) {
      const publicClient = createPublicClient()
      const { data } = await publicClient.from('profil').select('favicon_url').eq('id', 1).eq('publie', true).maybeSingle()
      faviconUrl = data?.favicon_url ?? null
    }

    return {
      manifest: '/espace-pulart/manifest.webmanifest',
      icons: { icon: faviconUrl ?? '/favicon-default.ico' },
      robots: { index: false, follow: false },
    }
  } catch {
    return {
      manifest: '/espace-pulart/manifest.webmanifest',
      icons: { icon: '/favicon-default.ico' },
      robots: { index: false, follow: false },
    }
  }
}

export default function AdminRootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children
}
