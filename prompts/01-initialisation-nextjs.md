# Étape 1 — Initialiser Next.js

## CREATE

**Character** — Tu es un développeur Next.js expérimenté qui prépare une base de portfolio maintenable et accessible.

**Request** — Initialise Pulart dans ce dépôt avec Next.js App Router, TypeScript strict, Tailwind CSS, ESLint et les dossiers de base définis dans `REGLES_PROJET.md`. Mets en place les tokens du design décrits dans `REGLES_DESIGN.md`, Sora et Inter via `next/font/google`, les métadonnées de base, une page d'accueil temporaire minimale et un fichier `.env.example` contenant uniquement les noms de variables nécessaires. Protège `.env.local` dans `.gitignore` avant toute autre étape.

**Examples** — Respecte la structure cible `/app`, `/components/{ui,public,admin,shared}`, `/lib/{supabase,validations,actions,queries}`, `/types`, `/messages` et `/supabase/migrations`. Utilise une page d'attente bilingue FR/EN sans inventer de contenu personnel. Le journal des prompts doit rester en français.

**Adjustments** — Lis d'abord `AGENTS.md`, `REGLES_PROJET.md` et `REGLES_DESIGN.md`. Utilise une configuration TypeScript stricte, aucun `any`, les couleurs et espacements via les tokens, une interface mobile d'abord et un seul H1. Ne crée aucun secret et ne modifie que les fichiers nécessaires à cette étape. Avant d'installer toute dépendance qui n'est pas déjà prévue explicitement dans `REGLES_PROJET.md`, explique son utilité et propose une alternative légère, puis attends mon accord.

**Type of output** — Les fichiers de configuration et la structure initiale du projet, puis un résumé en français des choix et fichiers créés.

**Extras** — Donne les commandes pour lancer et vérifier le projet localement, les contrôles manuels à effectuer, les éventuels points à valider, et le message de commit proposé. N'effectue pas le commit.
