# Journal des prompts — Pulart

## Outils utilisés
- Outil de vibe coding : Agent de VS Code (GitHub Copilot) et Codex
- IA de réflexion : à compléter
- Technique de prompt : CREATE

## Index des entrées
| N° | Jour | Étape | Sujet | Statut | Commit |
|----|------|-------|-------|--------|--------|
| 01 | J1 | 4 | Initialisation Next.js et dépôt | Validé | da0695b |
| 02 | J1 | 5 | Routage public FR/EN | Validé | da0695b |
| 03 | J1 | 5 | Structure globale et composants de base | Validé | da0695b |
| 04 | J1 | 6 | Hero de la page d’accueil | Validé | 67e9590 |
| 05 | J1 | 6 | Correction du thème clair/sombre | Validé | 67e9590 |
| 06 | J1 | 6 | Sections publiques complémentaires | Validé | 99cb49d |
| 07 | J1 | 7 | Détail projet et page 404 | À vérifier | — |

---

## Entrée 01 — Étape 4 : initialisation du projet
- **Date et jour** : J1 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : Validé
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

**7. Commit lié** : `da0695b` — Initialise le socle du portfolio Pulart.

**8. Leçon retenue**
Vérifier le dossier actif avant toute initialisation évite de créer un second socle à côté du projet attendu.

---

## Entrée 02 — Étape 5 : routage public français et anglais
- **Date et jour** : J1 / 30 novembre 2026
- **Outil** : Agent de VS Code (GitHub Copilot)
- **Statut** : Validé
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

**7. Commit lié** : `da0695b` — Initialise le socle du portfolio Pulart.

**8. Leçon retenue**
Dans Next.js 16 avec Cache Components, il faut lire la documentation de la version installée lorsqu'une route utilise des paramètres asynchrones.

---

## Entrée 03 — Étape 5 : structure globale et composants de base
- **Date et jour** : J1 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : Validé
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

**7. Commit lié** : `da0695b` — Initialise le socle du portfolio Pulart.

**8. Leçon retenue**
À compléter après vérification.

---

## Entrée 05 — Étape 6 : correction du thème clair/sombre
- **Date et jour** : J1 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : Validé
- **Objectif** : rendre le changement de thème visible sur toute la page et clarifier l’état du bouton.

**1. Prompt initial**
« Le mode clair est défectueux, inspire-toi de 2310index.com pour le module sombre/clair. »

**2. Résultat obtenu**
Le bouton rond doré affiche le soleil en clair et la lune en sombre. Le fond, les textes, les surfaces de l’accueil, l’en-tête, le sélecteur de langue et le pied de page suivent maintenant les tokens de thème.

**3. Problème rencontré**
L’ancienne règle imposait un Hero, un en-tête et un pied de page sombres même en thème clair ; les deux modes paraissaient donc identiques sur la page existante.

**4. Prompt amélioré**
À compléter si un écart apparaît pendant les contrôles.

**5. Résultat final**
Les deux thèmes sont visuellement distincts et suivent la palette Pulart sur la page d’accueil.

**6. Vérification**
Contrôle visuel de `/fr` en clair et en sombre ; le contraste de l’en-tête, de la navigation par langue et des boutons a également été vérifié.

**7. Commit lié** : `67e9590` — feat: ajoute le Hero et harmonise les thèmes.

**8. Leçon retenue**
À compléter après vérification.

---

## Schéma de la base de données (étape 8)
À compléter après proposition, relecture et validation du schéma SQL et de chaque politique RLS.

---

## Entrée 04 — Étape 6 : Hero de la page d’accueil
- **Date et jour** : J1 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : Validé
- **Objectif** : remplacer la page provisoire par un Hero responsive, bilingue et accessible.

**1. Prompt initial (CREATE)**
Voir `prompts/04-hero-accueil.md`.

**2. Résultat obtenu**
Hero responsive et bilingue ajouté avec des textes temporaires explicitement à remplacer.

**3. Problème rencontré**
Un import manquant de `cn` dans la navigation existante a été corrigé pendant la vérification du composant.

**4. Prompt amélioré**
À compléter si un écart apparaît pendant les contrôles.

**5. Résultat final**
Hero affiché sous une balise de section dans le repère principal commun de l’accueil.

**6. Vérification**
Contrôle visuel de `/fr` en clair et en sombre ; les ancres vers projets et contact ont été raccordées à l’étape 06.

**7. Commit lié** : `67e9590` — feat: ajoute le Hero et harmonise les thèmes.

**8. Leçon retenue**
À compléter après vérification.

---

## Entrée 06 — Étape 6 : sections publiques complémentaires
- **Date et jour** : J1 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : Validé
- **Objectif** : ajouter en une tâche les sections À propos, compétences, projets, expérience et contact, avec leurs ancres.

**1. Prompt initial (CREATE)**
Voir `prompts/06-sections-publiques.md`.

**2. Résultat obtenu**
Les cinq sections publiques sont intégrées après le Hero, les ancres de navigation pointent vers leurs identifiants, et les textes d’attente sont disponibles en français et en anglais.

**3. Problème rencontré**
Aucune donnée réelle n’étant disponible pour les sections, des états vides bilingues ont été ajoutés au lieu de fabriquer des compétences, projets, expériences ou coordonnées.

**4. Prompt amélioré**
À compléter si un écart apparaît pendant les contrôles.

**5. Résultat final**
Toutes les ancres de la navigation sont raccordées ; les textes provisoires indiquent où le contenu réel sera ajouté.

**6. Vérification**
Inspection visuelle de `/fr` en clair et en sombre ; `/en` affiche les textes traduits et les cinq sections sont présentes.

**7. Commit lié** : `99cb49d` — feat: ajoute les sections publiques.

**8. Leçon retenue**
À compléter après vérification.

---

## Entrée 07 — Étape 7 : détail projet et page 404
- **Date et jour** : J1 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : préparer la page détail d’un projet et une 404 personnalisée en français ou en anglais.

**1. Prompt initial (CREATE)**
Voir `prompts/07-detail-projet-404.md`.

**2. Résultat obtenu**
Modèle de page de détail bilingue prêt à recevoir des projets publiés, avec image, descriptions, technologies et liens. La 404 affiche un message et un lien d’accueil adaptés à la langue de l’URL.

**3. Problème rencontré**
Sans projets réels, `generateStaticParams` renvoyait une liste vide et Next.js 16 avec Cache Components bloquait la route. La route utilise maintenant une frontière Suspense pour résoudre les paramètres à la demande. Aucun contenu fictif n’a été ajouté.

**4. Prompt amélioré**
À compléter si un écart apparaît pendant les contrôles.

**5. Résultat final**
La route inconnue affiche correctement la 404 localisée ; le modèle de détail attend les projets qui seront saisis ultérieurement.

**6. Vérification**
Vérification visuelle sur `/fr/projets/unknown` et `/en/projets/unknown` : texte 404 traduit et lien vers la bonne page d’accueil. `git diff --check` sans erreur. Build et tests non lancés ; validation finale de l’utilisateur en attente.

**7. Commit lié** : à créer après validation manuelle.

**8. Leçon retenue**
Avec Cache Components, ne pas retourner de liste vide depuis `generateStaticParams` ; pour les slugs issus d’un contenu futur, résoudre les paramètres à la demande sous Suspense.
