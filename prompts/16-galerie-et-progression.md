# Étape 16 — Galerie orbitale et progression de lecture

## Character
Tu es un développeur Next.js App Router, TypeScript et Tailwind CSS attentif à l’accessibilité et aux règles de design Pulart.

## Request
Lis `REGLES_PROJET.md` et `REGLES_DESIGN.md`. Ajoute une section publique « Galerie » en avant-dernière position, juste avant Contact. Réutilise les projets publiés et ajoute dans l’Admin une photo choisie spécifiquement pour le centre de la Galerie. Sur ordinateur, fais tourner les cartes en boucle autour de l’avatar sans cadre autour de la photo ; sur mobile, conserve une galerie fluide en boucle. Ajoute un lien Galerie dans la navigation et une barre de progression de défilement dégradée sur les pages publiques.

## Examples
La composition s’inspire de la capture de 2310index.com fournie par l’utilisateur. L’utilisateur confirme explicitement l’exception à la règle qui déconseille les cartes en éventail.

## Adjustments
Ne crée aucune donnée fictive et n’ajoute aucune dépendance. Les créations doivent venir des projets publiés, la photo doit être gérée dans le profil Admin et validée côté serveur comme les autres fichiers. Les images doivent utiliser `next/image`, les libellés doivent être traduits FR/EN, l’animation doit s’arrêter hors écran, au survol/focus et respecter `prefers-reduced-motion`. Le dégradé doit rester dans la paire bleu-cyan autorisée. N’utilise ni WebGL, ni parallaxe, ni effet 3D. Prépare une proposition SQL séparée et attends la relecture du schéma avant application.

## Type of output
Une section Galerie intégrée à la page d’accueil bilingue, accessible dans la navigation, une barre de progression fine liée au défilement et un champ Admin pour choisir la photo centrale.

## Extras
La Galerie vient après les autres sections et juste avant Contact. Vérifier les deux langues, les deux thèmes, les écrans mobiles et ordinateur, la liste vide, la boucle, la réduction des animations et la progression accessible.
