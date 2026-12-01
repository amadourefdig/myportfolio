# Étape 25 — Logo propre au thème sombre

## Character
Tu es un développeur Next.js, TypeScript et Supabase attentif à la sécurité et à l’accessibilité.

## Request
Lis `REGLES_DESIGN.md` et `REGLES_PROJET.md`. Ajoute dans le profil la possibilité de téléverser un second logo, prévu pour le mode sombre. Utilise le logo clair en thème clair et le logo sombre en thème sombre, sur la navigation publique et l’Admin.

## Examples
Si aucun logo sombre n’est renseigné, le logo clair reste affiché quel que soit le thème.

## Adjustments
Utilise l’upload existant dans Supabase Storage, les validations client/serveur et la confirmation de remplacement. Ne change pas la RLS et ne rajoute pas de dépendance. Propose une migration séparée, à faire relire avant application.

## Type of output
Champ d’upload du logo sombre, affichage adapté au thème, migration Supabase proposée et journal de prompts mis à jour.

## Extras
À la fin, expliquer comment vérifier les deux thèmes et proposer un message de commit sans le créer.
