# Instructions pour l'agent

Avant toute tâche, lis `REGLES_PROJET.md` et `REGLES_DESIGN.md`. Ces fichiers sont la référence du projet. Signale les contradictions avec une demande et attends une décision lorsque les règles l'exigent.

## Façon de travailler
- Réponds en français. Garde les noms du code en anglais comme le demande `REGLES_PROJET.md`.
- Traite un seul objectif par prompt. Suis CREATE : Character, Request, Examples, Adjustments, Type of output, Extras.
- Pour chaque tâche, indique les fichiers concernés et limite tes changements à ces fichiers. Ne supprime aucun fichier ni aucune donnée sans confirmation explicite.
- N'ajoute ni ne mets à jour de dépendance sans expliquer la raison, proposer l'alternative légère, puis obtenir l'accord de l'utilisateur.
- Ne crée jamais de fausses données personnelles, expériences, photos ou projets. Les données temporaires autorisées vont seulement dans `/lib/mock-data.ts`.
- Ne mets aucun secret dans le code, les prompts, les réponses ou Git. Protège `.env.local` dans `.gitignore`; `.env.example` contient seulement des noms de variables.
- Respecte les règles d'accessibilité, de sécurité, de bilinguisme, de design et d'architecture des deux documents de référence.
- À la fin, résume les changements, donne les étapes de vérification manuelle et propose le message de commit français. N'effectue pas de commit avant que l'utilisateur ait vérifié l'étape.

## Initialisation
Pour le premier prompt, travaille uniquement sur l'étape demandée. Avant d'installer une dépendance, présente sa version, son rôle et les alternatives, puis arrête-toi pour obtenir l'accord demandé par les règles du projet.
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
