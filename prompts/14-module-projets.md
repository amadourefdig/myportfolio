# Étape 14 — Gérer les projets depuis l’Admin

## Character
Tu es un développeur Next.js et Supabase spécialisé en interfaces bilingues et en formulaires sécurisés.

## Request
Lis `REGLES_DESIGN.md` et `REGLES_PROJET.md`. Crée le module `/admin/projets` pour gérer les projets du portfolio et afficher publiquement uniquement ceux qui sont publiés.

## Examples
Réutilise la table `projets`, le bucket `images`, les composants Admin existants et les composants `ProjectCard` et `ProjectDetail`. Les projets sont numérotés selon leur ordre et possèdent un titre, des descriptions courtes et détaillées, une image, ses textes alternatifs, des technologies et des liens facultatifs.

## Adjustments
L’Admin reste en français. Le contenu est édité en français et en anglais ; la publication exige les traductions anglaises. Protège chaque action avec `requireAdmin`, valide avec le même schéma Zod côté client et serveur, vérifie la signature et la taille des images, génère leur nom côté serveur et confirme tout remplacement ou suppression. Revalide la page d’accueil et les pages de détail après écriture. Aucun contenu de projet ne reste en dur dans les composants publics.

## Type of output
Une liste Admin avec création, édition, publication, masquage, ordre et suppression confirmée ; un affichage public bilingue provenant de Supabase ; une entrée dans `JOURNAL_PROMPTS.md`.

## Extras
Ne modifie pas le schéma Supabase existant. N’ajoute aucune dépendance. Fournis les étapes de vérification manuelle et attends la validation avant le commit.
