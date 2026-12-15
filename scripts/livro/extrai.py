# python extrai.py <livro.pdf> → livro.txt (fica fora do git: o texto é do livro)
import sys, os
import pymupdf, io, hashlib
SIM={'b403f37c':'⩲','2df7f6da':'±','d0a5922e':'⩱','89f3448d':'⯹','321ad4d4':'∓','8cf280e4':'','61ed2a40':'','3e3dd564':'⇆'}
d=pymupdf.open(sys.argv[1])
T=str.maketrans({'\u2658':'N','\u2657':'B','\u2655':'Q','\u2656':'R','\u2654':'K','\u2026':'...','\u2019':"'",'\u2018':"'",'\u2013':'-','\u21c6':'⇆'})
out=io.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'livro.txt'),'w',encoding='utf8')
for p in d:
  out.write(f'\n@@p{p.number+1}\n')
  ult=None
  for b in p.get_text('dict')['blocks']:
    if 'lines' not in b:
      h=hashlib.md5(b['image']).hexdigest()[:8]
      out.write(f'[[{SIM[h]}]]\n' if h in SIM else '[diag]\n'); continue
    for l in b['lines']:
      s='';bold=None
      for sp in l['spans']:
        t=sp['text'].translate(T)
        if 'UIGothic' in sp['font']: s+=t; continue
        isb = sp['font'].endswith('Tahoma-Bold')
        if t.strip() and isb!=bold:
          s+= '«' if isb else ('»' if bold else '')
          bold=isb
        s+=t
      if bold: s+='»'
      x1=l['bbox'][2]
      if s.strip()==str(p.number+1): continue
      out.write(s.rstrip()+('¶' if x1<440 else '')+'\n')
print(d[34].rect)
