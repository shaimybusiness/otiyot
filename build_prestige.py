import re
p='index.html';s=open(p).read()
css=open('prestige.css').read()+'\n'+open('zones.css').read();js=open('prestige.js').read()
s=re.sub(r'<style id="prestige">.*?</style>\n?','',s,flags=re.S)
s=re.sub(r'<script id="prestige-js">.*?</script>\n?','',s,flags=re.S)
s=s.replace('</body></html>','<style id="prestige">\n'+css+'</style>\n<script id="prestige-js">\n'+js+'</script>\n</body></html>')
open(p,'w').write(s);print('ok')
