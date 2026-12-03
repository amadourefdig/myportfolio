-- Proposition validée et appliquée dans
-- migrations/20261203000000_gallery_creations.sql.
-- Réalisations indépendantes des projets pour le carrousel Galerie.

begin;

create table public.realisations_galerie (
  id uuid primary key default gen_random_uuid(),
  titre_fr text not null check (nullif(btrim(titre_fr), '') is not null),
  titre_en text,
  categorie_fr text,
  categorie_en text,
  description_fr text,
  description_en text,
  image_url text not null default '',
  image_alt_fr text not null check (nullif(btrim(image_alt_fr), '') is not null),
  image_alt_en text,
  statut text not null default 'masque' check (statut in ('publie', 'masque')),
  ordre integer not null default 0 check (ordre between 0 and 9999),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now(),
  constraint realisation_galerie_publiee_complete check (
    statut <> 'publie' or nullif(btrim(image_url), '') is not null
  )
);

create index realisations_galerie_publics_ordre_idx
  on public.realisations_galerie (statut, ordre);

create trigger realisations_galerie_maj_modifie_le
  before update on public.realisations_galerie
  for each row execute function public.mettre_a_jour_date_modification();

alter table public.realisations_galerie enable row level security;
revoke all on public.realisations_galerie from anon, authenticated;
grant select on public.realisations_galerie to anon;
grant select, insert, update, delete on public.realisations_galerie to authenticated;

create policy "realisations galerie publiques publiees"
  on public.realisations_galerie for select to anon
  using (statut = 'publie');

create policy "administrateur realisations galerie"
  on public.realisations_galerie for all to authenticated
  using (true) with check (true);

commit;
