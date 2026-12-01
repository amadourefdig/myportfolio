-- Proposition appliquée le 1er décembre 2026.
-- Migration suivie dans ../migrations/20261201020000_contact_message_insert_policy.sql.
-- Le public peut envoyer un message de contact sans pouvoir lire ni modifier les messages.
grant insert on public.messages to anon;

create policy "contact public peut envoyer un message"
  on public.messages
  for insert
  to anon
  with check (
    char_length(nom) between 1 and 120
    and char_length(email) between 3 and 254
    and char_length(message) between 10 and 5000
    and statut = 'non_lu'
  );
