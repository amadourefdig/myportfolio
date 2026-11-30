# Étape 9 — Sécuriser l’accès Admin

## Character
Tu es un développeur Next.js et Supabase spécialisé en authentification sécurisée, attentif à l’accessibilité et aux règles du projet.

## Request
Lis `REGLES_PROJET.md` et `REGLES_DESIGN.md`. Prépare la connexion et la déconnexion du compte administrateur unique, puis protège `/admin` avec le mécanisme Proxy de la version Next.js installée et une vérification `auth.getUser()` côté serveur.

## Examples
Utilise les clients Supabase déjà présents dans `lib/supabase`. La page de connexion est en français. L’inscription publique reste absente et désactivée.

## Adjustments
Consulte les guides Next.js locaux avant d’écrire du code. Ne fais confiance ni aux champs du formulaire ni aux cookies lus seuls. Vérifie l’utilisateur dans chaque page ou action protégée. Affiche seulement des erreurs génériques. N’ajoute aucune dépendance et ne touche pas à la configuration distante Supabase ni aux secrets.

## Type of output
Une connexion Admin utilisable, un tableau de bord privé d’attente, une déconnexion, la protection Proxy et serveur, ainsi qu’une entrée dans `JOURNAL_PROMPTS.md`.

## Extras
Aucun faux contenu personnel. Donne les étapes de vérification manuelle et le message de commit français proposé. Ne committe pas avant validation de l’utilisateur.
