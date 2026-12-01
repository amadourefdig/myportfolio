-- Autorise uniquement l’envoi public de messages de contact.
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
