import pypdf,json,re,sys
r=pypdf.PdfReader('corpo.pdf');pags={}
for i,pg in enumerate(r.pages):
  t=pg.extract_text() or ''
  for m in re.finditer(r'C A P Í T U L O\s+(\d(?: ?\d)?)',t): pags.setdefault(m.group(1).replace(' ',''),i+1)
json.dump(pags,open('pags.json','w'));print(pags,len(r.pages))
w=pypdf.PdfWriter();w.append('capa.pdf');w.append('corpo.pdf');w.write(sys.argv[1]);
