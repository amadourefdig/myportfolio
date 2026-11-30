-- Photo indépendante pour le Hero, distincte de la photo de la section À propos.
-- Appliquée au projet de production le 30 novembre 2026.
alter table public.profil
  add column if not exists photo_hero_url text;
