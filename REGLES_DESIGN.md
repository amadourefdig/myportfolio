# REGLES_DESIGN.md — Pulart

> Version brouillon v2 (28 nov. 2026).
> L'IA lit ce fichier AVANT de produire la moindre interface et le respecte à
> chaque génération. Si une demande entre en conflit avec ces règles, elle me le
> signale et me demande de trancher, au lieu de contourner la règle.

## 1. Identité et ambiance
- Nom du portfolio : Pulart
- Public visé : recruteurs et responsables de recrutement (agences, entreprises,
  startups) pour un stage ou un poste en community management, branding et
  design graphique ; clients potentiels pour des missions de branding
- 3 mots qui décrivent l'ambiance : moderne, énergique, épuré
- Inspirations (3 sites que j'aime et pourquoi) :
  1. 2310index.com (Babacarvalide) : la mise en page, la cohérence visuelle,
     l'harmonie rouge, bleu et jaune sur fond sombre et la typographie ;
     ce que j'en retiens : un grand titre typographique au hero, une ligne
     signature tricolore répétée, des micro-libellés en capitales, une
     numérotation des projets ; ce que je ne copie pas : les effets lourds
     (contours animés, son, éventail de cartes). Une exception de composition,
     limitée à la Galerie et réinterprétée pour Pulart, est décrite en section 4.
  2. Olha Lazarieva : le noir et blanc aux ambiances rétro, sobres et
     efficaces, et ses animations en boucle (splash screen et sur tout le
     site), dynamiques et « cozy » ; ce que j'en retiens : une base neutre
     avec des animations douces et des boucles décoratives lentes
  3. ByChudy : la mise en forme style macOS (fond plein écran, projets
     disposés comme des fichiers, Dock, fenêtres et onglets) ; ce que j'en
     retiens : un composant Fenêtre avec barre de titre et onglets pour
     structurer les sections
- Ce que je ne veux surtout pas : un site trop chargé ou trop vif
  (maximalisme), trop de texte, des couleurs hors palette, un curseur
  personnalisé lent, des animations qui ralentissent la lecture, un rendu
  générique de « modèle gratuit » sans personnalité

## 2. Couleurs (codes hexadécimaux)
- Couleur principale : #2042E8 (bleu)
- Couleur secondaire : #20C0E8 (cyan) et #E8A020 (orange doré), en soutien
- Couleur d'accent (boutons, liens) : #fe0000 pour les boutons principaux ;
  liens en #2042E8 sur fond clair
- Variantes du rouge d'accent : #D40000 (survol, et texte rouge de 18 px et
  plus), #B30000 (clic)
- Texte doré : #E8A020 dans les deux thèmes, y compris sur les fonds clairs.
  Utiliser cette couleur pour les textes et accents dorés.
- Neutres : Encre #0F1530, Ardoise douce #4B5272, Brume #F6F7FB, Blanc #FFFFFF
- Fond clair / Fond sombre : #FFFFFF et #F6F7FB / #0F1530
- Texte principal / Texte secondaire : #0F1530 / #4B5272
- Sur fond sombre (Encre) : texte blanc ; liens et accents en #20C0E8 ou
  #E8A020 (jamais #2042E8 pour du texte, contraste insuffisant)
- Répartition 80/20 : environ 80 % de neutres (Encre, Brume, blanc) et 20 %
  de couleurs, utilisées comme accents. Pas de grandes surfaces rouges, bleues
  ou orange côte à côte.
- Dégradés : légers, uniquement de #2042E8 vers #20C0E8 (teintes voisines).
  #E8A020 n'entre jamais dans un dégradé (mélangé au bleu ou au cyan, il donne
  un gris terne).
- Dégradés décoratifs : discrets, localisés au Hero ou à de petits accents ;
  jamais comme grande surface colorée ni derrière du texte sans contraste
  vérifié. Les deux teintes peuvent être mélangées au transparent pour réduire
  leur intensité ; ne pas ajouter de troisième couleur au dégradé.
- #E8A020 et #20C0E8 ont presque la même luminosité (contraste d'environ 1:1) :
  jamais l'un sur l'autre (texte, icône, pastille, fond ou bordure en contact
  direct). Toujours séparés par un neutre (Encre, Brume ou blanc).
- Couleurs d'état :
  - Succès : #177A35 (toujours avec icône)
  - Erreur : #B00020 (toujours avec icône et texte, jamais le rouge d'accent)
  - Avertissement : fond #E8A020 avec texte #0F1530
- Règle de contraste : le texte doit rester lisible sur chaque fond
  (minimum 4,5:1 ; 3:1 pour les grands textes et les éléments d'interface).
  Texte blanc interdit sur #E8A020 et #20C0E8. Texte blanc sur #fe0000
  autorisé uniquement en gras et en taille ≥ 18 px.

### Thème clair/sombre (bouton de bascule dans la navigation)
- Activation : bouton Sun/Moon dans la navigation ; par défaut, le site suit
  la préférence du système ; le choix du visiteur est mémorisé.
- Bouton de thème : commande ronde de 44 × 44 px minimum, dorée avec une icône
  sombre ; afficher le soleil en thème clair et la lune en thème sombre ; son
  nom accessible indique le thème vers lequel le bouton bascule.
- En mode sombre, fond de page : Encre #0F1530 ; surfaces (cartes, fenêtres, formulaires) :
  Surface sombre #171D3D ; bordures : blanc à 12 % d'opacité.
- En mode sombre, texte principal : #FFFFFF ; texte secondaire : Ardoise claire #B4BBD6
  (contraste d'environ 9:1 sur Encre).
- Liens, onglet actif, bordures de boutons secondaires et anneau de focus :
  #20C0E8 (jamais #2042E8, contraste d'environ 2,6:1 sur Encre).
- Bouton principal : inchangé (#fe0000, texte blanc en gras, 18 px et plus).
- Photos et portraits du portfolio : conserver leurs couleurs d’origine dans
  toutes les sections et dans les deux thèmes.
- Surface sombre (#171D3D) et Ardoise claire (#B4BBD6) sont les seules valeurs
  ajoutées pour le mode sombre ; elles ne servent jamais en mode clair.
- Les mêmes règles de contraste s'appliquent (4,5:1 pour le texte, 3:1 pour
  les grands textes et les éléments d'interface).

## 3. Typographie
- Police des titres : Sora (Google Fonts, via next/font, auto-hébergée)
- Police du texte : Inter (Google Fonts, via next/font, auto-hébergée)
- Repli (fallback) : system-ui, Arial, sans-serif
- Tailles (mobile / ordinateur) : titre 1 = 40 / 56 px ; titre 2 = 32 / 40 px ;
  titre 3 = 24 / 28 px ; texte = 16 / 18 px ; petit texte = 14 px
- Titre géant du hero : Sora 700 en capitales, taille fluide
  clamp(48px, 10vw, 160px), un seul par page
- Micro-libellés (coins du hero, étiquettes, numérotation « N°01 ») : Sora 600
  en capitales, 14 px, espacement des lettres 0.08em
- Graisses autorisées : Sora 600 et 700 ; Inter 400 et 500
- Hauteur de ligne : titres 1.15 ; texte 1.6
- Longueur maximale d'une ligne de texte : 65 caractères (max-w-prose)

## 4. Espacements et grille
- Unité d'espacement de base : 8 px (tous les espaces sont des multiples de 8)
- Largeur maximale du contenu : 1200 px, centré
- Marges latérales : 16 px (mobile), 24 px (tablette), 32 px (ordinateur)
- Espace entre sections : 64 px (mobile), 96 px (ordinateur)
- Grille : 4 colonnes (mobile), 8 colonnes (tablette), 12 colonnes (ordinateur) ;
  gouttière 16 px (mobile), 24 px (tablette et ordinateur)
- Cartes de projet : 1 par ligne (mobile), 2 (tablette), 3 (ordinateur)
- Points de rupture : mobile < 768 px ; tablette 768 à 1023 px ;
  ordinateur ≥ 1024 px (breakpoints Tailwind md et lg)
- Approche mobile d'abord
- Mode clair : page et Hero en Brume (#F6F7FB) ou blanc ; en-tête et pied de
  page adaptés à ces surfaces ; sections intermédiaires en alternance Brume et
  blanc.
- Mode sombre : page, Hero, en-tête et pied de page en Encre (#0F1530), cartes
  et surfaces en Surface sombre (#171D3D) ; les sections alternent entre ces
  deux niveaux pour conserver une hiérarchie sans contraste agressif.
- Utiliser les tokens sémantiques page, surface, foreground, muted et link pour
  appliquer la même hiérarchie aux deux thèmes.
- Glassmorphism : réservé à la navigation et à quelques panneaux ou cartes ;
  utiliser le composant utilitaire `.glass-surface` : surface neutre légèrement
  translucide, flou léger et bordure discrète. Le contenu reste lisible sans
  dépendre du flou ; la surface conserve un fond opaque de repli si le navigateur
  ne prend pas en charge `backdrop-filter`.

## 5. Composants
- Bouton principal : fond #fe0000, texte blanc en gras 18 px, hauteur 48 px,
  coins arrondis 12 px. Survol : fond #D40000. Clic : #B30000 et léger
  rétrécissement (scale 0.98). Désactivé : opacité 50 %, curseur interdit.
- Bouton secondaire : fond transparent, bordure 2 px #2042E8, texte #2042E8
  (sur fond Encre : bordure et texte #20C0E8). Survol : fond plein, texte
  contrasté.
- Bouton texte (lien) : texte #2042E8 (sur fond Encre : #20C0E8), souligné
  au survol.
- Tous les boutons : zone cliquable minimale 44 × 44 px.
- Focus (tous les éléments interactifs) : anneau 2 px #2042E8 (sur fond
  Encre : #20C0E8), décalé de 2 px.
- Cartes de projet : `.glass-surface`, coins arrondis 16 px, ombre douce
  (0 4px 16px rgba(15,21,48,0.08)). Structure : image 16:9, numéro « N°01 »,
  titre (H3), description limitée à 2 lignes, pastilles de technologies
  (fond #F6F7FB, texte #0F1530), liens « Démo » et « Code ». Survol : ombre
  plus marquée et montée de 4 px.
- Galerie en anneau 3D — exception ciblée à la grille des projets et aux boucles
  décoratives : une carte par projet réellement publié, sans doublon, autour de
  la photo centrale choisie dans l’Admin. L’anneau peut être complété jusqu’à
  dix emplacements par des panneaux vides, décoratifs, non interactifs et
  masqués aux technologies d’assistance ; ils ne représentent aucun projet et
  n’affichent aucune donnée fictive. Le portrait reste fixe, détouré si la
  source le permet, affiché en couleur et sans cadre, avec une taille dominante.
  Les cartes 5:7 occupent un anneau cylindrique incliné ; leur face avant porte
  l’image du projet et leur revers reste un panneau de verre vide. Le cadre et
  l’image se déplacent ensemble, sans zoom ni animation interne. Les panneaux
  placeholders gardent un contraste lisible en thème sombre sans perdre la
  variation de profondeur. Le rayon est augmenté pour aérer la composition,
  avec un ajustement adapté aux mobiles. Le glisser souris/tactile et les
  flèches du clavier font tourner l’anneau ; la rotation automatique lente
  s’arrête lorsque la galerie est hors écran, l’onglet masqué ou
  `prefers-reduced-motion` actif. La composition reste originale, conserve les
  contenus de Pulart et s’adapte au mobile ; ne pas reprendre les textes,
  images, marque ou détails graphiques distinctifs du site de référence.
- Fenêtre (style bureau) : `.glass-surface`, coins arrondis 12 px et ombre douce.
  Barre de titre fond #F6F7FB avec 3
  pastilles décoratives de 12 px espacées de 8 px (#fe0000, #E8A020, #20C0E8,
  aria-hidden)
  et titre centré en petites capitales 14 px. Onglets avec le composant
  Tabs de shadcn/ui, onglet actif souligné en #2042E8. Mobile : pleine
  largeur, empilées. Fenêtres non déplaçables.
- Ligne signature : trait pointillé de 3 px alternant #fe0000, #2042E8 et
  #E8A020, placé sous la navigation et comme séparateur de sections.
  Autorisé uniquement en petits traits, sur fond Encre ou Brume.
- Formulaires : champs de 48 px de haut, bordure 1 px #4B5272, coins arrondis
  12 px. Étiquette au-dessus du champ (14 px, graisse 500, #0F1530).
  Erreur : bordure et message en #B00020 sous le champ, avec icône ; jamais
  la couleur seule. Messages sans détail technique.
- Navigation : barre fixe en haut, surface translucide adaptée au thème,
  flou léger avec fond opaque de repli, logo Pulart, liens en pastilles
  arrondies, sélecteur FR | EN et bouton de bascule clair/sombre (icônes
  Lucide Sun et Moon, libellé accessible). Le lien de section actif et l’onglet
  Admin actif utilisent le token `link` avec un fond `link/10`, dans les deux
  thèmes, et exposent leur état à l’accessibilité. Aucun bouton d'action Contact dans
  la barre ; le lien de section Contact reste dans la navigation. Sur mobile :
  bouton menu qui ouvre un panneau plein écran, fermeture par la touche Échap.
- Pied de page : mode clair en Brume (#F6F7FB) avec texte Encre et liens bleus ;
  mode sombre en Encre (#0F1530) avec texte blanc et liens cyan. Inclure les
  liens sociaux, l'e-mail et l'année.

## 6. Images et icônes
- Style des images : vraies photos soignées pour la photo de profil et les
  projets ; illustrations vectorielles uniquement aux couleurs de la palette.
  Images de projets : noir et blanc par défaut pour l'ambiance rétro, couleur
  au survol ou sur la page de détail.
- Rapport largeur/hauteur des images de projet : 16:9 (1600 × 900 px) ;
  photo de profil : 4:5
- Icônes d'interface : Lucide (livrée avec shadcn/ui). Exception limitée au
  pied de page : les liens de réseaux sociaux utilisent les vrais logos de
  marque Font Awesome Free Brands, avec attribution visible.
- Exception sur la frise « Expériences et formations » : icônes Font Awesome
  Free Solid pour distinguer expériences et formations ; décoratives
  (`aria-hidden`).
- Textes alternatifs obligatoires sur toute image porteuse de sens
  (alt vide pour les images purement décoratives)

## 7. Animations et interactions
- Ambiance : dynamique et « cozy », jamais agressive
- Animations autorisées : apparition douce au défilement (fondu + montée de
  24 px), transitions de page douces, effets de survol, splash screen,
  boucles décoratives lentes
- Splash screen : 2 s maximum, affiché une seule fois par session, ignorable
  (clic ou touche), contenu de la page chargé en dessous, supprimé avec
  « réduire les animations »
- Boucles : durée de cycle ≥ 6 s, uniquement sur des éléments décoratifs
  (jamais sur du texte), 3 maximum visibles en même temps, en pause hors écran
- Exception autorisée pour la section Projets : les cartes publiées peuvent
  défiler horizontalement en boucle lente, sans duplication de contenu. Le
  défilement automatique continue au survol ; le glisser souris/tactile et les
  flèches du clavier permettent de parcourir les cartes. Suspendre l’automatisme
  pendant le glisser actif, au focus clavier, hors écran ou lorsque l’onglet est
  masqué ; reprendre après l’interaction. Avec `prefers-reduced-motion`, afficher
  toutes les cartes sans mouvement.
- Durées : 300 ms pour les interactions ; 600 ms maximum pour les entrées
- Les animations d'entrée utilisent seulement l'opacité et la transformation ;
  respecter `prefers-reduced-motion` en supprimant le mouvement.
- Le Hero utilise un fondu avec une montée douce, une seule fois au chargement.
  Les cartes et commandes gardent des effets de survol sobres.
- Tous les boutons et liens présentés comme des boutons se soulèvent légèrement
  au survol avec une ombre teintée selon le thème (bleu clair, cyan sombre).
  L'effet disparaît avec `prefers-reduced-motion`.
- Les détails des expériences et formations s'ouvrent dans une fenêtre modale
  adjacente sur grand écran et centrée sur mobile ; fermeture par le bouton,
  l'échap ou le clic sur l'arrière-plan, avec retour du focus au jalon.
- Les déplacements au survol des cartes et le rétrécissement des boutons sont
  désactivés avec `prefers-reduced-motion`.
- Exception autorisée : conserver la flèche native et lui ajouter un halo
  circulaire doux, diffus et légèrement retardé sur le portfolio public
  uniquement ; teinte liée au thème, halo renforcé au-dessus des éléments
  interactifs, désactivé sur tactile et avec `prefers-reduced-motion`. L'Admin
  conserve le curseur natif.
- Interdits : parallaxe lourde, son automatique, bibliothèque 3D ou WebGL,
  animation qui bouge le texte en cours de lecture
- Respect de la préférence « réduire les animations » : supprimer les
  mouvements et transitions non essentiels ; seul un fondu simple peut rester.
- Performance : animer uniquement transform et opacity ; aucune animation
  ne doit faire baisser le score Lighthouse sous 90

## 8. Accessibilité et performance
- Contraste minimal : 4,5:1 (texte), 3:1 (grands textes et éléments d'interface)
- Navigation complète au clavier, focus toujours visible, ordre de tabulation logique
- Poids maximal d'une image affichée : 300 Ko (WebP via next/image) ;
  envoi depuis l'Admin limité à 2 Mo (JPG, PNG, WebP)
- Cible Lighthouse : ≥ 90 en accessibilité et en bonnes pratiques (exigence
  du brief), et ≥ 90 en performance et en SEO (objectif visé)
- Un seul titre H1 par page, hiérarchie des titres respectée

## 9. Ton éditorial
- Langue(s) du site : français (langue par défaut) et anglais ; sélecteur
  FR | EN dans la navigation ; tout texte visible existe dans les deux langues
  (repli sur le français si une traduction manque)
- Ton des textes : professionnel et chaleureux, direct, phrases courtes
- Personne utilisée : « je » (portfolio personnel)
- Traductions : l'anglais est naturel et professionnel, pas littéral ; les
  textes anglais et français ont une longueur proche pour ne pas casser les
  mises en page

## 10. Interdits
L'IA n'a PAS le droit de :

### Couleurs
- Utiliser une couleur hors de la section 2 (y compris en dégradé,
  ombre ou bordure). Ombres autorisées uniquement en rgba(15,21,48,x).
- Utiliser #fe0000 pour une erreur, ou pour du texte de moins de 18 px.
- Placer de grandes surfaces de #fe0000, #2042E8 et #E8A020 côte à côte
  (petits traits alternés de la ligne signature autorisés).
- Mettre du texte blanc sur #E8A020 ou #20C0E8.
- Utiliser #2042E8 pour du texte sur fond Encre.
- Transmettre une information par la couleur seule (toujours icône ou texte).
- Créer des dégradés autres que de #2042E8 vers #20C0E8, ou en utiliser un
  avec #E8A020.
- Mettre #E8A020 et #20C0E8 en contact direct (texte, icône, pastille, fond
  ou bordure).
- En mode sombre, utiliser #2042E8 pour du texte, une bordure ou un focus.

### Typographie
- Utiliser une autre police que Sora (titres) et Inter (texte).
- Charger une police par un lien externe (uniquement next/font/google).
- Utiliser une graisse ou une taille hors de la section 3.
- Dépasser 65 caractères par ligne dans un paragraphe.

### Mise en page et composants
- Écrire une valeur de couleur, de taille ou d'espacement « en dur » :
  tout passe par les tokens Tailwind et les multiples de 8 px.
- Créer un composant sans respecter la section 5 (formes, états, focus).
- Réécrire un composant existant au lieu de le réutiliser.
- Créer des fenêtres déplaçables ou des pastilles décoratives cliquables.
- Supprimer ou masquer l'anneau de focus.
- Utiliser une zone cliquable de moins de 44 × 44 px.
- Passer en approche « desktop first » : tout est conçu mobile d'abord.

### Images et icônes
- Utiliser une autre bibliothèque d'icônes d'interface que Lucide. Exception :
  les logos de marque Font Awesome Free Brands sont autorisés uniquement pour
  les liens sociaux du pied de page, avec attribution visible.
- Insérer une image sans texte alternatif (ou alt vide si elle est décorative).
- Afficher une image de plus de 300 Ko ou sans next/image.
- Utiliser des images de banque libres de droits sans mon accord, ou
  des visuels d'autres personnes.

### Animations
- Ajouter une animation hors des limites de la section 7, un curseur
  personnalisé hors exception de la section 7, de la parallaxe, un son
  automatique ou une boucle sur du texte.
- Ignorer la préférence « réduire les animations ».
- Ajouter un flou ou une transparence qui rend le texte illisible ; en cas de
  repli sans flou, conserver une surface opaque de la palette.

### Contenu et accessibilité
- Inventer du contenu : photos, noms, chiffres ou projets qui ne sont pas à moi.
- Écrire un texte visible sans version française ET anglaise.
- Utiliser un texte dont le contraste est inférieur à 4,5:1.
- Sauter un niveau de titre ou mettre plusieurs H1 sur une page.

### Méthode (en lien avec REGLES_PROJET.md)
- Modifier un autre module que celui demandé dans le prompt.
- Ajouter une dépendance sans me le dire d'abord.
- Écrire un secret (clé, mot de passe) dans le code ou dans la réponse.
- Supprimer des données ou des fichiers sans confirmation.
- Considérer qu'une tâche est terminée sans m'expliquer comment la tester.
