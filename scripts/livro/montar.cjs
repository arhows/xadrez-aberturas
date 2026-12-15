// node montar.cjs <capitulo>: textos/<capitulo>.txt + livro → scripts/curso/<capitulo>.cjs e -dicas.cjs
const fs=require('fs'); const {notasDe}=require('./listar.cjs'); const {fenDe}=require('./arvore.cjs')
const cap=process.argv[2]; const DEST=__dirname+'/../curso/'
const linhasTxt=fs.readFileSync(`${__dirname}/textos/${cap}.txt`,'utf8').replace(/\r/g,'').split('\n')
let meta=null; const jogos=[]; let j=null, alvo=null
for(const l of linhasTxt){ if(!l.trim()||l.startsWith('//'))continue
  if(l.startsWith('META ')){meta=JSON.parse(l.slice(5));continue}
  if(l.startsWith('G ')){const [id,corte,grupo,aval,...n]=l.slice(2).split('|').map(x=>x.trim()); j={id,corte:+corte,grupo,aval:aval||null,nome:n[0],dicas:{},notas:{},fora:new Set(),del:new Set(),manuais:[]};jogos.push(j);continue}
  if(l.startsWith('R ')){j.resumo=l.slice(2).trim();continue}
  if(l.startsWith('N ')){j.manuais.push(l.slice(2).split('|').map(x=>x.trim()));continue} // nota à mão: id|aval|partida|f|lances|comentário
  if(l.startsWith('D ')){l.slice(2).trim().split(/\s+/).forEach(x=>j.del.add(x));continue}
  if(l.startsWith('X ')){l.slice(2).trim().split(/\s+/).forEach(x=>j.fora.add(x));continue}
  let m=l.match(/^@([a-zx]+(?:-\d+)*)(?:\{(.*?)\})?\s*(.*)$/); if(m){j.notas[m[1]]={a:m[2],c:m[3]};continue}
  m=l.match(/^(\d+)(\.\.\.|\.)(\S+)\s+(.+)$/); if(m){j.dicas[`${m[1]}${m[2]} ${m[3].replace(/[!?]+$/,'')}`]=m[4];continue}
  throw new Error('linha? '+l) }
const PAL={'=':'a posição fica igual','⩲':'as brancas ficam um pouco melhor','±':'as brancas ficam melhor','+−':'as brancas ganham','⩱':'as pretas ficam um pouco melhor','∓':'as pretas ficam melhor','−+':'as pretas ganham','∞':'a posição fica pouco clara','comp.':'há compensação pelo material'}
const erros=[]; const colunas={}, notas=[], dicas={linhas:{},notas:{}}
const chave=(p,s)=>`${Math.ceil(p/2)}${p%2?'.':'...'} ${s}`; const curto=(p,s)=>chave(p,s).replace(/ /,'')
const lin=(ini,ss)=>ss.map((s,i)=>{const p=ini+i;return p%2?`${(p+1)/2}. ${s}`:(i===0?`${p/2}... ${s}`:s)}).join(' ')
function depois(r,k){ // prosa logo após o nó
  let i=r.saida.findLastIndex(x=>x.t==='var'&&x.path.join(' ')===k); if(i<0)return ''
  let o=''; for(i++;i<r.saida.length&&o.length<170;i++){const x=r.saida[i]; if(x.t==='var'||x.t==='main')break; o+=x.v??''} return o.replace(/\s+/g,' ') }
function avalDe(t){ const u=t.split(/[;]/)[0].slice(0,110)
  const W=/(to|for|with) White|White (has|is|retains|keeps|stands|gets|gains|maintains|obtains|with|wins)/i.test(u), B=/(to|for|with) Black|Black (has|is|retains|keeps|stands|gets|gains|maintains|wins)/i.test(u)
  if(W&&B)return null
  if(/compensation/.test(u))return 'comp.'
  if(/equal(ity)?\b/.test(u)&&!/unequal/.test(u))return '='
  if(/decisive|winning|wins\b/.test(u))return W?'+−':B?'−+':null
  if(/slight|a bit better|some advantage|slightly better|a little better/.test(u))return W?'⩲':B?'⩱':null
  if(/advantage|better/.test(u))return W?'±':B?'∓':null
  return null }
function refDe(t){ const m=t.match(/^[\s⩲±=∓⩱∞⯹⇆+\-).,;:]*(?:and |in |as in |)?\s*((?:[A-ZÀ-Þ][\wÀ-ÿ.'’]*[ .]?(?:[\wÀ-ÿ.'’]+ ?){0,3})-\s?[A-ZÀ-Þ][^,;()]{2,30}, [^;()]{2,45}?(?:19|20)\d\d(?:\/\d\d)?)/); return m?m[1].replace(/\s+/g,' ').replace(/([a-zà-ÿ.])-\s?([A-Z])/,'$1–$2').replace('–Stevenson- Mora','-Stevenson–Mora').trim():null }
jogos.forEach((g,n)=>{ const c='c'+String(n+1).padStart(2,'0'); const {r,main,notas:ns}=notasDe(g.id,g.corte)
  if(!g.resumo)erros.push(`${g.id}: sem resumo`)
  colunas[c]=[lin(1,main),g.grupo,g.nome,g.aval,g.resumo]
  const d=dicas.linhas[c]={}; const chs=new Map(main.map((s,i)=>[chave(i+1,s),i]))
  for(const [k,t] of Object.entries(g.dicas)){ if(!chs.has(k)){erros.push(`${g.id}: dica ${k} não é da linha`);continue} const i=chs.get(k); const mk=r.no[main.slice(0,i+1).join(' ')]?.marca; d[k]=mk&&!t.includes(main[i]+mk)?`${curto(i+1,main[i])}${mk} — ${t}`:t }
  main.forEach((s,i)=>{const mk=r.no[main.slice(0,i+1).join(' ')]?.marca; if(mk&&!d[chave(i+1,s)])d[chave(i+1,s)]='§'+mk})
  const porId=new Map(ns.map(x=>[x.id,x])); for(const k of Object.keys(g.notas))if(!porId.has(k))erros.push(`${g.id}: nota ${k} não existe`)
  const decide=new Map()
  function info(x){ const kf=x.fim.join(' '); let t=depois(r,kf); const a=g.notas[x.id]?.a; let av=a!==undefined?(a||null):(x.aval&&x.aval!=='⇆'?x.aval.replace('⯹','comp.'):avalDe(t)); return {av,ref:refDe(t)} }
  function usa(x){ if(decide.has(x.id))return decide.get(x.id); if([...g.del].some(q=>x.id===q||x.id.startsWith(q+'-'))){x.i={};x.morta=1;decide.set(x.id,false);return false} const {av,ref}=x.i=info(x); const len=x.fim.length-x.ini+1
    const subs=x.subs.filter(usa).length; const u= !!g.notas[x.id]?.c || subs>0 || (x.base? len>=3 : (!!av||!!ref||len>=3)); decide.set(x.id,u); return u }
  ns.forEach(usa); let trunc=0
  // ordem: bases antes das filhas (já é, mas as filhas vêm antes do pai no push? conferir)
  const ordenadas=[...ns].sort((a,b)=>a.id.length===b.id.length&&0||0)
  for(const x of ordenadas){ if(!decide.get(x.id))continue
    const propria=x.fim.slice(x.ini-1); let c0=g.notas[x.id]?.c||''; const partes=[]
    if(c0)partes.push(c0)
    const marcas=propria.map((s,i)=>{const mk=r.no[x.fim.slice(0,x.ini+i).join(' ')]?.marca; return mk?curto(x.ini+i,s)+mk:null}).filter(m=>m&&!c0.includes(m))
    if(!c0)partes.push(x.i.av?`Variante do livro: ${PAL[x.i.av]}.`:'Variante que o livro mostra sem avaliação.')
    if(marcas.length)partes.push(`O livro anota ${marcas.length<2?marcas[0]:marcas.slice(0,-1).join(', ')+' e '+marcas.at(-1)}.`)
    const curtas=x.subs.filter(y=>!decide.get(y.id)&&!y.morta).map(y=>{const ss=y.fim.slice(y.ini-1); const mk=r.no[y.fim.slice(0,y.ini).join(' ')]?.marca||''; return lin(y.ini,ss).replace(/(\.) /g,'$1').replace(ss[0],ss[0]+mk)+(y.i.av&&y.i.av!=='comp.'?` (${y.i.av})`:'')})
    if(curtas.length)partes.push(`Também: ${curtas.join('; ')}.`)
    const o={}; if(x.i.av)o.a=x.i.av; if(x.i.ref)o.r=x.i.ref; o.c=partes.join(' ')
    const brancasDesviam=x.ini%2===1; const ruim=propria.some((s,i)=>(x.ini+i)%2===1&&/^\?/.test(r.no[x.fim.slice(0,x.ini+i).join(' ')]?.marca??''))
    if(brancasDesviam||ruim||g.fora.has(x.id)||[...g.fora].some(f=>x.id.startsWith(f+'-'))||(x.base&&notas.find(z=>`${z[0]}-${z[1]}`===`${c}-${x.base}`)?.[3].f))o.f=true
    const base=x.base?`${c}-${x.base}`:c; const suf=x.base?x.id.slice(x.base.length+1):x.id
    notas.push([base,suf,lin(x.ini,propria),o]) } 
  for(const [id,av,ref,f,lances,com] of g.manuais){const pai=id.includes('-')?id.replace(/-\d+$/,''):''; const o={}; if(av)o.a=av; if(ref)o.r=ref; o.c=com||(av?`Variante do livro: ${PAL[av]}.`:'Variante que o livro mostra sem avaliação.'); if(f)o.f=true; notas.push([pai?`${c}-${pai}`:c,pai?id.slice(pai.length+1):id,lances,o])}
  if(process.argv.includes('-v'))for(const z of notas.filter(z=>z[0].startsWith(c)))console.log(z[0]+'-'+z[1],z[3].f?'F':' ',z[3].a??'',z[3].r??'','|',z[3].c) })
if(process.argv.includes('-v'))process.exit(erros.length?1:0)
if(erros.length){console.error(erros.join('\n'));process.exit(1)}
// marcas sem texto: a descrição do lance vem do redigir; o sinal fica anotado
const marcasSem={}; for(const c in dicas.linhas)for(const k in dicas.linhas[c])if(dicas.linhas[c][k][0]==='§'){(marcasSem[c]??={})[k]=dicas.linhas[c][k].slice(1);delete dicas.linhas[c][k]}
let out=`// Capítulo do livro The Agile London System (Romero e De Prado, New In Chess 2016), em scripts/curso/ porque usa o\n// mesmo gerador dos cursos. Lances e avaliações são os do livro; os textos resumem em português o que ele explica.\n// colunas: id → [lances, grupo, nome, avaliação, resumo]; notas: [linha base, sufixo, lances desde o desvio,\n// { a: avaliação, r: partida citada, c: comentário, f: fora do treino (outro lance das brancas) }]\nmodule.exports = {\n  capitulo: ${JSON.stringify(meta,null,2).replace(/\n/g,'\n  ')},\n  colunas: {\n`
for(const [c,v] of Object.entries(colunas))out+=`  ${c}: [\n    ${v.map(x=>JSON.stringify(x)).join(',\n    ')},\n  ],\n`
out+='  },\n  notas: [\n'; for(const z of notas)out+=`    ${JSON.stringify(z)},\n`; out+='  ],\n}\n'
fs.writeFileSync(DEST+cap+'.cjs',out); fs.writeFileSync(DEST+cap+'-dicas.cjs',`module.exports = ${JSON.stringify({...dicas,marcas:marcasSem},null,2)}\n`)
console.log(cap,Object.keys(colunas).length,'colunas',notas.length,'notas',notas.filter(z=>!z[3].f).length,'no treino;',notas.filter(z=>/^Variante /.test(z[3].c)).length,'sem texto próprio')
