-- Proposition de migration : logo distinct pour le thème sombre.
-- À relire et valider avant application sur Supabase.

begin;

alter table public.profil
  add column logo_sombre_url text;

commit;
