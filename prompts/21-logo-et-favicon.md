# Étape 21 — Logo de navigation et favicon

## Character
Tu es un développeur Next.js App Router et Supabase qui construit une interface Admin accessible et sécurisée.

## Request
Lis `REGLES_DESIGN.md` et `REGLES_PROJET.md`. Permets d’ajouter depuis l’Admin un logo personnalisé pour la barre de navigation et un favicon pour l’onglet du navigateur.

## Examples
Réutilise le formulaire et le stockage Supabase Storage du profil, son contrôle de format d’image, la validation Zod et les métadonnées déjà localisées par `generateMetadata`.

## Adjustments
Ajoute des colonnes d’URL nullable à la table `profil` dans une proposition SQL séparée, sans l’appliquer avant relecture. Le logo accepte PNG/WebP; le favicon accepte PNG carré. Vérifie les signatures, les tailles, la confirmation de remplacement et le nettoyage de l’ancien fichier. Le logo s’affiche avec `next/image`; le favicon public utilise l’URL enregistrée, avec l’icône Pulart actuelle comme repli. Adapte la limite Server Actions au total des fichiers possibles. N’ajoute aucune dépendance.

## Type of output
Les contrôles de téléversement dans `/admin/profil`, le logo dans la navbar, le favicon dans les métadonnées, une proposition SQL et une entrée de journal.

## Extras
Présente le SQL pour relecture et donne les étapes de vérification après application. Attends l’accord avant d’appliquer la migration distante et avant le commit.
