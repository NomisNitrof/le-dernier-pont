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
