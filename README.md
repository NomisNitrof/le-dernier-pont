# Le Dernier Pont

Jeu de tir en couloir contre une horde de zombies (genre *gate runner* / *crowd shooter*).
Démo de 5 minutes, jouable au doigt ou au clavier.

## Lancer

Ouvrir `index.html` dans un navigateur. Aucune dépendance, aucun build :
tout le jeu (HTML, CSS, JavaScript, rendu Canvas 2D) tient dans ce fichier.

## Repères dans le code

- `TUNE`, `BOSSES` : réglages de difficulté (points de vie, rythme d'apparition, boss).
- `step(dt)` : toute la simulation (déplacement, tirs, armes, zombies, portes, caisses).
- `paintZombie`, `paintSoldier`, `paintCrate` : les personnages et caisses, dessinés une fois en sprites.
- `drawScene`, `drawGate`, `drawWeapons`, `draw` : le décor et le rendu de chaque image.
  C'est là que se travaillent les graphismes.
- `window.__game` : accès à l'état et à `step` pour tester sans jouer.

## Coordonnées

Le monde est en (x, d) : x de -1 à 1 sur la largeur du pont, d = distance devant
l'escouade (0 à 140). `sc(d)`, `px`, `py` projettent en pixels.

## Version de Noël : `noel.html`

*La Nuit des sapins* : même moteur, autre habillage et quelques règles en plus.

- Des lutins lancent des boules de neige sur des sapins illuminés pour les éteindre.
- Taux d'échec : une part des boules rate (`MISS0`, 25 % au départ, 5 % au mieux `MISS_MIN`).
  Les bonus de précision le réduisent.
- La troupe avance et recule (`S.y`, de 0 à `YMAX`) et saute (`jump()`, durée `JUMP`).
- Obstacles (`spawnObstacle`) : bûches à sauter, petit train à éviter en changeant de profondeur.

## Le jeu complet : `aventure.html`

« La Nuit des sapins, l'aventure » reprend le rendu et les règles de `noel.html` et y ajoute une progression de jeu de rôle.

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
