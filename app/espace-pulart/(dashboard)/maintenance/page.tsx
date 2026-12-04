import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { MaintenanceForm, type MaintenanceValues } from './MaintenanceForm'

export default async function AdminMaintenancePage() {
  await connection()
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase.from('apparence').select(
    'maintenance_active,maintenance_titre_fr,maintenance_titre_en,maintenance_message_fr,maintenance_message_en,maintenance_cta_fr,maintenance_cta_en,maintenance_cta_url',
  ).eq('id', 1).maybeSingle()
  const settings = data as unknown as MaintenanceValues | null

  return <section>
    <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Visibilité du portfolio</p>
    <h1 className="mt-4 text-h2 font-bold">Maintenance du site</h1>
    <p className="mt-4 max-w-prose text-muted">Active une page temporaire pour les visiteurs et configure son bouton d’action. L’espace Admin reste accessible pendant la maintenance.</p>
    <MaintenanceForm settings={settings} loadError={error ? 'Les réglages ne sont pas disponibles. La migration Maintenance doit d’abord être appliquée.' : ''} />
  </section>
}
