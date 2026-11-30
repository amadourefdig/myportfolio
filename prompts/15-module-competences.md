# Étape 15 — Gérer les compétences depuis l’Admin

## Character
Tu es un développeur Next.js et Supabase spécialisé en interfaces bilingues accessibles et en formulaires sécurisés.

## Request
Lis `REGLES_DESIGN.md` et `REGLES_PROJET.md`. Crée le module `/admin/competences` pour gérer les compétences et les afficher publiquement après publication.

## Examples
Réutilise la table `competences`, les composants Admin existants, les icônes Lucide et les tokens de design. Une compétence peut avoir un nom, une catégorie, un niveau de 1 à 5, une icône et un ordre. Les textes anglais peuvent rester vides et reprennent alors le français.

## Adjustments
L’Admin reste en français. Protège chaque action avec `requireAdmin` et valide avec Zod côté client et serveur. Ne modifie pas le schéma Supabase. La page publique lit uniquement les lignes publiées via le client anonyme. Confirme la suppression, revalide le cache après écriture et n’invente aucune compétence personnelle.

## Type of output
Une liste Admin avec création, modification, publication, masquage, ordre et suppression confirmée ; un affichage public bilingue groupé par catégorie ; une entrée dans `JOURNAL_PROMPTS.md`.

## Extras
N’ajoute aucune dépendance. Fournis les étapes de vérification manuelle et attends la validation avant le commit.
