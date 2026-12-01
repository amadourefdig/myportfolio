# Étape 17 — Réglages SEO du portfolio

## Character
Tu es un développeur Next.js App Router et Supabase qui construit des interfaces bilingues accessibles et sécurisées.

## Request
Lis `REGLES_DESIGN.md` et `REGLES_PROJET.md`. Ajoute un module Admin « Référencement » qui permet de gérer les titres, descriptions et l’image de partage du site, puis applique les métadonnées publiées aux pages publiques en français et en anglais.

## Examples
Réutilise la table singleton `seo` existante (`id = 1`), les composants et conventions de formulaires Admin, Zod et les requêtes publiques anonymes. En l’absence de réglages publiés, utilise le profil public comme solution de repli.

## Adjustments
L’Admin reste uniquement en français. Protège chaque écriture avec `requireAdmin`, valide les mêmes valeurs côté client et serveur, limite les longueurs et n’accepte pour l’image de partage qu’une URL HTTP(S) valide. Les champs anglais peuvent rester vides et reprendre le français. Ne modifie pas le schéma, n’ajoute pas de dépendance et ne rends pas publiques des métadonnées masquées. Revalide les pages `/fr` et `/en` après sauvegarde.

## Type of output
Une page `/admin/seo` avec formulaire bilingue, une entrée Admin active et des métadonnées localisées (titre, description, Open Graph et Twitter) pour le site public.

## Extras
Ajoute ce prompt et une entrée à `JOURNAL_PROMPTS.md`. Fournis les étapes de vérification manuelle pour les deux langues, la publication, le repli vers le profil et le partage social. Attends la validation avant le commit.
