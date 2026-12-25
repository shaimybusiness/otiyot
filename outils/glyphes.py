# Extrait les contours des lettres Stam (police Culmus) pour les vraies lettres 3D.
# Usage : pip install fonttools && python3 outils/glyphes.py
import json
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
f = TTFont('fonts/StamAshkenazCLM.ttf')
gs, cmap = f.getGlyphSet(), f.getBestCmap()
upm = f['head'].unitsPerEm
out = {}
for ch in 'אבגדהוזחטיךכלםמןנסעףפץצקרשת':
    pen = DecomposingRecordingPen(gs)
    gs[cmap[ord(ch)]].draw(pen)
    cmds = []
    for op, args in pen.value:
        if op == 'moveTo': cmds.append(['M', *args[0]])
        elif op == 'lineTo': cmds.append(['L', *args[0]])
        elif op == 'qCurveTo':
            pts = list(args)
            for i in range(len(pts) - 1):
                c = pts[i]
                e = pts[i + 1] if i == len(pts) - 2 else ((c[0] + pts[i + 1][0]) / 2, (c[1] + pts[i + 1][1]) / 2)
                cmds.append(['Q', *c, *e])
        elif op == 'curveTo': cmds.append(['C', *[v for p in args for v in p]])
    out[ch] = [gs[cmap[ord(ch)]].width / upm, [[c[0], *[round(v / upm, 4) for v in c[1:]]] for c in cmds]]
open('js/lettres-stam.js', 'w').write(
    '/* Contours des lettres Stam, tirés de fonts/StamAshkenazCLM.ttf (projet Culmus, voir fonts/LICENSE-culmus.txt). Fichier généré par outils/glyphes.py */\n'
    'export const GLYPHES=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(out), {k: (v[0], len(v[1])) for k, v in out.items()})
