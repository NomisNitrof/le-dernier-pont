# Icône mobile de La Nuit des sapins

Deux illustrations originales créées avec l'outil intégré `image_gen` :

- `icon-master.png` : illustration principale opaque, carrée, sans coins arrondis.
- `maskable-master.png` : variante avec davantage d'espace autour du sapin pour les découpes Android.

`scripts/export-icons.py` réalise uniquement le redimensionnement et la conversion
des formats, avec Pillow. Il n'altère pas les éléments des illustrations.

## Fichiers livrés

| Fichier | Usage |
| --- | --- |
| `icon-1024.png` | Grande icône à réutiliser ou distribuer |
| `icon-512.png`, `icon-192.png` | Icônes PNG du manifeste web |
| `maskable-512.png` | Variante du manifeste avec `purpose: maskable` |
| `icon-180.png` | Icône d'écran d'accueil iPhone/iPad |
| `icon-64.png`, `icon-32.png`, `favicon.ico` | Petits formats et favicon |

Le manifeste est relié à `aventure.html` et ouvre cette page en mode `standalone`.
L'icône d'écran d'accueil et le favicon sont aussi reliés à la partie rapide de Noël.
Les deux habillages de l'aventure conservent une même identité d'application.

Pour un usage sur téléphone, publier les fichiers avec le jeu sur une origine HTTPS,
puis utiliser l'ajout à l'écran d'accueil du navigateur. Ce changement fournit les
icônes et métadonnées ; il ne publie pas d'application dans les boutiques et n'ajoute
pas de cache hors connexion.

Références d'intégration : [icônes du manifeste (MDN)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/icons)
et [icône d'écran d'accueil (Apple)](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html).

## Prompt principal

> Use case: logo-brand. Asset type: final mobile app launcher icon for a premium Christmas adventure game, square 1:1 composition. One bold iconic magical evergreen fir tree with three lush sculpted tiers of deep emerald branches capped with smooth fluffy white snow, a large luminous five-point golden star on top, three small rich red baubles, tiny warm gold fairy lights. Sophisticated polished stylized 3D game rendering, exquisite but simple readable silhouette, tactile materials, softly beveled volume, dramatic teal rim light and warm gold glow. The tree is the single hero subject, centered, entirely within the central 70 percent of the square so it survives iOS and Android circular and rounded masks, star at 17 percent image height and trunk at 82 percent. Bold recognizable at 48px. Full-bleed solid opaque deep midnight teal background with a subtle radial glow and a few sparse tiny snow specks, uncluttered, high contrast. No text, no letters, no numbers, no border, no frame, no baked-in rounded corners, no phone mockup, no grid, no drop shadow outside the image, no transparent areas. Exactly one square icon, not a sheet.

## Prompt de la variante Android

L'icône principale a servi de référence à cette édition.

> Create a second technical launcher-icon variant from the provided square Christmas tree icon for Android maskable use. Preserve the exact same tree design, gold star, white snow, red ornaments, lighting and dark teal background identity. The ONLY compositional change is that the complete tree INCLUDING star and trunk is uniformly smaller and centered: its total height must be 64 percent of the square, leaving 18 percent empty dark teal at TOP and 18 percent at BOTTOM, with ample dark teal at both sides. All important artwork must be completely inside a centered circle of diameter 76 percent of the image. Extend the same opaque dark teal background to every edge with a subtle radial glow. Do not crop the tree. Keep background simpler and dimmer than the tree. Square 1:1 image, no text, no frame, no rounded corners, no mockup, no transparency.
