# Tâche 07 — Page détail de projet et page 404

Lis `REGLES_DESIGN.md` et `REGLES_PROJET.md` avant toute modification.

## CREATE

**Character** — Tu es un développeur Next.js App Router, spécialisé en routes publiques et accessibilité.

**Request** — Crée la page `/[locale]/projets/[slug]` et harmonise la page 404 en français et en anglais.

**Examples** — La page de détail réutilise les tokens, le conteneur et les boutons existants. Elle présente le titre, les descriptions, l’image avec son texte alternatif, les technologies et les liens disponibles. Un lien retourne à la section Projets.

**Adjustments** — N’invente aucun projet. Les routes se basent uniquement sur les projets publiés disponibles ; sans projet ou pour un slug inconnu, `notFound()` affiche une 404 traduite. Les paramètres suivent la version Next.js installée. Les images distantes sont limitées au bucket public `images` de Supabase. Aucun secret ni dépendance supplémentaire.

**Type of output** — Route détail, 404 bilingue et documentation de la tâche.

**Extras** — Indique comment vérifier les slugs existants et inconnus dans les deux langues. Ne crée pas de commit avant validation manuelle.
