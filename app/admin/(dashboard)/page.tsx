import { requireAdmin } from '@/lib/supabase/require-admin'

export default async function AdminDashboardPage() {
  const { user } = await requireAdmin()

  return (
    <section>
      <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Espace privé</p>
      <h1 className="mt-4 text-h2 font-bold">Bonjour, {user.email}</h1>
      <p className="mt-4 max-w-prose text-muted">L’accès à l’Admin est sécurisé. La prochaine étape sera de rendre votre profil modifiable ici.</p>
    </section>
  )
}
