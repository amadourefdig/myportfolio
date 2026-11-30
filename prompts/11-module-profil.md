# Étape 11 — Gérer le profil depuis l’Admin

## Character
Tu es un développeur Next.js et Supabase spécialisé en formulaires sécurisés, stockage de fichiers et accessibilité.

## Request
Lis `REGLES_PROJET.md` et `REGLES_DESIGN.md`. Crée le module `/admin/profil` pour gérer la fiche personnelle Pulart et afficher les informations publiées sur le site.

## Examples
Utilise la table `profil` déjà migrée. Le formulaire couvre les champs français et anglais, e-mail, WhatsApp, photo et CV. Le français est requis ; si la traduction anglaise manque, le site reprend le français.

## Adjustments
Consulte les guides locaux Next.js. Protège chaque action par `auth.getUser()`. Valide avec Zod côté client et serveur. La lecture publique doit utiliser uniquement la clé anonyme et les lignes publiées. Pour les fichiers, vérifie type, signature réelle et poids (2 Mo photo, 5 Mo PDF), génère le nom côté serveur et demande confirmation avant de remplacer un fichier. Revalide le cache du site après enregistrement. Ne change pas le schéma distant et ne touche pas aux autres modules.

## Type of output
Une page Admin accessible depuis le tableau de bord, les actions d’enregistrement sécurisées, l’affichage public des champs publiés, la validation, les états de retour et une entrée dans `JOURNAL_PROMPTS.md`.

## Extras
La dépendance Zod 4.6.7 a été autorisée. N’invente aucune donnée personnelle. Explique les étapes de vérification manuelle et propose un commit français ; attends la validation avant de committer.
