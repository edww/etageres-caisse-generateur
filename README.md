# Soundbox

Soundboard personnelle pour iPhone, avec stockage local et fonctionnement hors ligne après le premier chargement.

## Version
**v0.2.3** — réparation de l'installation des sons de démonstration sur les bibliothèques existantes.

## Fonctions présentes
- 20 pads par page (grille 4 × 5).
- Pages multiples, navigation horizontale par swipe et indicateur discret.
- Import de fichiers audio locaux.
- Lecture simultanée ou exclusive.
- Édition du nom, de l'emoji, de la couleur et de l'affichage du nom.
- Stockage des sons et réglages dans IndexedDB.
- Export et import d'une sauvegarde JSON contenant les sons.
- PWA avec cache hors ligne, mise à jour automatique du Service Worker et vérification distante de version à chaque ouverture.
- Page de démonstration **SFX** : 20 effets Kenney intégrés et importés automatiquement dans IndexedDB, y compris lors d'une mise à jour si la page était absente ou incomplète.

## Sons de démonstration
Les 20 effets proviennent du pack **Kenney – Interface Sounds**, distribué sous licence **CC0 1.0**. Ils sont embarqués dans le code de la PWA pour être disponibles hors ligne. Les fichiers restent modifiables et supprimables depuis Soundbox.

Source officielle : https://kenney.nl/assets/interface-sounds  
Licence : https://creativecommons.org/publicdomain/zero/1.0/

## Limites
- Le sampler historique de Thierry Ardisson n'a pas été récupéré : aucune archive audio exploitable et dont les droits sont établis n'a été trouvée.
- Import vidéo et extraction audio non implémentés.
- Découpage audio et conversion AAC non implémentés.
- Bibliothèque Iconify non intégrée : les pads utilisent provisoirement des emojis.
- Le stockage local iOS peut être purgé ; conserver des sauvegardes externes.

## Publication
Activer GitHub Pages sur la branche principale, à la racine (`/`). Ouvrir l'URL HTTPS dans Safari puis utiliser « Ajouter à l’écran d’accueil ».

Le code de la PWA est hébergé par GitHub Pages. Les fichiers audio et réglages restent dans le stockage local du navigateur sur l'appareil.
