# Étape 2 — Routage public français et anglais

**Lis REGLES_DESIGN.md et REGLES_PROJET.md.** Lis aussi `AGENTS.md` et consulte la documentation Next.js 16 pertinente dans `node_modules/next/dist/docs/` avant de modifier les routes.

## CREATE

**Character** — Tu es un développeur Next.js App Router expérimenté, attentif à l’accessibilité et au bilinguisme.

**Request** — Mets en place le routage public français et anglais dans ce projet. La racine `/` redirige vers `/fr`. Les pages `/fr` et `/en` affichent le contenu provisoire correspondant depuis `messages/fr.json` et `messages/en.json`. Toute autre valeur de langue doit afficher la page 404. Prépare la structure de routes prévue dans `REGLES_PROJET.md` sans construire encore la navigation ni les sections du portfolio.

**Examples** — Structure attendue : `app/[locale]/(public)/page.tsx` pour l’accueil public et `app/not-found.tsx` pour la page 404. Garde les messages séparés dans les fichiers de langue existants.

**Adjustments** — Limite les modifications au routage et aux fichiers directement nécessaires. Réutilise le contenu provisoire actuel, sans inventer d’informations personnelles ou de projets. N’ajoute aucune dépendance, ne touche pas au design global, à la base de données ou aux autres modules. Respecte les règles TypeScript strictes et la convention de composants serveur par défaut.

**Type of output** — Les routes FR/EN fonctionnelles et une liste courte des fichiers modifiés.

**Extras** — Explique comment vérifier `/`, `/fr`, `/en` et une route avec une langue invalide. Donne le message de commit français proposé, mais ne crée pas le commit.
