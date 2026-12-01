# Étape 20 — Bascule du thème dans l’Admin

## Character
Tu es un développeur Next.js App Router qui construit des interfaces accessibles pour le portfolio Pulart.

## Request
Lis `REGLES_DESIGN.md` et `REGLES_PROJET.md`. Permets de changer le thème clair/sombre depuis l’espace Admin.

## Examples
Le `ThemeProvider` global basé sur `next-themes` entoure déjà les routes publiques et Admin. Réutilise-le afin que le choix de thème soit partagé entre les deux espaces dans le navigateur.

## Adjustments
Garde l’Admin en français. Ajoute une commande accessible au clavier avec une icône Lucide et un libellé annonçant le thème qui sera activé. Évite les écarts d’hydratation. N’ajoute aucune dépendance ni préférence côté serveur.

## Type of output
Un bouton de thème dans l’en-tête Admin, utilisant les mêmes couleurs et tokens que le site, et une entrée de journal à vérifier.

## Extras
Indique comment vérifier le changement de thème dans l’Admin, sa synchronisation avec le public et le rendu mobile. Attends la validation avant le commit.
