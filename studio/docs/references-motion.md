# Bibliothèque motion design — analyse des références (14 déc. 2026)

29 vidéos envoyées par Shai (dossier « Motion Design », liens 1 à 5). Résolution 720 px, 9:16 en majorité, 24 à 60 i/s, 2 à 68 s. Seules 4 ont du son (lien1 v01, v05, v07 ; lien2 v02, v04 : piste vide ou très courte) : le design sonore n'a pas pu être étudié, on garde nos règles (§13 du master skill).
Rien n'est recopié : on extrait des principes, transformés en composants réutilisables du moteur (`studio/composants.py`).

## Ce qui revient partout (ADN à garder)
1. **Une idée par plan**, 1,5 à 3,5 s par plan dans les vidéos longues (lien4 : 36 s / 11 coupes ≈ 3,2 s ; lien5 v02 : 40 s / 12 coupes ≈ 3,3 s ; lien1 v09 : 19 s / 9 coupes ≈ 2 s). Les vidéos courtes (≤ 12 s) sont souvent **un seul plan continu** qui bouge tout le temps.
2. **Le texte est l'image** : gros mots, peu de mots (1 à 4), qui entrent en mouvement (flou→net, glissé, mot par mot), souvent en plein écran.
3. **Fond simple + 1 accent** : noir profond ou blanc/gris clair, un seul éclat de couleur (chez nous : l'or).
4. **Profondeur sans 3D lourde** : grilles en perspective, cartes qui se superposent, flou de profondeur sur ce qui n'est pas net.
5. **Mouvement continu** : jamais d'image figée ; la caméra pousse, glisse ou tourne doucement entre deux actions.
6. **Révélation satisfaisante** : flash, halo lumineux, contour qui se dessine, chiffre qui claque.
7. **Fin courte** : logo / phrase finale en 1-2 s, pas de longue signature.

## Par lien
### Lien 1 (9 vidéos, 2-30 s)
- v01 (3,6 s, carré) : typographie cinétique autour d'une statue noire — mots (« Form. », « Lyon », « 2023 ») qui tournent en 3D autour du sujet, petits mots en orbite. → **ORBIT_TEXT** (mots qui gravitent autour d'une lettre hébraïque).
- v02 (11,8 s) : buste chromé noir et blanc, rotation lente, reflets qui glissent. → **LIGHT_SWEEP** (reflet qui passe sur une lettre d'or).
- v03 (5,2 s, 60 i/s) : colombe en particules blanches sur noir. → **PARTICLES** (lettre qui se forme ou se dissout en poussière d'or).
- v04 / v08 (4-5 s) : pubs immobilier/mobilier en hébreu, image fixe + texte hébreu gras + badge, produit qui change. → mise en page hébraïque claire, **SWAP** d'un élément central.
- v05 (2,3 s, horizontal) : sport, caméra qui recule vite avec flou de bougé. → **CAMERA_PULL** + flou de mouvement.
- v06 (12,9 s, 64 coupes) : noir et blanc granuleux, coupes très rapides calées sur un rythme, main qui s'approche. → **STROBE_CUTS** pour un hook (0-1,5 s), grain.
- v07 (30 s) : maillage de points/vagues blanches sur noir. → fond **WAVE_MESH** discret.
- v09 (19 s) : explicatif motion (serif italique + sans gras, icônes 3D, graphique néon). → alternance serif italique / sans gras, **CHART_DRAW** (courbe qui se dessine).
### Lien 2 (5 vidéos, 6-18 s)
- v01 : icônes qui défilent en arc au-dessus d'une main (prise de vue réelle + éléments flottants). → **ARC_CAROUSEL** (lettres en arc qui défilent).
- v02 : interface holographique (heure géante, cartes qui s'ouvrent en éventail). → **CARD_FAN**.
- v03 (8 s) : **liste de mots qui défile verticalement**, le mot du centre net et gras, les autres flous et gris, flèche à gauche. → **WORD_SCROLL** (hook : « Chabbat · Tefilin · Mezouza · … » qui s'arrête sur le thème).
- v04 (6 s) : schéma néon (réseaux reliés à « YOU »), interrupteur qui passe de rouge à vert. → **NODE_LINKS** (lignes pointillées animées) — couleurs remplacées par or/vert forêt.
- v05 (11,7 s) : bulles de messages qui s'empilent au-dessus d'un téléphone, puis carte finale sur fond texturé. → **STACK_BUBBLES** (questions des abonnés qui s'empilent).
### Lien 3 (6 vidéos, 6-60 s)
- v01 : dossier en verre violet qui s'ouvre et laisse sortir des cartes. → **FOLDER_REVEAL**.
- v02 : bouton « Post » qui se presse, onde circulaire, notification qui glisse. → **TAP_RIPPLE** (onde à la révélation).
- v03 : icône → carte → écrans empilés → éclat néon → retour à l'icône (boucle). → **EXPAND_COLLAPSE** et fin qui reboucle sur le début (encourage le revisionnage).
- v04 : carrousel de cartes (films) qui défile en 3D avec la carte centrale agrandie. → **CARD_CAROUSEL** (cartes de questions).
- v05 : tutoriel After Effects (billets 3D) — technique, pas un style.
- v06 : grille 3D en perspective qui ondule (sol + plafond). → fond **PERSPECTIVE_GRID** (noir, lignes très fines).
### Lien 4 (4 vidéos, 35-68 s) — les plus proches de nos formats longs
- v01 (36 s, 11 coupes) : récit rythmé : capture de post, téléphone, réveil, texte « They can't steal », écran blanc minimal, **mur de texte répété** (« Let them replicate ») avec un mot en couleur, appareil photo. → **TEXT_WALL** (mot répété, un seul en or).
- v02 (35 s) : éditorial premium : trophée, chiffre géant « 70 » flou en fond, page de livre avec surligneur, portrait rond, **cercle qui se dessine** (chargement), produits avec fines légendes, checklist « Comment POS ». → **BIG_NUMBER_BG**, **HIGHLIGHT_MARKER**, **RING_LOAD**, **CHECKLIST** ; finesse typographique.
- v03 (39 s) : univers pixel-art rouge/vert, barre de progression, personnage. → **PROGRESS_BAR** ; style non retenu (couleurs, cartoon).
- v04 (68 s) : blanc + grille fine + formes noires organiques + étiquettes encadrées pointillées (« THAT'S INSTANT », « CASH FLOW ») + silhouettes. → univers **FULL WHITE** : cadres fins, étiquettes en capitales espacées, silhouettes noires, grille papier.
### Lien 5 (4 vidéos, 6-40 s)
- v01 (19 s) : noir et blanc, sphères, téléphone, titre « AI is EVERYWHERE » gras + petit mot fin, images dans des cadres qui glissent. → contraste **gros mot gras + petit mot fin**.
- v02 (40 s) : récit historique **vintage papier** (dates 185…, 1893, 1923 tamponnées, affiches, sépia, vignettage). → **PARCHEMIN / archive** : dates qui s'impriment, tampons, papier vieilli — parfait pour l'histoire d'une lettre ou d'un Sefer Torah.
- v03 (6 s) : robot, **glitch** et changement de teinte. → glitch bref possible au hook (sans couleurs interdites).
- v04 (10,7 s) : grille noire, icône lumineuse, cerveau qui monte, « Follow me ». → **GLOW_ICON** + fin très courte.

## Composants retenus pour le moteur (studio/composants.py)
| Code | Effet | Utilisé dans |
|---|---|---|
| TEXT_REVEAL_01 | texte flou→net + montée légère | tous |
| WORD_SCROLL_01 | liste de mots qui défile, mot central net | hooks |
| COUNTDOWN_A | anneau or qui se vide + chiffre | Halakha |
| COUNTDOWN_E | anneau de segments qui s'éteignent | 3 secondes |
| COUNTDOWN_D | chiffre géant qui claque | Sofer |
| GOLD_OUTLINE_01 | contour or qui se dessine autour de la réponse | 3 secondes, Sofer |
| CAMERA_PUSH_01 | zoom lent de toute l'image vers un point | tous |
| SHAKE_01 | micro-vibration à l'impact | révélations |
| FLASH_OR | éclair doré à la révélation | révélations |
| QUESTION_TRANSITION_01 | glissé rapide avec flou de mouvement entre niveaux | 3 secondes, Sofer |
| PERSPECTIVE_GRID | grille en perspective très fine sur noir | 3 secondes |
| PAPER_GRID | grille papier fine sur blanc | Permis ou interdit |
| PARCHMENT | parchemin procédural (fibres, bords sombres) | Sofer |
| TEXT_WALL | mur de mots répétés, un seul en or | variantes |
| PROGRESS_DOTS | progression 1/3 · 2/3 · 3/3 | tous les jeux à niveaux |

À ajouter quand une référence l'exige : ORBIT_TEXT, PARTICLES, LIGHT_SWEEP, CARD_CAROUSEL, STACK_BUBBLES, HIGHLIGHT_MARKER, RING_LOAD.
