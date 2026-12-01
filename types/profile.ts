export interface ProfileRecord {
  id: number;
  publie: boolean;
  statut_professionnel: 'en_poste' | 'en_stage' | 'disponible' | 'freelance' | null;
  nom_fr: string | null;
  nom_en: string | null;
  titre_fr: string | null;
  titre_en: string | null;
  accroche_fr: string | null;
  accroche_en: string | null;
  a_propos_fr: string | null;
  a_propos_en: string | null;
  email: string | null;
  whatsapp: string | null;
  url_cv: string | null;
  photo_url: string | null;
  photo_hero_url: string | null;
  photo_galerie_url: string | null;
  logo_url: string | null;
  logo_sombre_url: string | null;
  favicon_url: string | null;
}

export interface LocalizedProfile {
  name: string;
  title: string;
  introduction: string;
  about: string | null;
  email: string | null;
  whatsapp: string | null;
  cvUrl: string | null;
  photoUrl: string | null;
  heroPhotoUrl: string | null;
  galleryPhotoUrl: string | null;
  logoUrl: string | null;
  darkLogoUrl: string | null;
  faviconUrl: string | null;
  professionalStatus: ProfileRecord['statut_professionnel'];
}
