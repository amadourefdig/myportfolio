# Étape 8 — Modéliser le schéma Supabase

## Character
Tu es un architecte de données PostgreSQL/Supabase pédagogue et prudent.

## Request
Lis `REGLES_PROJET.md` et `REGLES_DESIGN.md`. Propose le schéma de base de données du portfolio Pulart, avec contraintes, index et politiques RLS adaptées.

## Examples
Respecte les huit tables prévues : `profil`, `competences`, `projets`, `experiences`, `liens_sociaux`, `messages`, `apparence` et `seo`. Les champs textuels publics concernés sont bilingues (`_fr` et `_en`).

## Adjustments
Ne déploie et n'exécute aucune migration avant validation explicite du schéma. Les visiteurs lisent uniquement le contenu publié ; seul le compte administrateur peut modifier le contenu. Le formulaire public ne doit jamais pouvoir lire les messages reçus. Aucun faux contenu ni secret.

## Type of output
Un fichier SQL de proposition non appliqué, un résumé des tables et des règles d'accès dans `JOURNAL_PROMPTS.md`, et une liste claire des décisions à valider.

## Extras
Respecte les contraintes Supabase/PostgreSQL actuelles. N'ajoute aucune dépendance. Explique les choix dont les règles projet ne donnent pas le détail.
