import re
p='index.html';s=open(p).read()
css=open('prestige.css').read()+'\n'+open('zones.css').read();js=open('prestige.js').read()
s=re.sub(r'<style id="prestige">.*?</style>\n?','',s,flags=re.S)
s=re.sub(r'<script id="prestige-js">.*?</script>\n?','',s,flags=re.S)
s=re.sub(r'<style id="prestige-early">.*?</style>\n?','',s,flags=re.S)
s=s.replace('</head>','<style id="prestige-early">html.clair #ld{background:#EDEDEB!important;background-image:none!important}html.clair #ld .ld-t,html.clair #ld .ld-t span{color:rgba(10,10,10,.55)!important;-webkit-text-fill-color:rgba(10,10,10,.55)!important}html.clair #ldn{color:#0A0A0A!important;-webkit-text-fill-color:#0A0A0A!important}html.clair #ld .ld-b{background:rgba(13,48,40,.16)!important}</style>\n</head>',1)
s=s.replace('</body></html>','<style id="prestige">\n'+css+'</style>\n<script id="prestige-js">\n'+js+'</script>\n</body></html>')
open(p,'w').write(s);print('ok')
