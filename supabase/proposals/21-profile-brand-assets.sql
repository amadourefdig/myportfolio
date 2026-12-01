-- Proposition relue puis appliquée le 1er décembre 2026.
-- Migration suivie dans ../migrations/20261201010000_profile_brand_assets.sql.
alter table public.profil
  add column if not exists logo_url text,
  add column if not exists favicon_url text;
