#!/usr/bin/env python3
"""Copie du site pour l'aperçu dans l'application Claude (artefact).
Usage : python3 outils/apercu_artefact.py <dossier de sortie>
Différences avec le site : aucune mesure d'audience, donc pas de demande de consentement."""
import re, shutil, sys
from pathlib import Path

racine, sortie = Path(__file__).resolve().parent.parent, Path(sys.argv[1]).resolve()
if sortie.exists():
    sys.exit(f"{sortie} existe déjà : choisir un nouveau dossier")
page = (racine / "index.html").read_text(encoding="utf-8")
page, n = re.subn(r"if\(!ID\)return;", "return; /* aperçu : pas de mesure d'audience */", page)
assert n == 1, n
meta = ('<meta name="claude:search" content="Aperçu du site Otiyot : un Sefer Torah écrit à la main dont on dédie une lettre. '
        'Grand Sefer Torah en 3D qui s\'ouvre au défilement, objets 3D, prénom composé en lettres hébraïques, choix de lettres. '
        'Vert forêt, blanc et un peu d\'or. En français, anglais et hébreu.">')
page = page.replace("</title>", "</title>\n" + meta, 1)
sortie.mkdir(parents=True)
(sortie / "index.html").write_text(page, encoding="utf-8")
codes = "".join(f.read_text(encoding="utf-8") for f in (racine / "js").glob("*.js") if "three" not in f.name)
for motif in ("img/*", "js/*.js", "fonts/*", "otiyot-pub*.mp4"):
    for f in racine.glob(motif):
        utile = f.name in page or f.name in codes or re.fullmatch(r"g\d+(-[smr])?\.webp", f.name)
        if f.is_file() and utile:
            cible = sortie / f.relative_to(racine)
            cible.parent.mkdir(exist_ok=True)
            shutil.copyfile(f, cible)
