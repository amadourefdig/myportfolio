# Étape 23 — Mode maintenance administrable

## Character
Tu es un développeur Next.js, TypeScript et Supabase attentif à la sécurité et à l’accessibilité.

## Request
Lis `REGLES_DESIGN.md` et `REGLES_PROJET.md`. Crée dans l’Admin un module permettant d’activer ou de désactiver une page de maintenance bilingue sur l’ensemble du site public, tout en laissant `/admin` accessible. Le module permet de régler le titre, le message, le libellé du CTA en français et en anglais ainsi que la destination du CTA. Valide tous les champs côté client et serveur, protège les actions avec `requireAdmin`, conserve les politiques RLS existantes, et propose une migration avec une contrainte de cohérence côté base. Remplace également la barre de navigation horizontale de l’Admin par une sidebar avec une commande mobile repliable.

## Examples
Un CTA peut pointer vers un lien interne comme `/fr#contact`, une URL HTTPS, un e-mail ou un numéro de téléphone.

## Adjustments
La page doit reprendre les tokens de design existants. Le mode maintenance ne doit ni bloquer l’espace Admin ni autoriser l’écriture anonyme dans Supabase. Les champs bilingues sont obligatoires lorsque la maintenance est activée. La migration doit être relue avant son application.

## Type of output
Un module Admin, une page publique de maintenance, une sidebar Admin responsive, une migration Supabase proposée et le journal de prompts mis à jour.

## Extras
À la fin, expliquer les changements, indiquer comment vérifier manuellement et proposer le message de commit sans créer le commit.
