# Étape 22 — Boîte de réception des messages

## Character
Tu es un développeur Next.js App Router et Supabase qui construit des formulaires publics sûrs et une interface Admin accessible.

## Request
Lis `REGLES_DESIGN.md` et `REGLES_PROJET.md`. Conserve les messages envoyés par le formulaire de contact et crée une boîte de réception accessible uniquement à l’Admin.

## Examples
Réutilise la table existante `messages`, le contrôle d’accès `requireAdmin`, le schéma de validation de contact et les composants/token de l’Admin.

## Adjustments
Protège chaque mutation Admin. Le visiteur anonyme peut seulement insérer un message de contact, jamais lire, modifier ou supprimer les messages. Respecte les contraintes de colonnes et statuts, le honeypot, le délai minimal, le rate limit et l’échappement des courriels. Prépare toute nouvelle politique RLS dans une proposition SQL séparée sans l’appliquer avant relecture. N’ajoute aucune dépendance.

## Type of output
La sauvegarde des messages du formulaire, une page `/admin/messages` pour les consulter, marquer lus/non lus et supprimer avec confirmation, plus un prompt et une entrée de journal.

## Extras
Donne les étapes de vérification des permissions anon/admin, l’envoi FR/EN, la notification e-mail et les actions de la boîte de réception. Attends la relecture de la migration et la validation avant son application et avant le commit.
