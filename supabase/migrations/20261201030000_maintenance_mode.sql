-- Ajoute les réglages bilingues de la page de maintenance à l'apparence.
-- La table conserve ses politiques RLS existantes : lecture publique et écriture authentifiée.

begin;

alter table public.apparence
  add column maintenance_active boolean not null default false,
  add column maintenance_titre_fr text,
  add column maintenance_titre_en text,
  add column maintenance_message_fr text,
  add column maintenance_message_en text,
  add column maintenance_cta_fr text,
  add column maintenance_cta_en text,
  add column maintenance_cta_url text;

alter table public.apparence
  add constraint apparence_maintenance_complete check (
    not maintenance_active or (
      nullif(btrim(maintenance_titre_fr), '') is not null
      and char_length(maintenance_titre_fr) <= 120
      and nullif(btrim(maintenance_titre_en), '') is not null
      and char_length(maintenance_titre_en) <= 120
      and nullif(btrim(maintenance_message_fr), '') is not null
      and char_length(maintenance_message_fr) <= 500
      and nullif(btrim(maintenance_message_en), '') is not null
      and char_length(maintenance_message_en) <= 500
      and nullif(btrim(maintenance_cta_fr), '') is not null
      and char_length(maintenance_cta_fr) <= 60
      and nullif(btrim(maintenance_cta_en), '') is not null
      and char_length(maintenance_cta_en) <= 60
      and nullif(btrim(maintenance_cta_url), '') is not null
      and char_length(maintenance_cta_url) <= 500
      and (
        (maintenance_cta_url like '/%' and left(maintenance_cta_url, 2) <> '//')
        or maintenance_cta_url ~* '^https?://[^[:space:]]+$'
        or maintenance_cta_url ~* '^mailto:[^[:space:]]+$'
        or maintenance_cta_url ~* '^tel:\+?[0-9 .()-]+$'
      )
    )
  );

commit;
