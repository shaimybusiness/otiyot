# Otiyot

Un Sefer Torah pour nos soldats. Site statique (index.html + film otiyot-pub.mp4), publié sur Vercel.

## Version « lux »

Dernière couche de présentation : `lux.css` et `lux.js` (textes FR/EN/HE entre `/*TEXTES*/` et `/*FIN*/`), objets 3D dans `js/atelier3d.js`.
Après chaque modification : `python3 build_lux.py` (injecte la couche dans `index.html`).
`js/lettres-stam.js` est généré par `outils/glyphes.py` depuis `fonts/StamAshkenazCLM.ttf` (besoin de `fonttools`).
