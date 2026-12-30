# Le Dernier Pont

Jeu de tir en couloir contre une horde de zombies (genre *gate runner* / *crowd shooter*).
Démo de 5 minutes, jouable au doigt ou au clavier.

## Lancer

Ouvrir `index.html` dans un navigateur, en conservant les fichiers du dépôt ensemble.
Aucune dépendance à installer et aucun build pour jouer.

La direction artistique **Nightfall** conserve le pont nocturne et les cirés jaunes :
panorama original, personnages texturés, chaussée humide, reflets, pluie,
éclairage volumétrique et portes holographiques. Les réglages de mouvement réduit
du navigateur sont respectés. Les sons existants restent inchangés.

Les menus permettent de passer entre les deux éditions. Les personnages, portes et
projectiles disposent d'animations supplémentaires (`animations.js` et `animations.css`).
La pause fige également la météo et les effets décoratifs.

- `visual.css` : menus, tableau de bord et adaptations mobile/paysage.
- `visual.js` : pont, matériaux, éclairage, météo et scène d'accueil.
- `assets/` : panorama et atlas de quatre personnages, générés avec l'outil intégré
  de génération d'images. Prompts : [ART-DIRECTION.md](assets/ART-DIRECTION.md).

Les sprites vectoriels intégrés et un ciel procédural assurent le rendu de secours
pendant le chargement ou si une image manque.

## Vérification graphique

`npm install --no-save --package-lock=false playwright`, puis `node verify.cjs`.
Le script utilise Chrome installé sur Windows (chemin configurable au début du fichier),
capture les écrans dans `artifacts/` et vérifie le clavier, le pointeur, la pause,
les boss et armes, l'écran de fin, le redémarrage et le menu mobile.

## Repères dans le code

- `TUNE`, `BOSSES` : réglages de difficulté (points de vie, rythme d'apparition, boss).
- `step(dt)` : toute la simulation (déplacement, tirs, armes, zombies, portes, caisses).
- `paintZombie`, `paintSoldier`, `paintCrate` : les personnages et caisses, dessinés une fois en sprites.
- `drawScene` (dans `visual.js`), `drawGate`, `drawWeapons`, `draw` : le décor et le rendu de chaque image.
  C'est là que se travaillent les graphismes.
- `window.__game` : accès à l'état et à `step` pour tester sans jouer.

## Coordonnées

Le monde est en (x, d) : x de -1 à 1 sur la largeur du pont, d = distance devant
l'escouade (0 à 140). `sc(d)`, `px`, `py` projettent en pixels.

## Version de Noël : `noel.html`

*La Nuit des sapins* : même moteur, autre habillage et quelques règles en plus.

La refonte de Noël ajoute un village sous l'aurore boréale, des lutins et sapins
texturés, un chemin de poudreuse et des guirlandes. Les sapins se balancent et
s'éteignent, les cadeaux oscillent, les sauts soulèvent des cercles de neige et
le train émet de la vapeur. `winter.js` et `winter.css` contiennent cet habillage.
Les ressources originales et leurs prompts sont documentés dans
[assets/CHRISTMAS-ART.md](assets/CHRISTMAS-ART.md).

Validation spécifique : `node verify-winter.cjs` (Playwright et Chrome, comme ci-dessus).
Le test capture aussi `artifacts/noel-animation.webm`, un aperçu silencieux du jeu.

- Des lutins lancent des boules de neige sur des sapins illuminés pour les éteindre.
- Taux d'échec : une part des boules rate (`MISS0`, 25 % au départ, 5 % au mieux `MISS_MIN`).
  Les bonus de précision le réduisent.
- La troupe avance et recule (`S.y`, de 0 à `YMAX`) et saute (`jump()`, durée `JUMP`).
- Obstacles (`spawnObstacle`) : bûches à sauter, petit train à éviter en changeant de profondeur.

## Le jeu complet : `aventure.html`

« La Nuit des sapins, l'aventure » reprend le rendu et les règles de `noel.html` et y ajoute une progression de jeu de rôle.

L'aventure intègre maintenant la direction artistique de Noël : décor et personnages
texturés, météo et animations, carte illustrée des quatre régions, fiche du lutin-chef,
atelier, ressources et bilan de route. Les bois, le village, le lac et le col disposent
d'éléments de décor distincts. Le menu s'adapte à l'ordinateur et au mobile.

- `adventure.js` : carte interactive, talents, atelier et décor des régions.
- `adventure.css` : interface de l'aventure et adaptations des écrans.
- `winter.js`, `winter.css`, `animations.js`, `animations.css`, `visual.css` : rendu
  de Noël et styles communs aux éditions. Conserver ces fichiers et `assets/`
  à côté d'`aventure.html` pour jouer.
- `heros.js`, `assets/heros/` : le héros de la troupe (Noël). Il avance au centre, entouré par les lutins, pompon allumé,
  et gagne une cape puis un outil par nouveau monde ouvert. Dessin seulement, aucune règle.
- `assets/adventure-map.png` : illustration originale ; prompt dans
  [ADVENTURE-ART.md](assets/ADVENTURE-ART.md).

La seconde passe graphique ajoute les panoramas propres aux bois, au lac et au col
(`assets/route-panoramas.png`, prompts dans [PANORAMAS.md](assets/PANORAMAS.md)).
Le village conserve son panorama de Noël. Les portes laissent davantage voir les
ennemis, les sols de glace et de roche sont affinés, et les textes, icônes et zones
tactiles des menus sont plus lisibles. Le HUD affiche la route et ses dangers.
Les paramètres de glisse, tempête et escarpements sont conservés.

Validation de l'aventure : `node verify-adventure.cjs` après installation de Playwright
comme ci-dessus. Le test couvre les quatre routes, la sélection au clavier, les
talents, les coûts des achats, les sauvegardes, les sauts, les boss et verrous,
la pause des animations, la sacoche et les récompenses de fin de partie.

- **Carte** : quatre routes ouvertes dès le départ (Bois, Village, Lac, Col), chacune avec sa ressource (bûches, rubans, cristaux, étoiles).
- **Verrous** à 40 % et 75 % de chaque route : ils demandent une clé fabriquée avec les ressources de deux autres routes (`KEYS`).
- **Progression** : expérience → niveaux → points de talent placés par le joueur (`TALENTS`) ; maîtrises qui montent seules à l'usage (`MAST`) ; équipement, armes de départ et clés achetés à l'atelier (`GEAR`, `ARMS`).
- **Partie** : la difficulté dépend de la distance (`hpAt`, `TUNE`), pas du temps. On tombe avant la fin, mais tout ce qui est gagné est gardé (`settle`).
- **Objets** : ressources posées sur la route (`S.r`), objets en marge à toucher avant la fin de leur anneau (`spawnMargin`, de plus en plus brefs), gadgets gardés en sacoche (`useGadget`).
- **Sauvegarde** : `localStorage`, clé `nuit-sapins-aventure-v1` (`freshSave` en donne la forme).

Réglages utiles : `TUNE` (points de vie, apparitions, morsure), `ROUTE_LEN`, `QREF`, `LOCKS`, `costOf`, `levelNeed`.

### Terrains

Une route peut porter un champ `terrain` dans `ROUTES` ; tout le code d'un terrain est sous cette condition.

- `tempete` (Rue du village) : rafales qui cachent le lointain et poussent la troupe. Réglages : `STORM`.
- `glace` (Lac gelé) : la troupe glisse, trous d'eau à contourner ou sauter. Réglages : `GLACE`.
- `montagne` (Col des étoiles) : escarpements sur toute la largeur, à sauter. Réglages : `ESC`.

## Étapes

Chaque route de l'aventure est découpée en 6 étapes d'environ 80 secondes. On repart de l'étape atteinte, avec une troupe neuve.

- Une étape se gagne en passant l'arche d'arrivée. Les étapes 3 et 6 se gagnent en éteignant leur boss.
- L'étape 1 est faite pour être réussie du premier coup. La résistance des sapins double ensuite à chaque étape (`TUNE.stg`).
- Les étapes 3-4 demandent la clé de la route au niveau 1, les étapes 5-6 au niveau 2 (`STAGE_LOCK`). Les clés se fabriquent avec les ressources des autres routes.
- Une étape franchie reste rejouable pour ramasser du butin.
- Réglages : `STAGES`, `STAGE_LEN`, `STAGE_LOCK`, `STAGE_BOSS` et `TUNE` dans `aventure.html`.

## Habillages

Un seul jeu, deux apparences : Noël (lutins et sapins) et zombies (survivants et infectés). Les règles, les étapes et la sauvegarde sont communes.

- `skins.js` choisit l'habillage (bouton de la carte, ou `?h=zombies` / `?h=noel` dans l'adresse) et dit quelles images charger.
- `zombies.js` porte le décor du pont et tous les textes de la version zombies (`applyZombieSkin`). Les textes de Noël sont dans `TXT` et les tables de `aventure.html`.
- Reste aux couleurs de Noël dans la version zombies : icônes de ressources, caisses, bûches, escarpements enneigés, carte.

### Objets de Noël

`objets-noel.js` remplace, dans l'habillage Noël d'`aventure.html`, les dessins des cadeaux, de la bûche, de l'escarpement, du petit train et des quatre premières icônes par les images de `assets/noel/`. Les règles et les tailles de collision ne changent pas. Si une image manque, le dessin d'origine reste.

## Foule

`TUNE.crowd` (2) multiplie le nombre de petits ennemis et divise d'autant leur résistance, leur expérience et leur morsure. Un tir qui élimine un ennemi garde son reste de force et touche le suivant. Le compteur d'éliminations est dans l'entête.

## Monstres

Quatre monstres s'ajoutent au marcheur, au coureur et au costaud. Chacun arrive à une étape donnée et oblige à jouer autrement (`MON` dans `aventure.html`).

| Monstre | Étape | Ce qu'il fait |
|---|---|---|
| Essaim (`mini`) | 2 | paquet de sept petits rapides |
| Explosif | 3 | explose en mourant : emporte ses voisins, et la troupe s'il est à moins de 9 unités |
| Lanceur | 4 | s'arrête à distance et tire là où se trouve la troupe ; le tir s'esquive |
| Blindé | 5 | les tirs ordinaires ne lui font que 20 % ; les armes spéciales, tout |

Les types réutilisent un sprite de base (`ZLOOK`) et possèdent un pictogramme distinctif,
avec une charge visible pour le lanceur, un halo pour l'explosif et un bouclier facetté
pour le blindé (`drawZombie`, `drawThreatMark`). Les noms par habillage sont dans `TXT.mon`.

## Icône et affichage mobile

L'icône originale de l'application est dans `assets/icons/` : formats 32, 64, 180,
192, 512 et 1024 pixels, favicon et variante Android maskable. Le manifeste
`manifest.webmanifest` et les liens `apple-touch-icon` sont reliés au jeu. Fichiers,
prompts et détails de mise en ligne : [ICON.md](assets/icons/ICON.md).

Les six étapes affichent leur état et les boss explicitement. Les deux habillages
partagent les mêmes commandes et sauvegardes. Vérification spécifique :
`node verify-mobile.cjs` (tailles d'icônes, manifeste, étapes et monstres, 320/390 px,
Noël et zombies, réduction du mouvement). `python scripts/export-icons.py` permet
de réexporter les formats à partir des deux illustrations originales avec Pillow.

## Mesure anonyme

Le site public envoie trois événements à une base Supabase (projet `le-dernier-pont`, région Canada) : visite, départ d'étape, fin d'étape (route, étape, résultat, distance, durée, niveau, nombre de parties). L'identifiant du joueur est tiré au hasard par le navigateur ; aucun nom ni courriel.

- `mesure.js` : l'envoi. Rien n'est envoyé hors du site public, ni si le joueur a choisi « Ne pas compter mes parties » (onglet du chef).
- `supabase/migrations/` : la table `evenement` et la fonction `noter()`. La page n'a aucun accès direct à la table.


## Nouveaux mondes

Ouverts ensemble quand les quatre premières routes sont terminées (`w2Open`). Quatre mondes (`WORLDS` : forêt, neige, glace, cime), chacun prolongeant une route du premier monde (décor et terrain repris par `like`) avec sa carte, trois routes de six étapes, un ingrédient, une clé et une arme. Des onglets au-dessus de la carte passent d'un monde à l'autre.

- `mondes/<id>.js` : direction artistique d'un monde, par habillage (`WORLD_ART`) : carte SVG, noms et textes des routes, ingrédient, clé, arme, et pour plus tard `sombre` (comment l'ambiance descend) et `idees` (un obstacle et un monstre par route, pas encore construits).
- La noirceur (`darkOf`, de 0 à 1) monte d'un cran à chaque étape : un tiers sur le premier monde, le reste le long des trois routes de chaque nouveau monde.

### Une règle par monde

`RULE`, `stepRule`, `drawRule` dans `aventure.html`. Forêt : embuscades sorties des bords. Neige : le froid ralentit le tir, on se réchauffe en passant sur les feux. Glace : la glace cède sous une troupe immobile. Cime : des rochers tombent là où se tient la troupe. Chaque règle se durcit d'une route et d'une étape à l'autre.

### Pression : la difficulté qui suit le joueur

`PRESS`, `pressInit`, `pressTick` dans `aventure.html`, nouveaux mondes seulement. Si la troupe est bien plus forte que l'étape (`PRESS.fort`), la pression va de 1 à 3 : elle monte tant que personne ne tombe, redescend à chaque perte. Elle ne change pas les points de vie : rochers en salve dont l'ombre suit la troupe avant de se figer, obstacles plus serrés ou doublés, ennemis plus vifs, coups plus lourds. Une charge de cloche n'arrête que `PRESS.bell` lutins sur un rocher ou un obstacle, et la maîtrise Esquive plafonne à 60 % (`dodgeChance`). La force est mesurée au départ de l'étape seulement, mode sans fin compris : une troupe ordinaire reste à 0, même si elle grossit en route.

Les règles de chaque monde se durcissent aussi (12 % par cran) : la glace cède plus vite, le froid monte plus vite, les embuscades sortent plus près. `node scripts/essai-difficulte.cjs` rejoue des parties au pilote automatique, troupe forte ou ordinaire, pour comparer deux réglages (Playwright requis).

### Guides et histoire

`histoire/<id>.js` (`WORLD_STORY`, un fichier pour le monde de départ et un par nouveau monde) : pour chaque habillage, un personnage guide, un portrait par route et ses répliques. `guide.js` les affiche : portrait et bulle en tête de la fiche d'étape sur la carte, une réplique à l'écran de fin. Rien n'est mémorisé, la réplique se déduit de l'avancement.

### Monstres et obstacles de chaque route

`bestiaire.js` : la table `BEST` donne à chaque route des nouveaux mondes un monstre et un obstacle, avec la même mécanique dans les deux habillages, et le code de leurs comportements. `betes/<id>.js` (`WORLD_FX`) fournit, par habillage, leur nom, la consigne affichée à la première rencontre et leur dessin (Canvas). Sans ce fichier, un dessin de secours s'affiche.

Aux étapes 3 et 6 de ces routes, le boss est la version géante du monstre de la route (`bestBossInit`, `bestBoss`) : mêmes points de vie et même vitesse que l'ancien boss, avec le comportement du monstre.

### Sans fin

Quand une route est terminée, sa sixième étape devient « sans fin » (`S.endless`) : plus d'arche, la difficulté continue de monter et un boss revient à chaque tour, jusqu'à la perte de la troupe. Le record de distance par route est gardé dans `SAVE.far`.

## Troisième acte (essai)

`aventure.html?acte3` ouvre le monde écroulé, six tronçons, avec un joueur aux statistiques maximales (`&moyen` : joueur moyen ; `&h=zombies` : autre habillage). Sans ce paramètre, le jeu ne change pas. L'essai n'écrit jamais dans la sauvegarde : sa progression a sa propre clé (`A3.cle`).

- `acte3.js` : réglages (`A3`), fiche de départ et choix de l'allié, progression, vide, verglas, décor. `acte3.css` : fiche, bulles, scènes.
- `acte3-recit.js`, `acte3-scenes.js` : textes, portraits, arrivée de chaque allié au feu.
- `acte3-armes.js` : l'allié choisi, sa leçon et son arme (niveaux 1 à 5, `A3W`).
- `acte3-dangers.js` : glace mince, torrents, wagons, train muet, fantômes (`A3D`).
- `acte3-boss.js` : le Guetteur, le Dormeur et la bascule vers le quatrième acte (`A3BOSS`).
- `python scripts/essai-acte3.py <dossier>` : page autonome pour l'essai.
