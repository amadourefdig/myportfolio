# Étape 18 — Expérience et formation

## Character
Tu es un développeur Next.js App Router et Supabase qui construit des interfaces bilingues accessibles et sécurisées.

## Request
Lis `REGLES_DESIGN.md` et `REGLES_PROJET.md`. Termine la section publique « Expériences et formations » en ajoutant un module Admin pour créer, modifier, publier, masquer et supprimer les éléments du parcours.

## Examples
Réutilise la table Supabase `experiences` et les conventions des modules Compétences et Projets. Les champs sont le type (expérience ou formation), intitulé français/anglais, organisation, dates de début et de fin, description française/anglaise, ordre et publication.

## Adjustments
L’Admin reste en français. Protège les écritures avec `requireAdmin`, valide avec Zod côté client et serveur, demande confirmation avant suppression et revalide le site après sauvegarde. Le public n’affiche que les lignes publiées et utilise les textes français si leur traduction anglaise manque. N’ajoute aucune migration, ne crée aucun contenu personnel fictif et garde l’ordre de la Galerie juste avant Contact.

## Type of output
Une page `/admin/experiences`, une section publique alimentée par Supabase en français et en anglais, et un journal de prompt à vérifier.

## Extras
Donne les étapes de vérification manuelle : créer un élément de chaque type, les publier et les masquer, contrôler les traductions de repli, les dates et l’affichage mobile/ordinateur. Attends la validation avant le commit.
