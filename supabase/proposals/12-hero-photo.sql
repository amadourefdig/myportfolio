-- Proposition approuvée par l’utilisateur et appliquée au projet distant.
alter table public.profil
  add column if not exists photo_hero_url text;
