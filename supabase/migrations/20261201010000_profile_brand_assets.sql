-- Logo de navigation et favicon administrables depuis le profil.
alter table public.profil
  add column if not exists logo_url text,
  add column if not exists favicon_url text;
