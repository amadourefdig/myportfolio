-- Photo choisie par l'administrateur pour le centre de la Galerie.
alter table public.profil
  add column if not exists photo_galerie_url text;
