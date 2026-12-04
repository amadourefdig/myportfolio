import { connection } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { MessageActions } from './MessageActions'

interface MessageRow {
  id: string
  nom: string
  email: string
  message: string
  statut: 'lu' | 'non_lu'
  cree_le: string
}

const dateFormatter = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })

export default async function AdminMessagesPage() {
  await connection()
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase.from('messages').select('id,nom,email,message,statut,cree_le').order('cree_le', { ascending: false })
  const messages = (data ?? []) as unknown as MessageRow[]

  return <section>
    <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">Espace privé</p>
    <h1 className="mt-4 text-h2 font-bold">Messages reçus</h1>
    <p className="mt-4 max-w-prose text-muted">Les messages envoyés depuis le formulaire de contact apparaissent ici.</p>
    {error ? <p role="alert" className="mt-8 text-error">Impossible de charger les messages. Réessaie plus tard.</p> : messages.length === 0 ? <p className="glass-surface mt-8 rounded-2xl p-6 text-muted">Aucun message reçu pour le moment.</p> : <ul className="mt-8 grid gap-5">
      {messages.map((item) => <li key={item.id} className="glass-surface rounded-2xl p-5 md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-heading text-xl font-semibold text-foreground">{item.nom}</p>
            <a href={`mailto:${item.email}`} className="mt-1 inline-flex min-h-11 items-center text-link underline underline-offset-4">{item.email}</a>
            <p className="mt-1 text-sm text-muted"><time dateTime={item.cree_le}>{dateFormatter.format(new Date(item.cree_le))}</time> · {item.statut === 'non_lu' ? 'Non lu' : 'Lu'}</p>
          </div>
          <span className={`rounded-full px-3 py-1 text-sm font-semibold ${item.statut === 'non_lu' ? 'bg-link/10 text-link' : 'bg-foreground/5 text-muted'}`}>{item.statut === 'non_lu' ? 'Nouveau' : 'Archivé'}</span>
        </div>
        <p className="mt-5 whitespace-pre-wrap leading-relaxed text-foreground">{item.message}</p>
        <div className="mt-5 border-t border-foreground/10 pt-4"><MessageActions id={item.id} unread={item.statut === 'non_lu'} /></div>
      </li>)}
    </ul>}
  </section>
}
