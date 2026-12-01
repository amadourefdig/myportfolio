-- Ajoute un logo distinct pour le thème sombre, facultatif.

begin;

alter table public.profil
  add column logo_sombre_url text;

commit;
