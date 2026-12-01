-- Proposition de schema pour la bibliotheque pedagogique, les certifications
-- et le statut professionnel. Ne pas appliquer avant validation de l'utilisateur.

begin;

alter table public.profil
  add column statut_professionnel text
  check (statut_professionnel in ('en_poste', 'en_stage', 'disponible', 'freelance'));

create table public.ressources (
  id uuid primary key default gen_random_uuid(),
  titre text not null check (char_length(titre) between 1 and 160),
  description text check (description is null or char_length(description) <= 2000),
  type text not null check (type in ('fichier', 'lien')),
  module text check (module is null or char_length(module) <= 120),
  thematique text check (thematique is null or char_length(thematique) <= 120),
  competence_id uuid references public.competences(id) on delete set null,
  chemin_fichier text,
  url_externe text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now(),
  constraint ressource_type_coherent check (
    (type = 'fichier' and chemin_fichier is not null and url_externe is null)
    or (type = 'lien' and url_externe ~* '^https://[^[:space:]]+$' and chemin_fichier is null)
  )
);

create index ressources_module_idx on public.ressources (module);
create index ressources_thematique_idx on public.ressources (thematique);
create index ressources_competence_idx on public.ressources (competence_id);

create table public.certifications (
  id uuid primary key default gen_random_uuid(),
  nom_fr text not null check (char_length(nom_fr) between 1 and 160),
  nom_en text,
  organisme_fr text not null check (char_length(organisme_fr) between 1 and 160),
  organisme_en text,
  description_fr text check (description_fr is null or char_length(description_fr) <= 1000),
  description_en text check (description_en is null or char_length(description_en) <= 1000),
  date_obtention date not null,
  lien_verification text check (
    lien_verification is null or lien_verification ~* '^https://[^[:space:]]+$'
  ),
  chemin_attestation text,
  afficher_sur_portfolio boolean not null default false,
  ordre integer not null default 0,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now(),
  constraint certification_publiee_bilingue check (
    not afficher_sur_portfolio or (
      nullif(btrim(nom_fr), '') is not null
      and nullif(btrim(nom_en), '') is not null
      and nullif(btrim(organisme_fr), '') is not null
      and nullif(btrim(organisme_en), '') is not null
    )
  )
);

create index certifications_publiques_ordre_idx
  on public.certifications (afficher_sur_portfolio, ordre);

create trigger ressources_maj_modifie_le before update on public.ressources
  for each row execute function public.mettre_a_jour_date_modification();
create trigger certifications_maj_modifie_le before update on public.certifications
  for each row execute function public.mettre_a_jour_date_modification();

alter table public.ressources enable row level security;
alter table public.certifications enable row level security;
revoke all on public.ressources, public.certifications from anon, authenticated;
grant select, insert, update, delete on public.ressources, public.certifications to authenticated;
grant select on public.certifications to anon;

create policy "administrateur ressources" on public.ressources
  for all to authenticated using (true) with check (true);
create policy "administrateur certifications" on public.certifications
  for all to authenticated using (true) with check (true);
create policy "certifications selectionnees publiques" on public.certifications
  for select to anon using (afficher_sur_portfolio);

-- Fichiers de cours et attestations prives, consultables uniquement en Admin.
-- Proposition : PDF, DOCX, PPTX ou XLSX, 20 Mo maximum par fichier.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'documents-prives',
  'documents-prives',
  false,
  20971520,
  array[
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ]
)
on conflict (id) do nothing;

create policy "administrateur documents pedagogiques prives"
  on storage.objects for all to authenticated
  using (bucket_id = 'documents-prives')
  with check (bucket_id = 'documents-prives');

commit;
