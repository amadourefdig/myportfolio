# Pulart — portfolio personnel

Portfolio bilingue français/anglais, construit avec Next.js App Router, TypeScript strict et Tailwind CSS. La base commune inclut les règles Pulart, les tokens de design, le routage `/fr` et `/en`, le thème clair/sombre et les composants de présentation.

## Démarrer en local

1. Installe Node.js (version LTS) si nécessaire.
2. À la racine du dépôt, lance `npm run dev`.
3. Ouvre http://localhost:3000. Les pages publiques sont disponibles sur `/fr` et `/en`.

## Commandes de contrôle

- `npm run lint` vérifie les règles de code.
- `npm run build` vérifie la compilation de production.
- Après chaque étape, vérifie aussi les langues, les thèmes, le clavier et les largeurs mobile et ordinateur.

## Consignes VS Code

Les consignes permanentes de l'agent sont dans `AGENTS.md` et `.github/copilot-instructions.md`. Lis `REGLES_PROJET.md` et `REGLES_DESIGN.md` avant chaque tâche. Les prompts CREATE sont dans `prompts/` et les étapes sont consignées dans `JOURNAL_PROMPTS.md`.

## Services externes

Supabase fournit les données du portfolio et le stockage des médias. Les variables locales se trouvent dans `.env.local` (non versionné) ; `.env.example` en donne les noms sans secrets.

Le formulaire de contact envoie les messages avec l’API Resend. Configure `RESEND_API_KEY` et `RESEND_FROM_EMAIL` localement et dans les variables d’environnement du déploiement. L’adresse d’expédition doit être autorisée par Resend. Le destinataire est l’adresse enregistrée dans le profil publié.

Les changements de schéma Supabase sont préparés dans `supabase/proposals/` et `supabase/migrations/`; relis la proposition avant d’appliquer une migration distante.
