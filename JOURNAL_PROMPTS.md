# Journal des prompts — Pulart

## Outils utilisés
- Outil de vibe coding : Agent de VS Code (GitHub Copilot) et Codex
- IA de réflexion : à compléter
- Technique de prompt : CREATE

## Index des entrées
| N° | Jour | Étape | Sujet | Statut | Commit |
|----|------|-------|-------|--------|--------|
| 01 | J1 | 4 | Initialisation Next.js et dépôt | À vérifier | — |
| 02 | J1 | 5 | Routage public FR/EN | À vérifier | — |
| 03 | J1 | 5 | Structure globale et composants de base | À vérifier | — |

---

## Entrée 01 — Étape 4 : initialisation du projet
- **Date et jour** : J1 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : initialiser le dépôt Pulart selon les règles de projet et de design.

**1. Prompt initial (CREATE)**
Voir `prompts/01-initialisation-nextjs.md`.

**2. Résultat obtenu**
Next.js App Router, TypeScript strict, Tailwind CSS v4, ESLint, polices Sora et Inter, variables de design, fichier `.env.example`, Git, instructions VS Code et structure de dossiers. Les outils et dépendances prévues pour les composants partagés sont maintenant présents.

**3. Problème rencontré**
Le générateur refusait la racine déjà remplie par la documentation. L'application a été créée dans un dossier temporaire du dépôt puis intégrée à sa racine. Le dossier temporaire a été retiré après intégration.

**4. Prompt amélioré**
Voir `prompts/01-initialisation-nextjs.md`.

**5. Résultat final**
Socle initial installé dans `porfolio_amerefdig`; le serveur de ce projet est lancé sur le port 3000.

**6. Vérification**
La page du nouveau projet a été ouverte dans l'aperçu VS Code sur `http://localhost:3000`. Les vérifications automatiques et le contrôle de l'ensemble de la configuration restent à faire.

**7. Commit lié** : à créer après validation manuelle.

**8. Leçon retenue**
Vérifier le dossier actif avant toute initialisation évite de créer un second socle à côté du projet attendu.

---

## Entrée 02 — Étape 5 : routage public français et anglais
- **Date et jour** : J1 / 30 novembre 2026
- **Outil** : Agent de VS Code (GitHub Copilot)
- **Statut** : À vérifier
- **Objectif** : préparer les routes `/fr`, `/en`, la redirection de `/` et la page 404.

**1. Prompt initial (CREATE)**
Voir `prompts/02-routage-fr-en.md`.

**2. Résultat obtenu**
Routes localisées, messages séparés par langue, redirection de la racine et page 404 bilingue.

**3. Problème rencontré**
La validation des navigations instantanées de Next.js signalait l'accès asynchrone aux paramètres de langue. Les routes concernées autorisent désormais une navigation bloquante selon la documentation Next.js 16.

**4. Prompt amélioré**
Voir `prompts/02-routage-fr-en.md`.

**5. Résultat final**
La page `/fr` s'affiche. Le contrôle manuel de `/en`, de la redirection `/` et d'une langue invalide reste à faire.

**6. Vérification**
Observation de `/fr` dans l'aperçu local. L'Agent de VS Code a indiqué que le lint et le build passaient; je n'ai pas relancé ces commandes ici.

**7. Commit lié** : à créer après validation manuelle.

**8. Leçon retenue**
Dans Next.js 16 avec Cache Components, il faut lire la documentation de la version installée lorsqu'une route utilise des paramètres asynchrones.

---

## Entrée 03 — Étape 5 : structure globale et composants de base
- **Date et jour** : J1 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : installer le shell public bilingue et les composants réutilisables de base.

**1. Prompt initial (CREATE)**
Voir `prompts/03-structure-composants-base.md`.

**2. Résultat obtenu**
Navigation responsive, changement de thème, pied de page, conteneur partagé, bouton à variantes, carte projet, configuration shadcn et tokens sémantiques clair/sombre.

**3. Problème rencontré**
À compléter après les contrôles manuels.

**4. Prompt amélioré**
À compléter si un écart apparaît pendant les contrôles.

**5. Résultat final**
En attente de la vérification des langues, du clavier, du thème et du rendu mobile/ordinateur.

**6. Vérification**
À faire : `/fr`, `/en`, thème système et bascule manuelle, ouverture/fermeture Échap du menu mobile, focus clavier et rendu à trois largeurs.

**7. Commit lié** : à créer après validation manuelle.

**8. Leçon retenue**
À compléter après vérification.

---

## Schéma de la base de données (étape 8)
À compléter après proposition, relecture et validation du schéma SQL et de chaque politique RLS.
