-- Limiter les colonnes lisibles par les visiteurs aux seules métadonnées publiques.
revoke select on public.certifications from anon;
grant select (
  id,
  nom_fr,
  nom_en,
  organisme_fr,
  organisme_en,
  description_fr,
  description_en,
  date_obtention,
  lien_verification,
  afficher_sur_portfolio,
  ordre
) on public.certifications to anon;
