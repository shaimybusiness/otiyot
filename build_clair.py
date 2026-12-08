import re
p='index.html';s=open(p).read()
css=open('clair.css').read()
s=re.sub(r'<style id="clair">.*?</style>\n?','',s,flags=re.S)
s=s.replace('</body></html>','<style id="clair">\n'+css+'</style>\n</body></html>')
if 'class="clair"' not in s:
  s=re.sub(r'<html([^>]*)>',lambda m:'<html'+m.group(1)+' class="clair">' if 'class=' not in m.group(1) else m.group(0).replace('class="','class="clair '),s,count=1)
s=s.replace('img/scene2.webp','img/scene-clair.webp').replace('img/scene8-m.webp','img/scene-clair-m.webp')
s=re.sub(r'(<meta name="theme-color" content=")[^"]*"',r'\1#F8F5ED"',s)
s=s.replace("const v=document.getElementById('sbgv');if(!v)return;","const v=document.getElementById('sbgv');if(!v||document.documentElement.classList.contains('clair'))return;")
open(p,'w').write(s)
print('ok',s.count('scene-clair'),'class="clair"' in s or 'clair ' in s[:400])
