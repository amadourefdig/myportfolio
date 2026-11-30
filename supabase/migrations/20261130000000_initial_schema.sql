-- Migration initiale Pulart, apres validation du schema par l'utilisateur.
-- Tables Pulart, acces public en lecture limite au contenu publie.

begin;

create or replace function public.mettre_a_jour_date_modification()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.modifie_le = now();
  return new;
end;
$$;

revoke all on function public.mettre_a_jour_date_modification() from public, anon, authenticated;

create table public.profil (
  id smallint primary key default 1 check (id = 1),
  publie boolean not null default false,
  nom_fr text,
  nom_en text,
  titre_fr text,
  titre_en text,
  accroche_fr text,
  accroche_en text,
  a_propos_fr text,
  a_propos_en text,
  email text,
  whatsapp text,
  url_cv text,
  photo_url text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now()
);

create table public.competences (
  id uuid primary key default gen_random_uuid(),
  publie boolean not null default false,
  nom_fr text not null check (nullif(btrim(nom_fr), '') is not null),
  nom_en text,
  categorie_fr text not null check (nullif(btrim(categorie_fr), '') is not null),
  categorie_en text,
  niveau smallint check (niveau between 1 and 5),
  icone text,
  ordre integer not null default 0,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now()
);

create table public.projets (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  titre_fr text not null,
  titre_en text,
  description_courte_fr text not null,
  description_courte_en text,
  description_longue_fr text not null,
  description_longue_en text,
  image_url text not null,
  image_alt_fr text not null,
  image_alt_en text,
  technologies text[] not null default '{}',
  lien_demo text,
  lien_code text,
  statut text not null default 'masque' check (statut in ('publie', 'masque')),
  ordre integer not null default 0,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now(),
  constraint projet_publie_bilingue check (
    nullif(btrim(titre_fr), '') is not null
    and nullif(btrim(description_courte_fr), '') is not null
    and nullif(btrim(description_longue_fr), '') is not null
    and nullif(btrim(image_alt_fr), '') is not null
    and (statut <> 'publie' or (
      nullif(btrim(titre_en), '') is not null
      and nullif(btrim(description_courte_en), '') is not null
      and nullif(btrim(description_longue_en), '') is not null
    ))
  )
);

create table public.experiences (
  id uuid primary key default gen_random_uuid(),
  publie boolean not null default false,
  intitule_fr text not null check (nullif(btrim(intitule_fr), '') is not null),
  intitule_en text,
  organisation text not null,
  date_debut date not null,
  date_fin date,
  description_fr text not null check (nullif(btrim(description_fr), '') is not null),
  description_en text,
  type text not null check (type in ('experience', 'formation')),
  ordre integer not null default 0,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now(),
  constraint experience_dates_coherentes check (date_fin is null or date_fin >= date_debut)
);

create table public.liens_sociaux (
  id uuid primary key default gen_random_uuid(),
  publie boolean not null default false,
  reseau text not null,
  url text not null,
  ordre integer not null default 0,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now()
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (char_length(nom) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  message text not null check (char_length(message) between 1 and 5000),
  statut text not null default 'non_lu' check (statut in ('lu', 'non_lu')),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now()
);

create table public.apparence (
  id smallint primary key default 1 check (id = 1),
  couleur_accent text not null default 'rouge'
    check (couleur_accent in ('rouge', 'bleu', 'cyan', 'orange')),
  police text not null default 'sora-inter' check (police = 'sora-inter'),
  mode_sombre_propose boolean not null default true,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now()
);

create table public.seo (
  id smallint primary key default 1 check (id = 1),
  publie boolean not null default false,
  titre_fr text,
  titre_en text,
  description_fr text,
  description_en text,
  image_partage_url text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now()
);

create index competences_ordre_idx on public.competences (ordre);
create index projets_publics_ordre_idx on public.projets (statut, ordre);
create index experiences_publices_ordre_idx on public.experiences (publie, ordre);
create index liens_sociaux_publics_ordre_idx on public.liens_sociaux (publie, ordre);

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'profil', 'competences', 'projets', 'experiences', 'liens_sociaux',
    'messages', 'apparence', 'seo'
  ] loop
    execute format(
      'create trigger %I_maj_modifie_le before update on public.%I for each row execute function public.mettre_a_jour_date_modification()',
      table_name,
      table_name
    );
    execute format('alter table public.%I enable row level security', table_name);
    execute format('revoke all on public.%I from anon, authenticated', table_name);
  end loop;
end;
$$;

-- Lecture du contenu public : seules les lignes publiees sont visibles par anon.
grant select on public.profil, public.competences, public.projets, public.experiences,
  public.liens_sociaux, public.apparence, public.seo to anon;
grant select, insert, update, delete on public.profil, public.competences, public.projets,
  public.experiences, public.liens_sociaux, public.apparence, public.seo to authenticated;
grant select, insert, update, delete on public.messages to authenticated;

create policy "profil public publie" on public.profil for select to anon using (publie);
create policy "competences publiques publiees" on public.competences for select to anon using (publie);
create policy "projets publics publies" on public.projets for select to anon using (statut = 'publie');
create policy "experiences publiques publiees" on public.experiences for select to anon using (publie);
create policy "liens sociaux publics publies" on public.liens_sociaux for select to anon using (publie);
create policy "apparence publique" on public.apparence for select to anon using (true);
create policy "seo public publie" on public.seo for select to anon using (publie);

create policy "administrateur profil" on public.profil for all to authenticated using (true) with check (true);
create policy "administrateur competences" on public.competences for all to authenticated using (true) with check (true);
create policy "administrateur projets" on public.projets for all to authenticated using (true) with check (true);
create policy "administrateur experiences" on public.experiences for all to authenticated using (true) with check (true);
create policy "administrateur liens sociaux" on public.liens_sociaux for all to authenticated using (true) with check (true);
create policy "administrateur messages" on public.messages for all to authenticated using (true) with check (true);
create policy "administrateur apparence" on public.apparence for all to authenticated using (true) with check (true);
create policy "administrateur seo" on public.seo for all to authenticated using (true) with check (true);

-- Lecture publique des fichiers ; toute ecriture Storage exige une session admin.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('images', 'images', true, 2097152, array['image/jpeg', 'image/png', 'image/webp']),
  ('cv', 'cv', true, 5242880, array['application/pdf'])
on conflict (id) do nothing;

create policy "lecture publique images et cv" on storage.objects
  for select to anon using (bucket_id in ('images', 'cv'));
create policy "administrateur fichiers portfolio" on storage.objects
  for all to authenticated
  using (bucket_id in ('images', 'cv'))
  with check (bucket_id in ('images', 'cv'));

commit;
