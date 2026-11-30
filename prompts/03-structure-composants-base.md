# Étape 3 — Structure globale et composants de base

Lis `REGLES_DESIGN.md` et `REGLES_PROJET.md`. Lis aussi `AGENTS.md` et la documentation Next.js 16 pertinente dans `node_modules/next/dist/docs/` avant toute modification.

## CREATE

**Character** — Tu es un développeur Next.js App Router expérimenté, spécialisé en interfaces accessibles et systèmes de design.

**Request** — Complète l'étape 5 du brief : crée la structure publique commune du portfolio et ses composants de base. Ajoute la navigation fixe bilingue, le sélecteur FR/EN, la bascule clair/sombre suivant le système et mémorisée, le menu mobile plein écran refermable par Échap, le pied de page, un conteneur partagé, un bouton à variantes et une carte de projet réutilisable.

**Examples** — Utilise les routes et fichiers de langue déjà présents. Les composants vivent dans `components/public`, `components/shared` et `components/ui`. La carte reçoit ses textes, son image avec alt, ses technologies et ses liens par props ; n'ajoute aucun projet fictif à la page.

**Adjustments** — Respecte les tokens et les contrastes de `REGLES_DESIGN.md`, y compris en thème sombre. Garde les composants serveur par défaut et limite le code client à la navigation mobile et au changement de thème. Les textes de navigation et du pied de page existent en français et en anglais. Utilise seulement les dépendances prévues dans `REGLES_PROJET.md` déjà présentes dans le projet. Ne modifie pas le contenu provisoire, les autres modules, le schéma de base ou les secrets. Corrige la validation d'instant Next.js seulement si l'accès aux paramètres de route l'exige.

**Type of output** — La structure publique commune et les composants de base, avec la liste des fichiers modifiés.

**Extras** — Explique comment vérifier manuellement `/fr` et `/en`, le thème clair/sombre, le menu mobile avec la touche Échap, le focus clavier et la carte à trois largeurs d'écran. Propose le message de commit en français, sans créer le commit.
