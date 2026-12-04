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
| 08 | J2 | 8 | Schéma Supabase initial | Appliqué, historique CLI réconcilié | — |
| 09 | J2 | 9 | Authentification et protection Admin | Validé | feat: sécurise l'accès à l'administration |
| 10 | J2 | 10 | Finitions visuelles : dégradés, verre et mouvement | Validé | 4b163df |
| 11 | J2 | 11 | Module Profil bilingue et publication publique | À vérifier | — |
| 12 | J2 | 11 | Casse du nom et photos distinctes Hero / À propos | À vérifier | — |
| 13 | J2 | 11 | Formulaire contact, téléchargement CV et footer | À vérifier | — |
| 14 | J2 | 12 | Module Projets | À vérifier | caa1623 |
| 15 | J2 | 13 | Module Compétences | Validé | 3388819 |
| 16 | J2 | 14 | Galerie et progression de lecture | Validé | 7b20bd0 |
| 17 | J3 | 17 | Réglages SEO et métadonnées sociales | Validé | feat: ajoute les réglages SEO |
| 18 | J3 | 18 | Module Expérience et formation | À vérifier | — |
| 19 | J3 | 19 | Gestion des réseaux sociaux | Validé | feat: complète les réglages visuels et sociaux |
| 20 | J3 | 20 | Bascule du thème dans l’Admin | Validé | feat: complète les réglages visuels et sociaux |
| 21 | J3 | 21 | Logo de navigation et favicon administrables | Validé | feat: complète les réglages visuels et sociaux |
| 22 | J3 | 22 | Boîte de réception des messages | Migration appliquée, à vérifier | — |
| 23 | J3 | 23 | Mode maintenance et sidebar Admin | Migration appliquée, à vérifier | — |
| 24 | J3 | 24 | Identité visuelle de l’Admin | À vérifier | — |
| 25 | J3 | 25 | Logo distinct en thème sombre | Migration à valider | — |
| 39 | J5 | 39 | Accès à tous les projets | À vérifier | — |
| 40 | J5 | 40 | Frise chronologique du parcours | À vérifier | — |
| 41 | J5 | 41 | Détails interactifs de la frise | À vérifier | — |
| 42 | J5 | — | Refonte verticale de la frise | À vérifier | style: refond la frise en parcours vertical |
| 43 | J5 | — | Retour au parcours curviligne | À vérifier | — |
| 44 | J5 | — | Animation, largeur et pictogrammes de la frise | À vérifier | — |
| 45 | J5 | — | Animation de survol des boutons, tous thèmes | À vérifier | — |
| 46 | J5 | — | Détails de la frise en fenêtre contextuelle | À vérifier | — |
| 47 | J5 | — | Réalisations indépendantes dans la Galerie | Migration appliquée, à vérifier | — |
| 48 | J5 | — | Ordre de navigation et regroupement des cartes Galerie | À vérifier | — |
| 49 | J5 | — | Suppression de la ligne colorée de la navbar | À vérifier | — |
| 50 | J5 | — | Curseur et halo thématiques sur le site public | Exception autorisée, à vérifier | — |
| 51 | J6 | — | Bibliothèque des ressources, URL privée et limitation des connexions | Migration appliquée ; déploiement à vérifier | feat: sécurise l’accès privé et facilite les ressources |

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

## Schéma et raccordement Supabase (étape 8)
Voir l’entrée 08 ci-dessous. La migration initiale a été exécutée dans le projet Supabase `amadourefdig` le 30 novembre 2026 et les huit tables, leur activation RLS et les buckets `images` et `cv` ont été vérifiés. Les clés publiques locales sont configurées dans `.env.local` (ignoré par Git), les bibliothèques JavaScript/SSR et le CLI sont installés, et les clients navigateur/serveur sont prêts. Le CLI est lié au projet distant et son historique de migration est réconcilié : la version `20261130000000` figure en local et à distance. Le SQL n’a pas été rejoué.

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

---

## Entrée 08 — Étape 8 : modéliser la base de données
- **Date et jour** : J2 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : Appliqué dans Supabase — historique CLI réconcilié
- **Objectif** : proposer les huit tables, leurs contraintes, les index, les règles RLS et les buckets de fichiers.

**1. Prompt initial (CREATE)**
Voir `prompts/08-schema-base.md`.

**2. Résultat obtenu**
Schéma validé par l’utilisateur. La proposition est conservée dans `supabase/proposals/08-schema-initial.sql` et la migration versionnée correspondante est préparée dans `supabase/migrations/20261130000000_initial_schema.sql`. Elle couvre les huit tables métier, les dates de création/modification, les contraintes de bilinguisme à la publication d’un projet, la visibilité des autres contenus, les index, les politiques RLS et les buckets `images` et `cv` avec leurs limites de type et de poids.

**3. Problème rencontré**
La migration a été appliquée depuis l’éditeur SQL du projet, ce qui n’enregistrait pas automatiquement sa version dans l’historique CLI. Le premier jeton CLI ne disposait pas du droit `database_write` et a été révoqué. Un jeton temporaire limité au projet, valable sept jours, avec lecture des paramètres et lecture/écriture pour la base et les migrations, a permis de lier le CLI et d’inscrire la version déjà appliquée, sans réexécuter le SQL.

**4. Prompt amélioré**
À compléter selon les retours de relecture.

**5. Résultat final**
Le schéma validé est appliqué dans le projet Supabase. Le CLI est lié au projet `amadourefdig`, et la migration `20261130000000` est enregistrée comme appliquée. La connexion locale est configurée et les clients navigateur et serveur sont prêts dans `lib/supabase`. Le contact public n’a pas de droit SQL de lecture ou d’insertion sur `messages` ; l’écriture devra passer par un traitement serveur sécurisé.

**6. Vérification**
L’éditeur SQL a confirmé « Success. No rows returned ». Une requête de contrôle a retrouvé les huit tables métier, les huit tables avec RLS activé et les buckets `cv` et `images`. `.env.local` est ignoré par Git et contient l’URL et la clé publique du projet. Les packages `@supabase/supabase-js` 2.120.0, `@supabase/ssr` 0.12.7 et le CLI 3.4.0 sont installés. `supabase migration list --remote` confirme que `20261130000000` figure en local et à distance (`2026-11-30 00:00:00`). Aucun `db push` ni rejeu SQL n’a été effectué. Le CLI a indiqué que les contrôles de version des services étaient ignorés faute de droit de lecture sur les secrets des clés API; cela n’a pas empêché la réparation de l’historique.

**Décisions validées**
- `niveau` de compétence est proposé comme entier facultatif de 1 à 5.
- Chaque projet a une image principale dans cette version, alignée sur le composant actuel.
- Le français est requis à la création ; la traduction anglaise est requise pour publier un projet.
- Les comptes d’inscription publique doivent rester désactivés ; les politiques `authenticated` supposent qu’un seul compte administrateur existe.
- Les tables de contenu utilisent `publie` (ou `statut` pour les projets) et restent invisibles publiquement par défaut.
- Les buckets `images` et `cv` sont proposés en lecture publique, avec écriture réservée à l’administrateur.
- Le formulaire public transmettra les messages via un traitement serveur validé, sans accès anonyme direct à la table.

**7. Commit lié** : à créer après validation et application de l’étape.

**8. Leçon retenue**
À compléter après validation.

---

## Entrée 14 — Étape 12 : module Projets
- **Date et jour** : J2 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : créer, modifier, trier, publier, masquer et supprimer les projets depuis l’Admin, puis les afficher en français et en anglais sur le portfolio.

**1. Prompt initial (CREATE)**
Voir `prompts/14-module-projets.md`.

**2. Résultat obtenu**
Module Admin bilingue appuyé sur la table existante, validation Zod côté client et serveur, upload image contrôlé, confirmation des remplacements et suppressions. Les listes et détails publics lisent maintenant les projets publiés depuis Supabase.

**3. Problème rencontré**
Une règle ESLint `prefer-const` a été corrigée pendant la vérification.

**4. Prompt amélioré**
À compléter après vérification manuelle dans l’Admin et sur les pages publiques.

**5. Résultat final**
À vérifier : créer un projet masqué, le publier avec ses traductions, modifier l’ordre et l’image, le masquer, puis le supprimer.

**6. Vérification**
`npm run lint`, `npx tsc --noEmit` et `git diff --check` passent. Reste à vérifier les opérations avec Supabase, les traductions FR/EN et les détails de projet dans le navigateur.

**7. Commit lié** : à créer après validation manuelle.

**8. Leçon retenue**
À compléter après validation.

---

## Entrée 15 — Étape 13 : module Compétences
- **Date et jour** : J2 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : Validé
- **Objectif** : gérer les compétences depuis l’Admin et afficher les entrées publiées sur le portfolio.

**1. Prompt initial (CREATE)**
Voir `prompts/15-module-competences.md`.

**2. Résultat obtenu**
Module Admin avec création, modification, visibilité, ordre, niveau et icône Lucide choisie dans une liste autorisée. La page publique lit les compétences publiées, les groupe par catégorie et reprend le français si une traduction anglaise manque.

**3. Problème rencontré**
Aucun problème de code bloquant pendant les contrôles statiques.

**4. Prompt amélioré**
À compléter après vérification manuelle des opérations dans l’Admin.

**5. Résultat final**
À vérifier avec les compétences réelles de l’utilisateur ; aucune compétence fictive n’est ajoutée.

**6. Vérification**
ESLint, TypeScript et `git diff --check` passent. Vérification manuelle confirmée par l’utilisateur.

**7. Commit lié** : commit séparé `feat: gère les compétences publiées` sur `main`.

**8. Leçon retenue**
À compléter après validation.

---

## Entrée 12 — Étape 11 : casse du nom et photos du Hero / À propos
- **Date et jour** : J2 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : afficher le nom avec sa casse d’origine, garder le noir et blanc dans « À propos », et afficher une autre photo dans le Hero sans couper la tête.

**1. Prompt initial (CREATE)**
Voir `prompts/12-hero-avatar.md`.

**2. Résultat obtenu**
Le nom du Hero ne force plus les majuscules. La photo de la section « À propos » garde son noir et blanc. Un champ Admin distinct est prêt pour la photo du Hero, affichée en entier avec `object-contain`.

**3. Problème rencontré**
La classe `uppercase` transformait le nom en capitales. La première version avait aussi retiré par erreur le noir et blanc de « À propos » et réutilisait la même photo dans le Hero.

**4. Prompt amélioré**
Préserver la casse du nom, restaurer le noir et blanc dans « À propos » et ajouter un champ séparé pour la photo du Hero. Afficher l’image entière sans recadrage.

**5. Résultat final**
Le champ Admin distinct du Hero et la compatibilité avec l’ancienne base sont prêts. Après validation de l’utilisateur, la colonne `photo_hero_url` a été ajoutée au projet Supabase de production depuis l’éditeur SQL.

**6. Vérification**
ESLint, TypeScript et le diff passent. L’éditeur Supabase a confirmé « Success. No rows returned », puis une requête en lecture seule a confirmé la présence de `photo_hero_url`. Vérifier ensuite `/admin/profil`, téléverser deux photos distinctes et contrôler `/fr` et `/en`.

**7. Commit lié** : à créer après validation manuelle.

**8. Leçon retenue**
Une classe typographique peut modifier la casse des données réelles ; préserver des champs d’image séparés permet d’ajuster le cadrage et le traitement de chacune.

---

## Entrée 09 — Étape 9 : authentification Admin
- **Date et jour** : J2 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : Validé
- **Objectif** : permettre la connexion du compte administrateur et protéger `/admin` côté Proxy et côté serveur.

**1. Prompt initial (CREATE)**
Voir `prompts/09-authentification-admin.md`.

**2. Résultat obtenu**
Écran de connexion français avec Supabase Auth, tableau de bord privé provisoire, déconnexion et contrôle `auth.getUser()` dans le Proxy ainsi que dans la page et l’action de déconnexion. L’inscription publique n’est pas exposée.

**3. Problème rencontré**
La commande ESLint complète signale une erreur préexistante dans `components/public/ThemeToggle.tsx` (mise à jour d’état synchrone dans un effet). ESLint ciblé sur les nouveaux fichiers passe. La dépendance Zod n’est pas installée : aucun paquet n’a été ajouté ; le serveur vérifie le type et la présence des champs, en complément des contraintes HTML du formulaire.

**4. Prompt amélioré**
À compléter selon les retours de vérification.

**5. Résultat final**
L’authentification et la protection Admin ont été vérifiées et validées par l’utilisateur. Le tableau de bord est prêt à recevoir le module de profil.

**6. Vérification**
Validation manuelle confirmée par l’utilisateur. `git diff --check` sans erreur et ESLint ciblé sur les nouveaux fichiers sans erreur. Le lint global reste bloqué par l’erreur préexistante signalée ci-dessus.

**7. Commit lié** : `feat: sécurise l'accès à l'administration`.

**8. Leçon retenue**
Les accès se testent dans l’application avec le compte administrateur Supabase créé séparément ; les identifiants ne sont pas codés dans le projet.

---

## Entrée 10 — Étape 10 : finitions visuelles
- **Date et jour** : J2 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : Validé
- **Objectif** : intégrer des dégradés subtils, des animations douces et un peu de glassmorphism dans le site.

**1. Prompt initial (CREATE)**
Voir `prompts/10-finitions-design.md`.

**2. Résultat obtenu**
Le Hero reçoit un halo bleu-cyan discret et une apparition en fondu avec une montée douce. La navigation, les cartes, les états provisoires des sections et le panneau latéral du détail projet utilisent une surface vitrée neutre avec fond de repli. Les sections emploient les tokens de surface communs aux deux thèmes.

**3. Problème rencontré**
Aucune dépendance ajoutée. Les préférences de mouvement réduit sont respectées pour l’animation du Hero, le déplacement des cartes et le rétrécissement des boutons.

**4. Prompt amélioré**
À compléter selon les retours de relecture.

**5. Résultat final**
La refonte des finitions visuelles est validée par l’utilisateur. Le portfolio conserve une direction cohérente dans les deux thèmes et reste prêt pour le futur module de profil.

**6. Vérification**
`npm run lint`, le contrôle TypeScript et `git diff --check` passent. Le serveur local répond en HTTP 200. L’aperçu du site a été consulté à 390 px en mode sombre ; les captures claire et sombre ainsi que la navigation ont été contrôlées dans le navigateur intégré VS Code. Validation finale confirmée par l’utilisateur.

**7. Commit lié** : `4b163df` — style: affine l'ambiance visuelle du portfolio.

**8. Leçon retenue**
À compléter après validation.

---

## Entrée 13 — Étape 11 : formulaire contact, CV et footer
- **Date et jour** : J2 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : recevoir les demandes depuis un formulaire, déplacer les coordonnées dans le footer et télécharger le CV sans ouvrir une page séparée.

**1. Prompt initial (CREATE)**
Remplacer les liens de contact par un formulaire bilingue qui envoie un e-mail, déplacer e-mail/WhatsApp/CV au footer, forcer le téléchargement du PDF et passer le CTA principal sur fond jaune.

**2. Résultat obtenu**
Formulaire avec validation Zod côté client et serveur, honeypot, délai minimal, limitation côté serveur et messages génériques. Envoi via Resend à l’adresse du profil publié. Le footer affiche e-mail, WhatsApp et le lien de téléchargement du CV. Le CTA principal est jaune.

**3. Problème rencontré**
L’envoi réel nécessite `RESEND_API_KEY`, `RESEND_FROM_EMAIL` et une adresse d’expédition autorisée chez Resend ; ces secrets ne sont pas dans le dépôt.

**4. Prompt amélioré**
Configurer les deux variables Resend localement et dans le déploiement, puis envoyer un message de contrôle à l’adresse enregistrée dans le profil publié.

**5. Résultat final**
Le code est prêt ; le test d’envoi nécessite la configuration privée Resend.

**6. Vérification**
Lint, TypeScript, diff, affichage bilingue, soumission invalide, honeypot, délai, limite serveur, e-mail reçu et téléchargement du PDF à vérifier.

**7. Commit lié** : à créer après validation.

---

**8. Leçon retenue**
Le formulaire public doit préserver l’adresse du destinataire côté serveur et ne jamais accepter un destinataire fourni par le navigateur.

---

## Entrée 11 — Étape 11 : module Profil
- **Date et jour** : J2 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : gérer les informations du profil dans l’Admin et afficher les données publiées sur le site.

**1. Prompt initial (CREATE)**
Voir `prompts/11-module-profil.md`.

**2. Résultat obtenu**
Formulaire français avec champs FR | EN, coordonnées, publication, photo de profil et CV. L’action vérifie l’administrateur, valide avec Zod et contrôle le vrai format des fichiers avant l’envoi dans les buckets existants. Les remplacements de fichiers exigent une confirmation. Le site public utilise uniquement la lecture anonyme des profils publiés, avec repli de traduction vers le français.

**3. Problème rencontré**
Zod 4.6.7 a été ajouté comme dépendance directe après autorisation. Le mode hors ligne n’avait pas le paquet en cache ; l’installation autorisée depuis npm a réussi sans mettre à jour les autres dépendances. La vérification manuelle a ensuite révélé deux erreurs : le prérendu de `/admin/profil` rencontrait une valeur temporelle instable (Date.now), et l’envoi des fichiers dépassait la limite de 1 Mo des Server Actions.

**4. Prompt amélioré**
Ajouter une frontière Suspense et `connection()` aux pages Admin dynamiques, puis configurer la limite des Server Actions à 10 Mo pour autoriser l’envoi combiné de deux photos (2 Mo chacune) et d’un CV (5 Mo).

**5. Résultat final**
Frontière Suspense et rendu à la demande ajoutés aux pages du tableau de bord et du profil. Limite des Server Actions relevée à 10 Mo. Le redémarrage du serveur et la vérification manuelle de l’enregistrement restent à faire par l’utilisateur.

**6. Vérification**
ESLint, `npx tsc --noEmit` et `git diff --check` passent après les corrections. Redémarrer le serveur Next.js, puis vérifier `/admin/profil`, l’enregistrement et la publication avec des données réelles, la validation invalide, les uploads et le remplacement confirmé, puis le site en `/fr` et `/en`.

**7. Commit lié** : à créer après validation manuelle.

**8. Leçon retenue**
À compléter après validation.

---

## Entrée 16 — Étape 14 : Galerie et progression de lecture
- **Date et jour** : J2 / 30 novembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : présenter les créations publiées autour de l’avatar dans une Galerie, juste avant Contact, et visualiser le défilement avec une barre dégradée.

**1. Prompt initial (CREATE)**
Voir `prompts/16-galerie-et-progression.md`.

**2. Résultat obtenu**
Galerie bilingue alimentée par les projets publiés, avec les cartes qui tournent en boucle autour d’une photo centrale sans cadre. Le profil Admin propose une photo dédiée à la Galerie. Ajout du lien de navigation et de la barre de progression bleu-cyan sur les pages publiques.

**3. Problème rencontré**
La règle de design déconseillait les cartes en éventail ; l’utilisateur a confirmé explicitement une exception. L’observation directe de la référence a permis de constater la rotation automatique. L’ajout d’une photo indépendante à la Galerie requiert une colonne à faire relire avant application.

**4. Prompt amélioré**
À compléter après vérification manuelle des projets publiés et du rendu responsive.

**5. Résultat final**
À vérifier dans le navigateur en FR/EN, en thème clair/sombre et sur mobile/ordinateur.

**6. Vérification**
Lint, TypeScript et `git diff --check` passent. Le rendu animé et la position avant Contact ont été observés en local. Reste à relire puis appliquer la migration, choisir une photo dans l’Admin et vérifier FR/EN, clair/sombre et mobile/ordinateur.

**7. Commit lié** : commit séparé `feat: ajoute la galerie animée` sur `main`.

**8. Leçon retenue**
La galerie réutilise les projets et photos déjà administrables, sans inventer de contenu ni ajouter de table.

---

## Entrée 17 — Étape 17 : réglages SEO et métadonnées sociales
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : Validé
- **Objectif** : administrer les métadonnées bilingues du portfolio et les exposer aux moteurs et plateformes de partage.

**1. Prompt initial (CREATE)**
Voir `prompts/17-module-seo.md`.

**2. Résultat obtenu**
Page Admin `/admin/seo` avec titres, descriptions, image de partage et publication. Les métadonnées Open Graph et Twitter sont localisées sur l’accueil et les pages de projets ; le profil public et son image Hero servent de repli. Le schéma Supabase existant est réutilisé sans migration.

**3. Problème rencontré**
Aucun problème bloquant rapporté pendant la validation.

**4. Prompt amélioré**
À compléter si un écart apparaît pendant les contrôles.

**5. Résultat final**
Module SEO validé par l’utilisateur.

**6. Vérification**
`git diff --check` passe. Vérification finale acceptée par l’utilisateur.

**7. Commit lié** : `feat: ajoute les réglages SEO`.

**8. Leçon retenue**
Conserver une source de repli issue du profil afin que les pages publiques gardent des métadonnées utiles avant la configuration SEO.

---

## Entrée 19 — Étape 19 : gestion des réseaux sociaux
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : gérer depuis l’Admin les liens sociaux affichés dans le pied de page.

**1. Prompt initial (CREATE)**
Voir `prompts/19-liens-sociaux.md`.

**2. Résultat obtenu**
Page Admin pour ajouter, modifier, ordonner, publier, masquer et supprimer les liens de réseaux sociaux. Le pied de page lit uniquement les liens publiés, ordonnés depuis la table existante.

**3. Problème rencontré**
Aucun problème bloquant identifié pendant l’implémentation.

**4. Prompt amélioré**
À compléter après vérification manuelle.

**5. Résultat final**
À vérifier en français/anglais, en clair/sombre et sur mobile/ordinateur.

**6. Vérification**
`git diff --check` passe. Ajouter et publier un lien réel dans `/admin/liens-sociaux`, puis vérifier son affichage au pied de page. Tester l’URL invalide, le masquage, l’ordre et la confirmation avant suppression.

**7. Commit lié** : à créer après validation.

**8. Leçon retenue**
Réutiliser les tables déjà prévues au schéma rend les contenus du pied de page modifiables sans migration.

---

## Entrée 20 — Étape 20 : bascule du thème dans l’Admin
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : pouvoir changer le thème clair/sombre directement depuis l’espace Admin.

**1. Prompt initial (CREATE)**
Voir `prompts/20-theme-admin.md`.

**2. Résultat obtenu**
Ajout d’un bouton de bascule accessible dans l’en-tête Admin. Il réutilise le fournisseur de thème global et conserve donc le même choix que le site public dans ce navigateur.

**3. Problème rencontré**
Le fournisseur `next-themes` englobait déjà `/admin`, mais aucun bouton de bascule n’était présent dans l’en-tête Admin.

**4. Prompt amélioré**
À compléter après vérification manuelle.

**5. Résultat final**
À vérifier en basculant clair/sombre dans l’Admin et en confirmant la synchronisation avec le site public.

**6. Vérification**
`git diff --check` passe. Reste à vérifier le contraste et l’affichage en mode clair/sombre, ainsi que le rendu de l’en-tête sur mobile.

**7. Commit lié** : à créer après validation.

**8. Leçon retenue**
Le thème partagé s’applique à toutes les routes; chaque espace doit rendre sa commande de bascule visible s’il doit pouvoir la modifier.

---

## Entrée 21 — Étape 21 : logo de navigation et favicon
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : Migration appliquée, contrôle visuel à vérifier
- **Objectif** : permettre de personnaliser le logo de la navbar et le favicon depuis le profil Admin.

**1. Prompt initial (CREATE)**
Voir `prompts/21-logo-et-favicon.md`.

**2. Résultat obtenu**
Le formulaire de profil reçoit deux fichiers distincts : logo PNG/WebP pour la navigation et favicon PNG carré. La navbar et les métadonnées utilisent les URL stockées dans le profil publié. Le favicon statique par défaut est préservé sous `public/favicon-default.ico`.

**3. Problème rencontré**
Le schéma existant n’avait pas de colonnes pour ces fichiers et le favicon `app/favicon.ico` de Next.js prévalait sur `generateMetadata`. La migration séparée a ajouté les deux colonnes; l’icône par défaut est conservée dans `public/`.

**4. Prompt amélioré**
Ajouter des colonnes nullable pour les deux URL, conserver un repli vers le favicon Pulart existant et ne pas appliquer la migration avant relecture.

**5. Résultat final**
À vérifier après enregistrement de vraies images depuis l’Admin.

**6. Vérification**
La migration `20261201010000` figure dans l’historique distant Supabase. ESLint, TypeScript et `git diff --check` passent. La navigation publique FR/EN et les deux thèmes ont été contrôlés en ligne. Le formulaire contact est affiché, mais aucun envoi réel n’a été déclenché. Le favicon et le rendu mobile restent à contrôler visuellement.

**7. Commit lié** : `feat: complète les réglages visuels et sociaux`.

**8. Leçon retenue**
Les conventions de favicon de Next.js doivent être prises en compte pour qu’une icône enregistrée en base puisse remplacer l’icône statique.

---

## Entrée 22 — Étape 22 : boîte de réception des messages
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : Migrations appliquées, à vérifier
- **Objectif** : conserver les messages envoyés par le formulaire et permettre à l’administrateur de les lire, marquer comme lus/non lus et supprimer.

**1. Prompt initial (CREATE)**
Voir `prompts/22-boite-reception.md`.

**2. Résultat obtenu**
Le formulaire conserve les messages dans Supabase avant la tentative de notification par e-mail. Une boîte Admin liste les messages et permet de basculer lu/non lu et de supprimer après confirmation.

**3. Problème rencontré**
La table existe déjà, mais Supabase n’autorisait pas encore les insertions publiques contrôlées par le formulaire. La validation client incluait aussi le champ technique de délai, ce qui pouvait déclencher à tort le message qui parle de la longueur du texte. Les variables Resend étaient absentes de `.env.local`, ce qui bloquait l’action avant l’enregistrement.

**4. Prompt amélioré**
Valider séparément les champs visibles du formulaire et garder le contrôle du délai anti-robot côté serveur; afficher une erreur client adaptée au champ en cause.

**5. Résultat final**
La validation côté navigateur ne signale plus le champ de délai comme une erreur de texte et indique si le nom ou l’e-mail est invalide. La politique d’insertion publique limitée est appliquée sur Supabase. En l’absence de configuration Resend, le message est enregistré et le formulaire l’indique clairement.

**6. Vérification**
La migration `20261201020000` figure dans l’historique distant Supabase. ESLint ciblé et `git diff --check` passent. Le formulaire et ses trois champs sont présents en FR et en EN sur le site en ligne. Aucun message de test n’a été envoyé : la notification e-mail, la réception Admin et le statut lu/non lu restent donc à contrôler.

**7. Commit lié** : à créer après validation.

**8. Leçon retenue**
La politique RLS doit permettre l’insertion publique minimale, sans accorder au public la lecture des messages.

---

## Entrée 23 — Étape 23 : mode maintenance administrable
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : Migration appliquée, vérification manuelle à faire
- **Objectif** : activer une page de maintenance bilingue depuis l’Admin, avec un CTA configurable, tout en maintenant l’accès Admin et en affichant sa navigation dans une sidebar responsive.

**1. Prompt initial (CREATE)**
Voir `prompts/23-mode-maintenance.md`.

**2. Résultat obtenu**
Ajout d’un module Admin pour régler le titre, le message et le libellé bilingues, l’URL du CTA et l’état du mode maintenance. Le site public remplace ses pages par la page de maintenance activée ; `/admin` reste indépendant. La navigation Admin est maintenant dans une sidebar desktop et un panneau repliable sur mobile.

**3. Migration proposée**
La migration `20261201030000_maintenance_mode.sql` ajoute les champs à `apparence` et vérifie en base que le contenu et la destination sont complets lorsque la maintenance est activée. Elle conserve les politiques RLS existantes. Après validation de l’utilisateur, elle a été appliquée au projet Supabase `amadourefdig`.

**4. Vérification**
L’accès public FR/EN et l’accès Admin sont disponibles en ligne. Le mode maintenance, son CTA et le panneau mobile n’ont pas été activés pendant cette passe, afin de ne pas modifier l’état public du site. Ils restent à vérifier manuellement, avec retour du mode maintenance à l’état initial.

**5. Commit lié** : à créer après vérification.

---

## Entrée 29 — Apparitions au défilement
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : Commit et push effectués
- **Objectif** : ajouter des animations d’entrée discrètes aux sections du portfolio.

**1. Prompt initial (CREATE)**
Ajouter des animations sobres au site, sans bibliothèque externe, en respectant la préférence de réduction des animations.

**2. Résultat obtenu**
Les titres de section, cartes de projet, compétences, expériences, formulaire, galerie et contenus des pages de projet apparaissent progressivement au défilement avec un fondu et une montée de 24 px. Les cartes d’une même liste sont légèrement décalées. Le comportement est désactivé pour les visiteurs ayant choisi « réduire les animations » et le contenu reste visible si `IntersectionObserver` n’est pas disponible.

**3. Fichiers concernés**
`app/globals.css`, `components/public/ScrollRevealObserver.tsx`, `components/public/PublicSiteContent.tsx`, `components/public/SectionHeading.tsx`, `components/public/AboutSection.tsx`, `components/public/SkillGroups.tsx`, `components/public/ProjectsSection.tsx`, `components/public/ExperienceSection.tsx`, `components/public/ContactForm.tsx`, `components/public/GallerySection.tsx`, `components/public/GalleryOrbit.tsx`, `components/public/ProjectDetail.tsx`, `components/public/Hero.tsx`, `components/public/ProjectCard.tsx`, `components/public/SiteHeader.tsx`.

**4. Vérification**
ESLint, TypeScript et `git diff --check` passent. Le code a été poussé sur `main` ; contrôler visuellement l’accueil et une page projet, ainsi que le thème clair/sombre, FR/EN et `prefers-reduced-motion`.

**5. Commit lié** : `b0cd50a` — `style: animer les transitions du portfolio`.

---

## Entrée 30 — Navigation accessible au clavier
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : Code prêt, validation utilisateur en attente
- **Objectif** : permettre de passer directement au contenu et de garder le focus dans le menu mobile.

**1. Prompt initial (CREATE)**
Effectuer la revue finale d’accessibilité et d’affichage responsive du portfolio ; corriger les défauts concrets relevés.

**2. Résultat obtenu**
La navigation comprend un lien bilingue « Aller au contenu principal ». Le menu plein écran retient désormais le focus pendant la navigation au clavier, Échap le ferme et replace le focus sur son bouton, et le choix d’une section déplace ensuite le focus sur son titre.

**3. Fichiers concernés**
`messages/fr.json`, `messages/en.json`, `components/public/SiteHeader.tsx`, `components/public/SectionHeading.tsx`, `components/public/GallerySection.tsx`, `app/[locale]/(public)/page.tsx`, `components/public/ProjectDetail.tsx`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
ESLint, TypeScript et `git diff --check` passent. Au clavier, vérifier que Tab révèle le lien d’accès direct, qu’il cible le contenu, que Tab et Maj+Tab restent dans le menu mobile, qu’Échap le ferme, et qu’une section choisie reçoit le focus. Refaire en FR/EN.

**5. Commit lié** : à créer après validation.

---

---

## Entrée 50 — Curseur et halo thématiques sur le site public
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : Exception autorisée, à vérifier
- **Objectif** : afficher un curseur personnalisé avec halo, adapté au thème, sans l'activer dans l'Admin.

**1. Prompt initial (CREATE)**
Ajouter au portfolio public un curseur stylé accompagné d'un halo lié au thème clair ou sombre.

**2. Résultat obtenu**
Après comparaison visuelle avec 2310index.com dans Brave, la flèche native reste visible et un halo circulaire bleu en mode clair ou cyan en mode sombre la suit avec un léger retard. Le halo s'intensifie et s'élargit au-dessus des liens et boutons. L'effet est limité au site public et désactivé sur tactile ou avec la préférence de réduction du mouvement ; l'Admin garde son comportement natif. L'exception a été précisée dans `REGLES_DESIGN.md` après autorisation.

**3. Fichiers concernés**
`components/public/PublicCursor.tsx`, `app/[locale]/(public)/layout.tsx`, `app/globals.css`, `REGLES_DESIGN.md`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
Le curseur de référence a été observé directement dans Brave sur le hero, le fond et la navigation. Le rendu Pulart reste à vérifier sur le site local en mode clair et sombre, au clavier, sur tactile et avec la préférence de réduction du mouvement.

**5. Commit lié** : à créer après validation.

---

## Entrée 49 — Suppression de la ligne colorée de la navbar
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : retirer les pointillés colorés affichés sous le logo dans la navbar.

**1. Prompt initial (CREATE)**
Retirer les pointillés colorés qui se trouvent en bas du logo dans la navbar.

**2. Résultat obtenu**
La ligne de signature a été retirée du header. La signature colorée sous le Hero est conservée.

**3. Fichiers concernés**
`components/public/SiteHeader.tsx`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
La signature du Hero reste la seule utilisation des styles partagés ; aucun style du Hero n'a été supprimé.

**5. Commit lié** : à créer après validation.

---

## Entrée 47 — Réalisations indépendantes dans la Galerie
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : Migration appliquée, interface à vérifier
- **Objectif** : permettre de publier dans la Galerie des créations autonomes, distinctes des projets et de leurs fiches.

**1. Prompt initial (CREATE)**
Choisir la meilleure façon d'ajouter des réalisations supplémentaires dans la Galerie et l'implémenter.

**2. Résultat obtenu**
Un module Admin dédié permet de créer, modifier, ordonner, publier/masquer et supprimer des réalisations bilingues avec image, catégorie et description. La Galerie mélange ces créations aux projets ; les réalisations s'ouvrent en détail dans une boîte de dialogue. L'image peut être retirée depuis l'Admin.

**3. Fichiers concernés**
`supabase/proposals/48-galerie-realisations.sql`, `app/admin/(dashboard)/realisations`, `app/admin/(dashboard)/images/actions.ts`, `components/admin/AdminNavigation.tsx`, `components/public/GallerySection.tsx`, `components/public/GalleryOrbit.tsx`, `lib/gallery-creation-queries.ts`, `lib/validations/gallery-creation.ts`, `messages/fr.json`, `messages/en.json`, `app/globals.css`, `REGLES_PROJET.md`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
ESLint et TypeScript passent. La migration `20261203000000_gallery_creations.sql` est appliquée au projet Supabase `amadourefdig`. Une requête en lecture seule confirme la table, RLS activée, et les politiques `anon SELECT` publié / `authenticated ALL`. À vérifier visuellement dans l'Admin et la Galerie publique.

**5. Commit lié** : à créer après validation.

---

## Entrée 48 — Ordre de navigation et regroupement des cartes Galerie
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : suivre l'ordre des sections de la page dans la navigation et éviter d'intercaler des emplacements vides entre les cartes Galerie remplies.

**1. Prompt initial (CREATE)**
Réordonner les liens de la navbar selon l'ordre de la page et placer toutes les cartes contenant du contenu à la suite.

**2. Résultat obtenu**
Les liens suivent maintenant À propos, Compétences, Projets, Expérience, Certifications, Galerie et Contact. Les cartes publiées de la Galerie occupent les premiers emplacements successifs de l'anneau ; les emplacements vides restent groupés à la fin.

**3. Fichiers concernés**
`components/public/SiteHeader.tsx`, `components/public/GalleryOrbit.tsx`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
La navigation est alignée sur l'ordre des sections rendu par la page d'accueil. Aucun test navigateur n'a été effectué.

**5. Commit lié** : à créer après validation.

---

## Entrée 46 — Détails de la frise en fenêtre contextuelle
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : afficher les détails d'une expérience ou formation dans une fenêtre à côté de la frise après clic, plutôt qu'en dessous.

**1. Prompt initial (CREATE)**
Afficher les informations à côté du parcours, au clic sous forme de popup.

**2. Résultat obtenu**
Les détails sont présentés dans une boîte de dialogue native, latérale sur grand écran et centrée sur mobile. Elle se ferme par son bouton, la touche Échap ou un clic sur l'arrière-plan. La fermeture rend le focus au jalon activé.

**3. Fichiers concernés**
`components/public/ExperienceTimeline.tsx`, `components/public/ExperienceDetails.tsx`, `app/globals.css`, `REGLES_DESIGN.md`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
Aucun test navigateur n'a été effectué.

**5. Commit lié** : à créer après validation.

---

## Entrée 45 — Animation de survol globale des boutons
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : ajouter un léger mouvement de survol cohérent à tous les boutons du site, en public comme dans l'Admin, avec une couleur adaptée au thème.

**1. Prompt initial (CREATE)**
Ajouter une petite animation au survol de tous les boutons et prendre en compte le mode clair et le mode sombre.

**2. Résultat obtenu**
Les boutons s'élèvent légèrement avec une ombre discrète teintée par la couleur de lien du thème : bleue en clair et cyan en sombre. L'effet couvre aussi les onglets et les liens présentés comme des boutons. Il est supprimé pour les personnes qui réduisent les animations.

**3. Fichiers concernés**
`components/ui/Button.tsx`, `app/globals.css`, `REGLES_DESIGN.md`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
La règle commune couvre les boutons natifs et les commandes stylées comme des boutons. Les couleurs de l'ombre reposent sur le jeton de lien, remplacé par le cyan en mode sombre. Aucun test navigateur n'a été effectué.

**5. Commit lié** : à créer après validation.

---

## Entrée 44 — Progression de la frise au défilement et icônes Font Awesome
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : Réalisé
- **Objectif** : faire progresser le tracé curviligne avec le défilement et utiliser des icônes Font Awesome pour distinguer les expériences des formations.

**1. Prompt initial (CREATE)**
Demander que la ligne de la frise fonctionne comme une barre de progression liée au défilement, puis remplacer les icônes de la frise par celles de Font Awesome.

**2. Résultat obtenu**
La portion parcourue du tracé est dorée et lumineuse jusqu'au jalon actif ; la partie suivante reste en pointillés. La progression avance en descendant et recule en remontant. Le jalon et sa carte suivent le même état actif. Les formations utilisent l'icône Font Awesome Graduation Cap et les expériences l'icône Briefcase ; les SVG sont décoratifs et masqués aux technologies d'assistance. Le package officiel `@fortawesome/free-solid-svg-icons` a été ajouté après autorisation.

**3. Fichiers concernés**
`components/public/ExperienceTimeline.tsx`, `app/globals.css`, `REGLES_PROJET.md`, `REGLES_DESIGN.md`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
Dans Brave, la progression a été vérifiée en descendant puis en remontant : le trait doré avance jusqu'au jalon courant et recule avec le défilement, tandis que la portion à venir reste pointillée. La carte et le jalon actifs changent ensemble. Le package Font Awesome Solid a été installé ; aucune donnée Supabase n'a été modifiée.

**5. Commit lié** : `feat: améliorer la frise des expériences` (`df4dfcc`).

---

## Entrée 33 — Pied de page adapté aux thèmes
- **Date et jour** : J4 / 2 décembre 2026
- **Outil** : Codex
- **Statut** : Correctif prêt à valider
- **Objectif** : rendre le pied de page cohérent avec le thème clair tout en gardant un contraste adapté en thème sombre.

**1. Prompt initial (CREATE)**
Revoir le mode clair du portfolio, notamment le fond sombre du pied de page.

**2. Résultat obtenu**
Le pied de page utilise maintenant les couleurs sémantiques du thème : fond Brume et texte sombre en mode clair, fond Encre et texte clair en mode sombre. Les liens, les icônes sociales, le crédit Font Awesome et les états de focus suivent eux aussi les couleurs de lien du thème. Les règles de design décrivent désormais explicitement ce comportement.

**3. Fichiers concernés**
`components/public/SiteFooter.tsx`, `REGLES_DESIGN.md`.

**4. Vérification**
Vérifier le contraste et l’alignement des liens sociaux dans les deux thèmes et les deux langues, notamment au clavier et sur mobile. Lint, TypeScript et `git diff --check` à exécuter.

**5. Commit lié** : à créer après validation.

---

## Entrée 32 — Icônes sociales et consultation du CV
- **Date et jour** : J4 / 2 décembre 2026
- **Outil** : Codex
- **Statut** : Code prêt à vérifier
- **Objectif** : présenter les réseaux sociaux sous forme d’icônes horizontales et ouvrir le CV dans le navigateur sans téléchargement forcé.

**1. Prompt initial (CREATE)**
Remplacer les liens textuels des réseaux sociaux par des icônes alignées horizontalement et remplacer le téléchargement automatique du CV par un lien « Voir mon CV ».

**2. Résultat obtenu**
Le pied de page affiche WhatsApp et les réseaux configurés dans une rangée de vrais logos Font Awesome (Instagram, Facebook, WhatsApp, LinkedIn, YouTube, TikTok, X, GitHub, Behance, Dribbble, Snapchat, Pinterest, Telegram, Threads et Linktree). Les icônes ont un nom accessible et un focus clavier visible ; une icône de lien reste le repli pour un réseau non reconnu. L’attribution Font Awesome est affichée dans le pied de page. Le lien du CV porte le libellé bilingue « Voir mon CV » / « View my CV » et s’ouvre dans un nouvel onglet. La route PDF utilise une disposition en ligne pour ouvrir le lecteur du navigateur.

**3. Fichiers concernés**
`components/public/SiteFooter.tsx`, `app/api/cv/route.ts`, `messages/fr.json`, `messages/en.json`, `package.json`, `package-lock.json`, `REGLES_DESIGN.md`.

**4. Vérification**
Le package officiel Font Awesome Free Brands est installé et seuls les logos importés sont utilisés. Font Awesome Free exige de conserver son attribution ; un lien est affiché dans le pied de page. Le rendu local en français et thème sombre montre les logos WhatsApp, Instagram, LinkedIn et Linktree alignés horizontalement, ainsi que le bouton « Voir mon CV ». ESLint, TypeScript et `git diff --check` passent. Vérifier aussi le pied de page en anglais et le rendu du CV dans un nouvel onglet.

**5. Commit lié** : à créer après validation.

---

## Entrée 31 — Correction de l’enregistrement des ressources
- **Date et jour** : J4 / 2 décembre 2026
- **Outil** : Codex
- **Statut** : Correctif local prêt à vérifier
- **Objectif** : permettre l’enregistrement d’une ressource de type fichier depuis l’Admin.

**1. Prompt initial (CREATE)**
Corriger l’enregistrement d’une nouvelle ressource dans le module Cours et ressources.

**2. Résultat obtenu**
En mode fichier, le champ URL externe est absent du formulaire. La validation Zod le traitait pourtant comme obligatoire et renvoyait « expected string, received undefined » avant l’envoi au serveur. La validation considère maintenant ce champ absent comme vide ; il reste validé en HTTPS et obligatoire pour les ressources de type lien.

**3. Fichier concerné**
`lib/validations/resource.ts`.

**4. Vérification**
La cause a été observée sur `/admin/ressources` : l’erreur client apparaît avec le formulaire rempli et un fichier PDF choisi. Après déploiement du correctif, réessayer l’ajout du PDF puis une ressource de type lien. Aucun enregistrement de test n’a été ajouté à la base.

**5. Commit lié** : à créer après validation.

---

## Entrée 29 — Ressources pédagogiques et certifications
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : Migration appliquée ; modules implémentés, vérification visuelle à faire
- **Objectif** : préparer la gestion Admin des ressources de cours, du statut professionnel et des certifications.

**1. Prompt initial (CREATE)**
Ajouter en Admin l'ajout, l'organisation, la modification et la suppression des cours et ressources; afficher un badge professionnel au profil; gérer les certifications et choisir lesquelles apparaissent sur le portfolio. Le mode maintenance est déjà présent dans l'Admin.

**2. Résultat obtenu**
La bibliothèque Admin permet d'ajouter, classer, modifier et supprimer des fichiers ou liens. Les certifications gèrent les informations bilingues, la date, le lien de vérification facultatif, l'attestation privée et la visibilité publique. Le profil peut afficher un badge d'état professionnel traduit. Le module Maintenance existant est conservé.

**3. Migration appliquée**
Après validation du schéma par l'utilisateur, les migrations `20261201050000_resources_certifications_profile_status.sql` et `20261201050100_certifications_public_columns.sql` ont été appliquées à Supabase `amadourefdig`. La seconde limite explicitement la lecture publique aux seules colonnes des certifications, sans chemin des attestations. Les règles de fichiers sont documentées dans REGLES_PROJET.md.

**4. Fichiers concernés**
`app/admin/(dashboard)/ressources/`, `app/admin/(dashboard)/certifications/`, `components/public/CertificationsSection.tsx`, `lib/certification-queries.ts`, `lib/validations/resource.ts`, `lib/validations/certification.ts`, `lib/queries/profile.ts`, `components/public/Hero.tsx`, `types/profile.ts`, `messages/fr.json`, `messages/en.json`, `supabase/migrations/20261201050000_resources_certifications_profile_status.sql`, `supabase/migrations/20261201050100_certifications_public_columns.sql`.

**5. Vérification**
ESLint et TypeScript passent. Vérifier manuellement l'upload et le remplacement des fichiers, les liens externes, le tri par module/thématique/compétence, la suppression avec confirmation, les quatre badges, et les certifications masquées/publiées en FR et EN. L'accès réel des fichiers privés et le rendu mobile restent à vérifier dans l'Admin.

**6. Commit lié** : à créer après vérification.

---

## Entrée 28 — Ergonomie et mise en page du portfolio
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : Code prêt, validation visuelle utilisateur en attente
- **Objectif** : améliorer la lisibilité et la cohérence responsive de l’ensemble du portfolio avant l’étape des animations.

**1. Prompt initial (CREATE)**
Améliorer l’ergonomie, la lisibilité et les mises en page sur tout le site, avant de passer aux animations.

**2. Résultat obtenu**
Les sections gardent une mise en page empilée jusqu’aux grands écrans, les projets profitent d’une grille qui s’adapte au nombre de créations et leurs commandes restent alignées. Les espacements sont plus progressifs entre mobile, tablette et ordinateur. Les champs du formulaire de contact ont un contour mieux visible dans les deux thèmes, les actions sont plus faciles à toucher sur mobile, les paragraphes du parcours sont limités en largeur et le pied de page suit le contraste prévu dans les règles de design. Aucune nouvelle animation n’a été ajoutée.

**3. Fichiers concernés**
`components/public/AboutSection.tsx`, `components/public/ContactForm.tsx`, `components/public/ContactSection.tsx`, `components/public/ExperienceSection.tsx`, `components/public/GallerySection.tsx`, `components/public/Hero.tsx`, `components/public/ProjectCard.tsx`, `components/public/ProjectsSection.tsx`, `components/public/SiteFooter.tsx`, `components/public/SkillsSection.tsx`.

**4. Vérification**
ESLint, TypeScript et `git diff --check` passent. Vérifier le portfolio en FR et EN, en clair et sombre, aux largeurs mobile, tablette et ordinateur : navigation, sections, grille de projets, formulaire de contact et pied de page.

**5. Commit lié** : à créer après vérification.

---

## Entrée 24 — Étape 24 : identité visuelle de l’Admin
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : réutiliser le logo et le favicon déjà administrables dans le profil sur les pages Admin.

**1. Prompt initial (CREATE)**
Afficher le logo Pulart dans l’en-tête de l’Admin et appliquer le favicon enregistré dans le profil à l’espace Admin, sans nouvelle migration ni dépendance.

**2. Résultat obtenu**
Le shell Admin reçoit le logo enregistré et l’affiche avec un texte de marque de repli. Le layout racine `/admin` utilise le favicon du profil publié, y compris sur la page de connexion. La sauvegarde du profil revalide aussi le layout Admin.

**3. Vérification**
La page `/admin/profil` est accessible en ligne ; l’en-tête Admin affiche le logo enregistré et les modules restent navigables depuis la sidebar. Le thème clair et le thème sombre ont été visualisés. Le favicon sur `/admin` et `/admin/login` n’a pas été vérifié indépendamment dans l’onglet du navigateur.

**4. Commit lié** : à créer après vérification.

---

## Entrée 25 — Étape 25 : logo distinct en thème sombre
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : Code prêt, migration à valider puis vérification manuelle
- **Objectif** : téléverser un logo alternatif pour le thème sombre et l’afficher selon le thème dans le portfolio et l’Admin.

**1. Prompt initial (CREATE)**
Voir `prompts/25-logo-mode-sombre.md`.

**2. Résultat obtenu**
Le formulaire Profil accepte un logo sombre facultatif. Le site public et l’Admin choisissent le logo selon la classe de thème. En l’absence de logo sombre, le logo clair reste utilisé.

**3. Migration appliquée**
La migration `20261201040000_profile_dark_logo.sql` ajoute `logo_sombre_url` à `profil`, sans modifier les politiques RLS. Elle a été appliquée au projet Supabase `amadourefdig` après autorisation de l’utilisateur.

**4. Vérification**
La page Admin en ligne charge les deux URL de logo enregistrées. Le changement clair/sombre a été vérifié visuellement dans l’Admin, puis le thème sombre a été restauré. Le portfolio public charge en FR et EN ; son basculement clair/sombre fonctionne aussi. Le logo sombre paraît peu contrasté sur l’en-tête sombre : à revoir avec un visuel plus clair. Le repli sans logo sombre et le rendu mobile n’ont pas été vérifiés.

**5. Commit lié** : à créer après validation.

---

## Entrée 26 — Étape 26 : Admin installable comme application
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : Code prêt, vérification après déploiement
- **Objectif** : permettre d’ajouter l’espace Admin à l’écran d’accueil comme application autonome, avec le favicon personnalisé comme icône.

**1. Prompt initial (CREATE)**
Ajouter un manifeste limité à `/admin`, un affichage autonome et des icônes PNG 192×192 et 512×512 générées depuis le favicon configuré dans le profil. Réutiliser le champ favicon existant afin d’éviter une nouvelle migration.

**2. Résultat obtenu**
L’Admin expose son propre manifeste PWA et génère deux tailles d’icône à la demande à partir du favicon téléversé. Si aucun favicon personnalisé n’est présent, le manifeste utilise le favicon Pulart par défaut. Le champ de profil précise maintenant que le favicon sert aussi d’icône d’application.

**3. Fichiers concernés**
`app/admin/layout.tsx`, `app/admin/manifest.ts`, `app/admin/pwa-icon-192/icon.tsx`, `app/admin/pwa-icon-512/icon.tsx`, `lib/admin/create-pwa-icon.tsx`, `app/admin/(dashboard)/profil/profile-form.tsx`.

**4. Vérification**
ESLint et TypeScript passent. Après déploiement, ouvrir `/admin`, vérifier le manifeste et les icônes PNG, puis utiliser l’option du navigateur « Installer » ou « Ajouter à l’écran d’accueil ». Vérifier que l’application s’ouvre sur `/admin` en fenêtre autonome. Le mode hors ligne n’est pas inclus.

**5. Commit lié** : à créer après vérification.

---

## Entrée 27 — Étape 27 : affichage des compétences
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : Code prêt, vérification visuelle à faire
- **Objectif** : améliorer la lisibilité de la section Compétences et réduire sa longueur initiale.

**1. Prompt initial (CREATE)**
Optimiser l’UX et l’UI de l’affichage des compétences, notamment avec une commande « Voir plus ».

**2. Résultat obtenu**
La section affiche d’abord deux catégories afin de garder une grille équilibrée, puis révèle les autres avec un bouton accessible « Voir plus » / « Voir moins ». Le titre et le compteur peuvent passer sur deux lignes sans se chevaucher. La section garde une colonne jusqu’aux grands écrans, et le bouton s’étend sur toute la largeur sur mobile. Les cartes indiquent le nombre de compétences par catégorie et les niveaux affichent aussi leur valeur numérique. Les libellés sont bilingues.

**3. Fichiers concernés**
`components/public/SkillsSection.tsx`, `components/public/SkillGroups.tsx`, `messages/fr.json`, `messages/en.json`.

**4. Vérification**
ESLint, TypeScript et `git diff --check` passent. Contrôler visuellement les vues FR et EN avec 0, 3 et plus de 3 catégories; utiliser le bouton au clavier et vérifier `aria-expanded`. Vérifier les deux thèmes et l’affichage mobile.

**5. Commit lié** : à créer après validation.

---

## Entrée 30 — Étude de cas des projets
- **Date et jour** : J3 / 1er décembre 2026
- **Outil** : Codex
- **Statut** : Prêt à valider
- **Objectif** : rendre la page de détail des projets plus immersive et éditoriale, sans ajouter d’informations qui ne figurent pas dans le contenu du projet.

**1. Prompt initial (CREATE)**
Transformer la page de détail du projet en étude de cas visuelle avec une hiérarchie claire, un visuel principal valorisé, un aperçu du projet, ses technologies et un accès évident au lien existant.

**2. Résultat obtenu**
La page présente un lien de retour, un en-tête d’étude de cas avec le titre et le résumé du projet, un accès direct à la section « En bref », une grande image légendée, puis la description, les technologies et les liens existants. La mise en page est adaptée aux petits écrans et le panneau des technologies reste visible sur les grands écrans. Les nouveaux libellés sont disponibles en français et en anglais. Aucun contenu de projet ni donnée de base n’a été inventé ou modifié.

**3. Fichiers concernés**
`components/public/ProjectDetail.tsx`, `messages/fr.json`, `messages/en.json`.

**4. Vérification**
TypeScript, ESLint et `git diff --check` passent. La page Safe With Adja Awa a été vérifiée visuellement en français et en anglais, en thème sombre et clair. Le thème sombre initial a été restauré. La navigation peut faire passer « À propos » sur deux lignes dans une fenêtre de largeur intermédiaire ; le rendu mobile reste à vérifier.

**5. Commit lié** : à créer après validation.

---

## Entrée 34 — Mise en avant éditoriale des projets
- **Date et jour** : J4 / 2 décembre 2026
- **Outil** : Codex
- **Statut** : À valider
- **Objectif** : adapter au portfolio personnel certains principes de présentation des réalisations observés sur dsquaredmedia.net, sans remplacer l’identité Pulart ni masquer les projets existants.

**1. Prompt initial (CREATE)**
S’inspirer de dsquaredmedia.net pour améliorer le portfolio actuel sans perdre son contenu ni sa personnalité.

**2. Résultat obtenu**
La section reprend la présentation éditoriale compacte de « Recent work » sur `/flex`, adaptée aux tokens Pulart et à ses contenus. Après clarification, les cartes 16:9 défilent automatiquement sur la largeur disponible, sans conteneur étroit ni doublon de projet. Aucun bouton pause ni libellé d’autoplay n’est affiché ; le mouvement s’arrête au survol, au focus, hors écran et quand l’onglet est masqué. L’utilisateur a explicitement autorisé l’exception à la règle de design sur les boucles ; `REGLES_DESIGN.md` la documente. Avec `prefers-reduced-motion`, toutes les cartes sont présentées sans mouvement et une indication reste affichée. Le premier projet reste en tête et reçoit le label « À la une » / « Featured project » uniquement s’il existe d’autres projets. Avec un projet unique, la carte reste centrée, sans animation ni label de sélection, et le titre passe au singulier. Aucun projet ou contenu de projet n’a été supprimé ni inventé.

**3. Fichiers concernés**
`components/public/ProjectCard.tsx`, `components/public/ProjectCarousel.tsx`, `components/public/useProjectCarouselMotion.ts`, `components/public/ProjectsSection.tsx`, `messages/fr.json`, `messages/en.json`, `REGLES_DESIGN.md`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
ESLint, TypeScript, validation des deux fichiers JSON et `git diff --check` passent. Vérification navigateur sur le port 3000 sans redémarrage : à 1440 px, la piste occupe 1361 px sans cadre extérieur ni libellé d’autoplay ; le déplacement s’arrête au survol et au focus. Le changement dynamique de `prefers-reduced-motion` rend les cartes statiques et les replie en liste, avec une indication dédiée. FR et EN sont affichés sans bouton pause ni libellé d’autoplay. À 390 px, la piste fait 343 px et la page ne déborde pas horizontalement. Le cas d’un seul projet reste à confirmer visuellement avec une liste réelle d’un projet publié.

**5. Commit lié** : à créer après validation.

---

## Entrée 35 — Images en couleur et navigation flottante
- **Date et jour** : J4 / 2 décembre 2026
- **Outil** : Codex
- **Statut** : À valider
- **Objectif** : afficher les images du portfolio en couleur et donner à la navigation publique une apparence flottante.

**1. Prompt initial (CREATE)**
Afficher toutes les images du site en couleur et créer une navbar suspendue sur le portfolio.

**2. Résultat obtenu**
Les filtres noir et blanc sont retirés des portraits, des cartes de projets et des images de la Galerie. La règle de design est actualisée pour préserver les couleurs originales dans les deux thèmes. La barre publique est désormais une capsule vitrée à coins arrondis, détachée du haut et des côtés de l’écran, avec la ligne signature intégrée à son bord inférieur. L’interface Admin n’est pas concernée.

**3. Fichiers concernés**
`components/public/AboutSection.tsx`, `components/public/ProjectCard.tsx`, `components/public/SiteHeader.tsx`, `app/globals.css`, `REGLES_DESIGN.md`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
TypeScript et `git diff --check` passent. Recherche effectuée : aucun filtre noir et blanc ne subsiste dans les images du portfolio. La vérification visuelle et ESLint restent à effectuer.

**5. Commit lié** : à créer après validation.

---

## Entrée 36 — Glisser et défilement continu des projets
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : À valider
- **Objectif** : permettre de parcourir tous les projets par défilement automatique ou glisser, sans pause au survol.

**1. Prompt initial (CREATE)**
Faire défiler automatiquement tous les projets sans pause au survol et permettre le glisser souris/tactile, comme dans la Galerie.

**2. Résultat obtenu**
Le carrousel Projets continue son défilement au survol. Le glisser déplace les cartes, ignore le clic si le geste a déplacé le contenu et reprend l’automatisme avec inertie au relâchement. Les flèches gauche/droite permettent aussi de parcourir les cartes ; le focus clavier, le glisser actif, la sortie de l’écran, l’onglet masqué et `prefers-reduced-motion` suspendent l’automatisme. Les règles de design ont été ajustées après confirmation de l’utilisateur. Aucun projet n’est dupliqué.

**3. Fichiers concernés**
`components/public/ProjectCarousel.tsx`, `components/public/useProjectCarouselMotion.ts`, `components/public/useProjectCarouselDrag.ts`, `components/public/project-carousel-track.ts`, `components/public/ProjectsSection.tsx`, `messages/fr.json`, `messages/en.json`, `REGLES_DESIGN.md`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
ESLint ciblé, TypeScript, validation des traductions et `git diff --check` passent. Sur `/fr#projects` à 1440 px, les quatre projets sont présents ; le déplacement continue au survol (−17 px en 700 ms), le glisser déplace les cartes dans les deux sens (±100 px) et l’automatisme reprend après le relâchement. Un glisser depuis un lien projet ne déclenche pas la navigation ; les flèches du clavier déplacent la piste. Le mode « réduire les animations » reste statique. En anglais, l’instruction de glisser est traduite ; à 390 px, la piste fait 343 px et la page ne déborde pas horizontalement. Aucune dépendance ni commit ajouté.

**5. Commit lié** : à créer après validation.

---

## Entrée 37 — Suppression des images depuis l’Admin
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : Prêt à publier
- **Objectif** : permettre le retrait d’une image administrable sur le Hero ou ailleurs sur le portfolio.

**1. Prompt initial (CREATE)**
Ajouter une commande pour supprimer les images depuis les espaces Admin, notamment la photo du Hero.

**2. Résultat obtenu**
Une commande « Supprimer l’image » avec confirmation est disponible pour les photos du profil, du Hero et de la Galerie, les logos, le favicon, les images de projets et l’image de partage SEO. Le serveur vérifie que l’URL correspond toujours à l’image de l’enregistrement avant de l’effacer. Il supprime aussi le fichier du bucket public lorsqu’il lui appartient et qu’aucune autre zone ne le référence. Les projets restent accessibles après suppression de leur visuel ; leur fiche, leur carte et la Galerie s’adaptent sans image. Aucun changement de schéma n’est requis.

**3. Fichiers concernés**
`components/admin/RemoveImageButton.tsx`, `app/admin/(dashboard)/images/actions.ts`, `app/admin/(dashboard)/profil/profile-form.tsx`, `app/admin/(dashboard)/projets/ProjectForm.tsx`, `app/admin/(dashboard)/seo/SeoForm.tsx`, `components/public/ProjectCard.tsx`, `components/public/ProjectDetail.tsx`, `components/public/GalleryOrbit.tsx`, `app/[locale]/(public)/projets/[slug]/page.tsx`, `app/globals.css`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
TypeScript et `git diff --check` passent. ESLint n’a pas rendu de résultat après 45 secondes dans l’environnement. Vérifier manuellement chaque bouton, notamment la confirmation, le Hero, les cartes et les pages de détail projet.

**5. Commit lié** : à créer après vérification manuelle.

---

## Entrée 38 — Recalcul de la liste des projets publiés
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : À valider
- **Objectif** : inclure les projets ajoutés après le montage du carrousel, sans modifier son animation.

**1. Prompt initial (CREATE)**
Faire apparaître tout projet ajouté aux Projets sans en masquer d’autres et sans changer les animations.

**2. Résultat obtenu**
Le composant Projets reçoit une clé basée sur la séquence des slugs publiés. Si un projet est ajouté, retiré ou réordonné, le carrousel est remonté et relit la liste complète avant de mesurer les cartes. Aucun code ni paramètre d’animation n’est modifié.

**3. Fichiers concernés**
`components/public/ProjectsSection.tsx`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
ESLint ciblé, TypeScript et `git diff --check` passent. Dans le navigateur local, les quatre projets actuels (dont Toktok) sont rendus et l’animation continue de se déplacer après le changement (−25 px en 800 ms). La clé dépend de la liste complète des slugs ; aucun projet fictif n’a été ajouté pour le test. Pour vérifier l’ajout réel, publier un projet depuis l’Admin, puis actualiser `/fr#projects` et confirmer que sa carte entre dans la boucle sans retirer les précédentes.

**5. Commit lié** : à créer après validation.

---

## Entrée 39 — Accès à tous les projets
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : rendre chaque projet publié accessible depuis « Sélection de projets », notamment Toktok, sans modifier le carrousel.

**1. Prompt initial (CREATE)**
Le projet Toktok n’apparaît pas dans « Sélection de projets » ; corriger l’accès ou ajouter un lien vers tous les projets.

**2. Résultat obtenu**
Un lien bilingue « Voir tous les projets » mène à une page `/[locale]/projets` qui liste tous les projets publiés en grille et conserve les liens vers leurs pages détaillées. La sélection conserve son carrousel et son animation ; la page réutilise les projets publiés existants sans contenu inventé.

**3. Fichiers concernés**
`app/[locale]/(public)/projets/page.tsx`, `components/public/ProjectsSection.tsx`, `messages/fr.json`, `messages/en.json`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
ESLint ciblé, TypeScript, validation JSON et `git diff --check` passent. Dans le navigateur local, `/fr/projets` et `/en/projets` affichent les quatre projets publiés, dont Toktok ; le lien apparaît depuis `/fr#projects`. La grille a été vérifiée visuellement en ordinateur. Vérifier aussi les deux thèmes, le mobile et l’ouverture de la fiche Toktok.

**5. Commit lié** : à créer après validation.

---

## Entrée 40 — Frise chronologique du parcours
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : présenter les expériences et formations publiées dans une frise lisible sans modifier les données ni leur gestion.

**1. Prompt initial (CREATE)**
Transformer la section publique « Expériences et formations » en frise chronologique bilingue, responsive et accessible, en conservant les entrées et leur ordre.

**2. Résultat obtenu**
Sur grand écran, les entrées alternent au-dessus et au-dessous d’une ligne dorée ondulée, avec un nœud à icône et un repère numéroté. L’entrée avec la date de début la plus récente est mise en évidence. Sur mobile, la frise devient verticale. Les libellés de type, le statut en cours et les libellés d’accessibilité sont bilingues ; les dates et descriptions absentes restent masquées, sans modifier l’ordre reçu.

**3. Fichiers concernés**
`components/public/ExperienceSection.tsx`, `messages/fr.json`, `messages/en.json`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
ESLint ciblé, TypeScript, validation JSON et `git diff --check` passent. La frise a été vérifiée dans le navigateur en français et en anglais, en thèmes clair et sombre sur ordinateur. Sur mobile (390 px), les deux entrées restent dans le parcours vertical et la largeur du document reste égale à la largeur visible, sans débordement horizontal. Les entrées réelles et leur ordre n’ont pas été modifiés ; la frise n’ajoute pas d’animation et les apparitions existantes restent régies par `prefers-reduced-motion`.

**5. Commit lié** : à créer après validation.

---

## Entrée 41 — Détails interactifs de la frise
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : afficher les détails d’une expérience ou formation sélectionnée dans une carte distincte, sous la frise.

**1. Prompt initial (CREATE)**
Ajuster la frise pour que chaque étape n’affiche que son titre, son numéro et son icône ; ouvrir et fermer au clavier une carte de détail avec les seules informations disponibles dans Supabase.

**2. Résultat obtenu**
Les étapes sont des boutons avec `aria-expanded` et `aria-controls`. La sélection est visible, et son détail s’affiche sous la frise plutôt qu’en superposition. Un bouton de fermeture rend le focus à l’étape sélectionnée. Les champs absents (organisation, dates ou description) ne sont pas affichés.

**3. Fichiers concernés**
`components/public/ExperienceSection.tsx`, `components/public/ExperienceTimeline.tsx`, `components/public/ExperienceDetails.tsx`, `messages/fr.json`, `messages/en.json`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
ESLint ciblé, TypeScript, validation JSON et `git diff --check` passent. Dans le navigateur, sur mobile (390 px) en français, la carte apparaît sous la frise et aucune largeur horizontale supplémentaire n’est créée. Le clic ouvre une étape ; Entrée ouvre la suivante, puis Entrée sur « Fermer » ferme la carte et rend le focus à l’étape. `aria-expanded` reflète l’état. En anglais sur ordinateur, la carte reste sous la frise et affiche les champs réellement renseignés ; son contenu reste ouvert lors du changement de thème. Un avertissement d’hydratation apparaît sur `AboutSection` à propos de la classe globale `is-revealed`, hors des composants de la frise.

**5. Commit lié** : à créer après validation.

---

## Entrée 42 — Refonte verticale de la frise
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : rendre la frise nettement différente de sa composition précédente, en reprenant le parcours vertical de la référence tout en gardant les détails au clic.

**1. Prompt initial (CREATE)**
Après constat que la frise restait visuellement inchangée, revoir sa composition pour se rapprocher de la référence consultée, sans reprendre ses textes ou son identité.

**2. Résultat obtenu**
La ligne ondulée horizontale est remplacée par un parcours vertical doré. Chaque étape est présentée dans une grande carte avec son numéro et son titre, reliée à un nœud circulaire portant une icône distincte selon qu’il s’agit d’une expérience ou d’une formation. L’étape la plus récente et l’étape sélectionnée sont mises en évidence. La carte de détail reste distincte et sous la frise.

**3. Fichiers concernés**
`components/public/ExperienceTimeline.tsx`, `components/public/ExperienceDetails.tsx`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
ESLint ciblé, TypeScript et `git diff --check` passent. La frise a été contrôlée en français sur mobile et en anglais sur ordinateur : les étapes sont visibles, l’ouverture au clic fonctionne et la carte de détail reste sous le parcours. Sur mobile, la frise et la carte de détail ont chacune une largeur de 366 px dans un viewport de 375 px, sans débordement interne. Sur ordinateur, les deux éléments ont une largeur maximale de 1024 px. La capture confirme le nouveau rail vertical et les grandes cartes. Un débordement horizontal de 8 px existe sur la page mobile entière, provenant des placeholders de la Galerie et non de la frise ; il reste hors périmètre. L’avertissement d’hydratation de `AboutSection` reste également sans lien avec cette modification.

**5. Commit lié** : `style: refond la frise en parcours vertical`.

---

## Entrée 43 — Retour au parcours curviligne
- **Date et jour** : J5 / 3 décembre 2026
- **Outil** : Codex
- **Statut** : À vérifier
- **Objectif** : remettre en avant le tracé curviligne de la feuille de route, sans perdre les détails interactifs ni l’adaptation mobile.

**1. Prompt initial (CREATE)**
Remettre la feuille de route curviligne à la place du rail vertical.

**2. Résultat obtenu**
Sur ordinateur, un tracé doré en courbes relie une seule fois les nœuds, avec les cartes d’étape alternées au-dessus et au-dessous. Les cartes conservent leur numéro, leur titre et leur icône associée. La carte de détail reste distincte sous le parcours. Sur mobile, les étapes restent empilées verticalement sans débordement horizontal.

**3. Fichiers concernés**
`components/public/ExperienceTimeline.tsx`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
ESLint ciblé, TypeScript et `git diff --check` passent. Dans le navigateur en français sur ordinateur, les deux étapes publiées affichent des cartes de 384 px, reliées par un tracé curviligne continu ; l’ouverture et la fermeture du détail au clavier fonctionnent et le focus revient à l’étape. Sur mobile (viewport 375 px), la frise mesure 350 px et son `scrollWidth` reste à 350 px. Aucune dépendance ni donnée n’a été modifiée.

**5. Commit lié** : à créer après validation.

---

## Entrée 51 — Bibliothèque des ressources et sécurisation de l’espace privé
- **Date et jour** : J6 / 4 décembre 2026
- **Outil** : Codex
- **Statut** : Migration appliquée ; variables locales et de Production présentes ; activation réelle à vérifier après déploiement
- **Objectif** : faciliter la recherche dans les ressources pédagogiques, remplacer la route générique `/admin` et bloquer temporairement les connexions après quatre échecs.

**1. Prompt initial (CREATE)**
Sur la partie Admin, lister les ressources sous forme de tableau avec recherche et filtres. Remplacer `/admin` par un lien d’espace privé personnalisé. Bloquer les tentatives de connexion après quatre échecs pendant cinq minutes.

**2. Résultat obtenu**
La bibliothèque présente les ressources dans un tableau responsive, avec recherche accent-insensible et filtres par module, thématique et type. La route de l’espace privé est désormais `/espace-pulart`, y compris la connexion, la navigation, le manifeste PWA et les liens internes. La migration SQL a été exécutée dans le projet Supabase `amadourefdig` puis vérifiée : table, RLS, politique de service, fonctions et permissions sont présentes. Après quatre identifiants erronés depuis la même adresse IP, la fonction déclenche un blocage de cinq minutes ; le contrôle serveur ne dépend pas de l’état de la page. Les adresses IP sont pseudonymisées avec un HMAC avant stockage. En local, la clé et le drapeau sont configurés et un appel de contrôle à la fonction réussit. Les variables correspondantes figurent aussi dans Vercel Production ; l’effet sur le domaine public dépend du déploiement du nouveau code.

**3. Fichiers concernés**
`app/espace-pulart/`, `components/admin/AdminNavigation.tsx`, `components/admin/AdminShell.tsx`, `components/admin/RemoveImageButton.tsx`, `lib/supabase/require-admin.ts`, `lib/security/admin-login-lockout.ts`, `proxy.ts`, `.env.example`, `supabase/migrations/20261204000000_admin_login_lockout.sql`, `REGLES_PROJET.md`, `JOURNAL_PROMPTS.md`.

**4. Vérification**
La migration a renvoyé « Success. No rows returned ». Une requête de lecture confirme `table_exists`, `rls_enabled`, `policy_exists`, `functions_created`, `service_role_can_check` et `anon_cannot_check` à `true`. L’appel RPC local avec la clé du fichier `.env.local` réussit sans créer de tentative. TypeScript, ESLint et `git diff --check` passent. Après déploiement, vérifier `/espace-pulart/login`, recherche et filtres dans `/espace-pulart/ressources`, quatre tentatives incorrectes depuis la même adresse IP, le blocage de cinq minutes et la remise à zéro après connexion réussie. L’ancienne route `/admin` n’est plus définie.

**5. Migration et configuration**
La migration a été lancée dans le SQL Editor Supabase car le CLI local n’a pas de jeton de connexion. Son fichier versionné est dans `supabase/migrations/20261204000000_admin_login_lockout.sql` ; la réconciliation de l’historique des migrations via le CLI reste à faire avant un futur `db push`. `SUPABASE_SERVICE_ROLE_KEY` et `ADMIN_LOGIN_RATE_LIMIT_ENABLED=true` sont configurés localement ; les deux noms de variables sont présents pour Vercel Production (valeurs masquées). `.env.example` contient uniquement les noms des variables.

**6. Commit lié** : `feat: sécurise l’accès privé et facilite les ressources`.
