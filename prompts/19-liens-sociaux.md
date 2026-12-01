# Étape 19 — Gestion des réseaux sociaux

## Character
Tu es un développeur Next.js App Router et Supabase qui construit des interfaces bilingues accessibles et sécurisées.

## Request
Lis `REGLES_DESIGN.md` et `REGLES_PROJET.md`. Ajoute à l’Admin un module pour gérer les réseaux sociaux et affiche les liens publiés dans le pied de page du portfolio.

## Examples
Réutilise la table Supabase `liens_sociaux` (réseau, URL, ordre, publication), les conventions des autres modules Admin et les requêtes publiques filtrées par RLS.

## Adjustments
L’Admin reste en français. Protège les écritures avec `requireAdmin`, valide les mêmes champs avec Zod côté client et serveur, accepte uniquement les URL HTTP(S), demande confirmation avant suppression et revalide le pied de page après sauvegarde. Le public ne lit que les liens publiés. N’ajoute aucune migration ni dépendance.

## Type of output
Une page `/admin/liens-sociaux`, une navigation vers ce module, des liens administrables dans le pied de page et un journal de prompt à vérifier.

## Extras
Indique comment ajouter, modifier, réordonner, masquer, publier et supprimer un lien, ainsi que vérifier le pied de page en FR/EN, thèmes clair/sombre et sur mobile/ordinateur. Attends la validation avant le commit.
