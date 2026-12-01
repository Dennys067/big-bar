from PIL import Image;import glob,os
os.makedirs('imgj',exist_ok=True)
for f in glob.glob('img/*'):
  n=os.path.splitext(os.path.basename(f))[0];o='imgj/'+n+'.jpg'
  if os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(f):continue
  i=Image.open(f).convert('RGB')
  if i.width>1250:i=i.resize((1250,round(i.height*1250/i.width)),Image.LANCZOS)
  i.save(o,quality=72,optimize=True,progressive=True)
