import base64
d='/mnt/project-files/big-bar/orcamento-mensalidade/_fonte/'
s=open(d+'template.html').read()
s=s.replace('/*FONTS*/',open(d+'fonts-embed.css').read())
tex=open(d+'tex.txt').read().strip().split('\n')
s=s.replace('/*TEX*/',';\n  '.join(tex)+';')
s=s.replace('{{LOGO}}','data:image/jpeg;base64,'+base64.b64encode(open('/mnt/project-files/big-bar/identidade/logo-600.jpg','rb').read()).decode())
open(d+'../orcamento-mensalidade.html','w').write(s)
print('built')
