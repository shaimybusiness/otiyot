"""Injecte la version luxe (lux.css + lux.js) à la fin d'index.html et recopie les textes français dans la page (référencement).
À lancer après build_prestige.py : python3 build_lux.py"""
import re, subprocess, json, html
p = 'index.html'; s = open(p, encoding='utf-8').read()
css, js = open('lux.css', encoding='utf-8').read(), open('lux.js', encoding='utf-8').read()
s = re.sub(r'<style id="lux">.*?</style>\n?', '', s, flags=re.S)
s = re.sub(r'<script id="lux-js">.*?</script>\n?', '', s, flags=re.S)
obj = re.search(r'/\*TEXTES\*/(.*?)/\*FIN\*/', js, re.S).group(1)
T = json.loads(subprocess.check_output(['node', '-e', 'console.log(JSON.stringify(' + obj + '))']))
main = s.index('<main id="main">'); fin = s.index('<script>', main)
body = s[main:fin]
for k, v in T.items():
    body = re.sub(r'(<(\w+)[^>]*data-i="' + k + r'"[^>]*>)(?:(?!</\2>).)*(</\2>)', lambda m: m.group(1) + v[0] + m.group(3), body, flags=re.S)
s = s[:main] + body + s[fin:]
s = s.replace('</body></html>', '<style id="lux">\n' + css + '</style>\n<script id="lux-js">\n' + js + '</script>\n</body></html>')
open(p, 'w', encoding='utf-8').write(s); print('ok', len(T), 'textes')
