# REGLES_PROJET.md — Pulart

> Version 2 v2 (28 nov. 2026).
> L'IA lit ce fichier ET REGLES_DESIGN.md AVANT chaque tâche. Elle les respecte
> à chaque génération. Si une demande entre en conflit avec ces règles, elle me
> le signale et me demande de trancher.

## 1. Projet
- Objectif : portfolio professionnel « Pulart » en ligne (URL publique Vercel),
  entièrement modifiable depuis un espace Admin privé (/espace-pulart), sans jamais
  toucher au code.
- Critère de réussite : tout contenu visible sur le site public peut être
  changé depuis l'Admin sans modifier une seule ligne de code.
- Public : visiteurs (lecture seule) et un seul administrateur (moi).
- Durée : 3 jours. Une tâche = un prompt = une vérification = un commit.

## 2. Stack technique retenue
| Domaine | Technologie |
|---|---|
| Framework | Next.js (App Router) + TypeScript (mode strict) |
| Style | Tailwind CSS, tokens définis par REGLES_DESIGN.md |
| Composants | shadcn/ui (Tabs, Dialog, Form, Table, Sonner...) |
| Icônes | Lucide (sauf icônes Font Awesome Free Solid de la frise Expériences et formations) |
| Polices | next/font/google : Sora (titres) et Inter (texte) |
| Thème clair/sombre | next-themes (recommandé par shadcn/ui), classe `dark` de Tailwind |
| Langues | français + anglais, routage par langue (ex. next-intl, à valider) |
| Base de données | Supabase (PostgreSQL) avec RLS activée |
| Authentification | Supabase Auth (un seul compte administrateur) |
| Stockage | Supabase Storage (images, CV) |
| Validation | Zod (client et serveur) |
| Versionnement | Git + GitHub |
| Hébergement | Vercel (déploiement automatique depuis la branche main) |
| Outil de vibe coding | [à compléter : Cursor / Claude Code / autre] |

Dépendances prévues : next, react, typescript, tailwindcss, shadcn/ui,
lucide-react, @supabase/supabase-js, @supabase/ssr, zod, react-hook-form,
@hookform/resolvers, sonner, next-themes.

Dépendances à valider avec moi AVANT installation : une bibliothèque de
glisser-déposer pour réordonner (ex. dnd-kit), une bibliothèque d'animation
(ex. Motion), une bibliothèque de traduction (ex. next-intl), toute autre
dépendance. L'IA m'explique pourquoi et propose
l'alternative la plus légère.

## 3. Structure des dossiers
```
/app
  /[locale]/(public)   pages publiques FR/EN : accueil, /projets/[slug], not-found
  /espace-pulart       espace Admin privé, interface en français uniquement
    /login             page de connexion
    /(dashboard)       tableau de bord et modules (profil, projets, ...)
/components
  /ui                  composants shadcn/ui (ne pas modifier sans me prévenir)
  /public              composants du site public
  /admin               composants de l'espace Admin
  /shared              composants communs (Fenêtre, ligne signature...)
/lib
  /supabase            clients Supabase (navigateur, serveur)
  /validations         schémas Zod
  /actions             actions serveur (une par module)
  /queries             lectures de données
/types                 types TypeScript (générés depuis le schéma si possible)
/messages              fr.json et en.json (textes fixes de l'interface)
/supabase/migrations   scripts SQL versionnés (tables, RLS, buckets)
/public                fichiers statiques (favicon, images de repli)
REGLES_DESIGN.md  REGLES_PROJET.md  JOURNAL_PROMPTS.md  README.md
.env.example           noms des variables uniquement (jamais de valeurs)
```

## 4. Conventions de code
- Langue : commentaires, messages de commit, textes de l'interface et de la
  documentation en français.
- Noms métier en français sans accents pour les tables et colonnes de la base
  (profil, competences, projets, experiences, liens_sociaux, messages,
  apparence, seo), en snake_case. Identifiants techniques du code (fonctions,
  composants, variables) en anglais, en camelCase.
- Composants : un composant par fichier, nom en PascalCase (ProjectCard.tsx).
- Autres fichiers : kebab-case (project-queries.ts).
- Routes : segments en français sans accents (/projets/[slug]).
- Composants serveur par défaut ; "use client" seulement si nécessaire.
- Aucune valeur de couleur, taille ou espacement en dur : uniquement les
  tokens Tailwind issus de REGLES_DESIGN.md.
- TypeScript strict : pas de `any`, pas d'erreur ignorée.
- Un fichier fait une chose ; si un fichier dépasse environ 200 lignes, l'IA
  me propose de le découper.

## 5. Règles de sécurité
- Aucun secret dans le code, dans Git, dans un prompt ou dans une réponse de
  l'IA. Tout passe par les variables d'environnement.
- Variables : NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY (clé
  publique) côté navigateur ; SUPABASE_SERVICE_ROLE_KEY côté serveur
  uniquement, sans préfixe NEXT_PUBLIC, et seulement si indispensable.
- .env.local est dans .gitignore AVANT le premier commit ; .env.example ne
  contient que les noms des variables.
- RLS activée sur TOUTES les tables et sur Storage (aucune table sans politique).
- Inscriptions publiques désactivées dans Supabase Auth : un seul compte,
  créé à la main.
- Accès /espace-pulart protégé à DEUX niveaux : proxy/middleware (selon la version de
  Next.js) ET vérification de l'utilisateur côté serveur dans chaque page et
  chaque action (getUser, jamais seulement la session lue côté client).
- Connexion à l'espace privé : après quatre échecs depuis une même adresse IP,
  bloquer toute nouvelle tentative pendant cinq minutes. Le contrôle doit être
  fait côté serveur et rester indépendant de l'état du navigateur.
- Chaque action serveur d'écriture vérifie l'authentification avant tout.
- Validation des saisies avec Zod côté client ET côté serveur ; le client
  n'est jamais considéré comme fiable.
- Aucun contenu HTML brut injecté depuis la base (pas de dangerouslySetInnerHTML
  sans nettoyage) ; protection contre l'injection de code dans tous les champs.
- Envoi de fichiers : type vérifié côté serveur (JPG, PNG, WebP pour les
  images, PDF pour le CV et les attestations, PDF/DOCX/PPTX/XLSX pour les
  ressources pédagogiques), poids maximal 2 Mo (images), 5 Mo (CV), 20 Mo
  (documents pédagogiques et attestations), nom généré par le serveur.
- Formulaire de contact : champ piège (honeypot), délai minimal avant envoi
  et limite d'envois côté serveur ; validation stricte.
- Messages d'erreur génériques côté utilisateur ; aucun détail technique,
  aucune trace de pile, aucune requête exposés.
- En-têtes de sécurité de base configurés dans next.config.
- Tests de sécurité uniquement sur mon propre projet.

## 6. Modèle de données
Tables : profil, competences, projets, realisations_galerie, experiences,
liens_sociaux, messages, apparence, seo, ressources, certifications.
- profil : nom, titre, accroche, photo « À propos », photo distincte du Hero,
  texte « à propos », e-mail, WhatsApp, URL du CV, statut professionnel
  (en_poste, en_stage, disponible ou freelance).
- competences : nom, categorie, niveau, icone, ordre.
- projets : slug, titre, description_courte, description_longue, images,
  technologies, lien_demo, lien_code, statut (publie ou masque), ordre.
- realisations_galerie : titres, catégories et descriptions bilingues,
  image, textes alternatifs, statut (publie ou masque) et ordre. Les créations
  sont indépendantes des projets et s'ouvrent en détail depuis la Galerie.
- experiences : intitule, organisation, date_debut, date_fin, description,
  type (experience ou formation).
- ressources : titre, description, type (fichier ou lien), module, thématique,
  compétence associée facultative, chemin du fichier privé ou URL HTTPS. La
  bibliothèque est réservée à l'Admin.
- certifications : nom, organisme, description facultative, date d'obtention,
  attestation privée facultative, lien de vérification facultatif, ordre et
  choix d'affichage public. Les certifications affichées sont bilingues;
  seules leurs métadonnées sont publiques, jamais les attestations.
- liens_sociaux : reseau, url, ordre.
- messages : nom, email, message, date, statut (lu ou non_lu).
- apparence : choix parmi les valeurs autorisées (voir section 8), mode
  sombre actif ou non.
- seo : titre, description, image_partage.
- Chaque table : identifiant, date de création et de modification.
- Bilingue : chaque champ de texte visible par le public existe en deux
  colonnes, suffixes _fr et _en (ex. titre_fr, titre_en, accroche_fr,
  accroche_en). Concerne profil, competences (nom, categorie), projets
  (titres et descriptions), experiences (intitule, description),
  realisations_galerie (titre, catégorie, description et texte alternatif),
  certifications (nom, organisme, description) et seo.
  Les URL, e-mail, WhatsApp, dates, ordre et statut ne sont pas traduits.
- Le français est obligatoire ; l'anglais est obligatoire pour publier un
  projet. Si une traduction manque, le site public affiche le français.
- Le schéma est proposé par l'IA, relu et corrigé par moi AVANT d'être
  appliqué, puis documenté dans JOURNAL_PROMPTS.md.

## 7. Règles de gestion du contenu
- Seul l'administrateur connecté peut créer, modifier ou supprimer du contenu.
- Le public lit uniquement ce qui est publié (politique RLS, pas seulement
  un filtre dans le code).
- Un projet masqué n'apparaît jamais sur le site public (ni liste, ni page
  de détail, ni plan du site).
- Une réalisation masquée n'apparaît pas dans la Galerie publique. Les
  réalisations indépendantes ne créent pas de fiche dans la section Projets.
- Toute suppression demande une confirmation (boîte de dialogue).
- Champs obligatoires validés côté formulaire et côté serveur.
- Chaque module Admin comporte : formulaire, validation, confirmation avant
  suppression, message de succès ou d'erreur.
- Après chaque modification dans l'Admin, le site public se met à jour
  immédiatement (revalidation du cache Next.js : revalidatePath ou
  revalidateTag appelé dans l'action serveur).
- Aucun contenu en dur dans les composants publics : tout vient de la base.
  Les contenus fictifs temporaires (Jour 1) sont dans /lib/mock-data.ts et
  supprimés à l'étape 9.
- Le contenu réel est saisi uniquement depuis l'Admin.
- L'Admin édite chaque contenu dans les deux langues (onglets FR | EN dans
  les formulaires).

## 7 bis. Stockage de fichiers
- Buckets Supabase : `images` (lecture publique, écriture admin), `cv`
  (lecture publique, écriture admin) et `documents-prives` (Admin uniquement,
  PDF/DOCX/PPTX/XLSX, 20 Mo maximum).
- Images optimisées à l'affichage avec next/image (WebP, tailles adaptées).
- Remplacement d'un fichier : l'ancien est supprimé après confirmation.

## 8. Apparence modifiable depuis l'Admin
- L'Admin ne permet jamais une couleur libre ni une police libre.
- Couleur d'accent : choix parmi les couleurs de la palette définie dans
  REGLES_DESIGN.md (liste fermée).
- Police : choix parmi les paires listées dans REGLES_DESIGN.md (actuellement
  une seule : Sora + Inter). Ajouter une paire exige de mettre d'abord à jour
  REGLES_DESIGN.md.
- Toute valeur choisie doit respecter les règles de contraste.
- Mode sombre : bouton de bascule proposé aux visiteurs ; l'Admin choisit
  seulement si ce bouton est proposé (champ de la table apparence). Les
  couleurs du mode sombre sont celles de REGLES_DESIGN.md.

## 9. Qualité et tests
- Mobile d'abord, puis tablette et ordinateur.
- Chaque étape est testée dans les deux langues et dans les deux thèmes
  (clair et sombre).
- Lighthouse : ≥ 90 en accessibilité et en bonnes pratiques (exigence du
  brief), objectif ≥ 90 en performance et en SEO.
- Accessibilité : contrastes, textes alternatifs, navigation au clavier,
  focus visible.
- Page 404 personnalisée aux couleurs du site.
- Vérification manuelle de chaque étape avant commit ; Playwright en bonus.

## 10. Méthode de travail (Git, prompts, journal)
- Tous les prompts suivent la technique CREATE : Character, Request,
  Examples, Adjustments, Type of output, Extras.
- Un prompt = une seule tâche. Interdit : « fais-moi tout le portfolio ».
- Chaque prompt commence par : « Lis REGLES_DESIGN.md et REGLES_PROJET.md. »
- À la fin de chaque tâche, l'IA m'explique ce qu'elle a changé et comment
  le tester ; je vérifie avant d'accepter.
- Un commit après chaque étape validée, message clair en français au format
  `type: description` (feat, fix, docs, chore, refactor, style, test).
- Si l'IA casse le projet : retour au dernier commit, puis nouveau prompt avec
  l'erreur exacte et le fichier concerné.
- JOURNAL_PROMPTS.md : pour chaque étape importante, noter le prompt initial,
  le résultat, le problème, le prompt amélioré, le résultat final et la
  vérification. Objectif : 10 meilleurs prompts et 5 échecs analysés.
- Je dois pouvoir expliquer n'importe quelle partie du projet à l'oral.
- Contenu réel : uniquement le mien ; aucune donnée personnelle d'autrui sans
  son accord.

## 11. Interdits
L'IA n'a PAS le droit de :
- Modifier un autre module ou un autre fichier que ceux liés à la tâche demandée.
- Ajouter ou mettre à jour une dépendance sans me prévenir et attendre mon accord.
- Écrire un secret (clé, mot de passe, jeton) dans le code, dans Git ou dans
  une réponse.
- Désactiver la RLS, utiliser la clé service_role côté navigateur ou rendre
  une table publique en écriture.
- Supprimer des données, des fichiers ou des tables sans confirmation explicite.
- Contourner la validation (client ou serveur) ou la vérification d'authentification.
- Afficher des erreurs techniques détaillées à l'utilisateur.
- Utiliser localStorage ou un cookie non nécessaire pour stocker des données sensibles.
- Écrire du contenu en dur dans un composant public à la place d'une donnée de la base.
- Ignorer REGLES_DESIGN.md (couleurs, polices, composants, animations).
- Écrire un texte visible en dur : tout passe par les fichiers de traduction
  ou par la base (FR et EN).
- Considérer une tâche comme terminée sans m'indiquer comment la tester.
- Réécrire un fichier entier quand une modification ciblée suffit.
