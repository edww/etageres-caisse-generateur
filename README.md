# Soundbox

Soundboard personnelle pour iPhone, avec stockage local et fonctionnement hors ligne après le premier chargement.

## Version
**v0.1.0** — première base fonctionnelle.

## Fonctions présentes
- 20 pads par page (grille 4 × 5).
- Pages multiples, navigation horizontale par swipe et indicateur discret.
- Import de fichiers audio locaux.
- Lecture simultanée ou exclusive.
- Édition du nom, de l’emoji, de la couleur et de l’affichage du nom.
- Stockage des sons et réglages dans IndexedDB.
- Export et import d’une sauvegarde JSON contenant les sons.
- PWA avec cache hors ligne.

## Limites de cette version
- Import vidéo et extraction audio non implémentés.
- Découpage audio et conversion AAC non implémentés.
- Bibliothèque Iconify non intégrée : les pads utilisent provisoirement des emojis.
- Le stockage local iOS peut être purgé ; conserver des sauvegardes externes.

## Publication
Activer GitHub Pages sur la branche principale, à la racine (`/`). Ouvrir l’URL HTTPS dans Safari puis utiliser « Ajouter à l’écran d’accueil ».

Le code de la PWA est hébergé par GitHub Pages. Les fichiers audio et réglages restent dans le stockage local du navigateur sur l’appareil.
