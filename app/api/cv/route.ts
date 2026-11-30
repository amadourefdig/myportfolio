import { createPublicClient } from '@/lib/supabase/public'

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!supabaseUrl) return new Response('CV introuvable.', { status: 404 })

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('profil')
      .select('url_cv')
      .eq('id', 1)
      .eq('publie', true)
      .maybeSingle()

    if (error || !data?.url_cv) return new Response('CV introuvable.', { status: 404 })

    const cvUrl = new URL(data.url_cv)
    const expectedOrigin = new URL(supabaseUrl).origin
    if (cvUrl.origin !== expectedOrigin || !cvUrl.pathname.startsWith('/storage/v1/object/public/cv/')) {
      return new Response('CV introuvable.', { status: 404 })
    }

    const upstream = await fetch(cvUrl, { cache: 'no-store', signal: AbortSignal.timeout(10_000) })
    if (!upstream.ok || !upstream.body) return new Response('CV indisponible.', { status: 404 })

    return new Response(upstream.body, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': "attachment; filename=\"CV.pdf\"; filename*=UTF-8''CV-Pulart.pdf",
        'Cache-Control': 'public, max-age=300',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch {
    return new Response('CV indisponible.', { status: 404 })
  }
}
