import { ImageResponse } from 'next/og'
import { requireAdmin } from '@/lib/supabase/require-admin'

function encodeBase64(bytes: Uint8Array) {
  let binary = ''
  const chunkSize = 0x8000

  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize))
  }

  return btoa(binary)
}

async function getFaviconDataUrl() {
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from('profil').select('favicon_url').eq('id', 1).maybeSingle()
  const faviconUrl = data?.favicon_url
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL

  if (!faviconUrl || !supabaseUrl) return null

  try {
    const iconUrl = new URL(faviconUrl)
    const expectedOrigin = new URL(supabaseUrl).origin
    if (iconUrl.origin !== expectedOrigin || !iconUrl.pathname.startsWith('/storage/v1/object/public/images/')) return null

    const response = await fetch(iconUrl, { cache: 'no-store' })
    if (!response.ok || response.headers.get('content-type')?.split(';')[0] !== 'image/png') return null

    const contentLength = Number(response.headers.get('content-length'))
    if (contentLength > 512 * 1024) return null

    const bytes = new Uint8Array(await response.arrayBuffer())
    if (bytes.length > 512 * 1024) return null

    return `data:image/png;base64,${encodeBase64(bytes)}`
  } catch {
    return null
  }
}

export async function createPwaIcon(size: number) {
  const source = await getFaviconDataUrl()
  if (!source) return new Response(null, { status: 404 })

  return new ImageResponse(
    // Le rendu ImageResponse utilise une image native pour générer les deux tailles PNG.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={source} width={size} height={size} style={{ objectFit: 'contain' }} alt="" />,
    { width: size, height: size },
  )
}
