// node listar.cjs <partida> <plyCorte> → árvore de notas da coluna; com `texto`, imprime o livro com os ids
const {partidas,parse}=require('./arvore.cjs')
function notasDe(id,corte,maxPly=46){
  const r=parse(id,partidas[id]); const main=r.main.slice(0,corte); const ordem=Object.values(r.no).filter(n=>n.path.length)
  const filhos=new Map(); const K=a=>a.join(' ')
  const mainK=new Set(main.map((_,i)=>K(main.slice(0,i+1)))); 
  for(const n of ordem){ const p=K(n.path.slice(0,-1)); if(!filhos.has(p))filhos.set(p,[]); filhos.get(p).push(n) }
  const notas=[]; let seq=0
  const letra=i=>i<26?String.fromCharCode(97+i):'a'+String.fromCharCode(97+i-26)+(i>=52?'x':'')
  function nota(no,base,idn){ // segue o 1º filho
    const ini=no.path.length; let cur=no; const subs=[]
    while(true){ const f=filhos.get(K(cur.path))??[]; if(!f.length)break; if(cur.path.length%2===0&&/^\?/.test(f[0].marca??'')){const j=f.findIndex(x=>!/^\?/.test(x.marca??''));if(j>0)f.unshift(...f.splice(j,1))} for(const x of f.slice(1))subs.push(x); if(f[0].path.length>maxPly)break; cur=f[0] }
    const o={id:idn,base,ini,fim:cur.path,aval:cur.aval??null,no,subs:[],curtas:[]}; notas.push(o)
    let k=0
    for(const x of subs){ o.subs.push(nota(x,idn,`${idn}-${++k}`)) }
    return o }
  let li=0
  for(let i=0;i<main.length;i++){ const f=filhos.get(K(main.slice(0,i)))??[]; for(const x of f){ if(mainK.has(K(x.path)))continue; if(r.no[K(x.path)]?.main)continue; nota(x,'',letra(li++)) } }
  return {r,main,notas} }
module.exports={notasDe}
if(require.main===module){
  const [id,c,modo]=process.argv.slice(2); 
  if(id==='stats'){ let t=0; for(const k of Object.keys(partidas)){ if(+k<8)continue; const {notas,main}=notasDe(k,+c); const g=notas.filter(n=>n.fim.length-n.ini>=2); t+=g.length; console.log(k,'notas',notas.length,'≥3plies',g.length)} console.log(t) }
  else { const corte=+c; const {r,notas}=notasDe(id,corte); const marc=new Map(notas.map(n=>[n.no.path.join(' '),n.id])); const visto=new Set()
    let out=`### ${id} ${r.cab.replace(/\n/g,' ')} [${r.main.length} plies] ${(partidas[id].match(/1-0|0-1|½-½/g)||['?']).at(-1)}\n`; let mp=0, corpo=true
    const nm=(ply,san,pre)=> (ply%2?`${(ply+1)/2}.`:(pre?`${ply/2}...`:''))+san
    let antes=null
    for(const x of r.saida){
      if(x.t==='main'){ mp=x.ply; if(mp>corte){corpo=false} if(corpo){out+=(antes==='main'?' ':'\n**')+nm(mp,x.san,antes!=='main')+x.mk} antes='main'; continue }
      if(!corpo){antes=x.t;continue}
      if(x.t==='fimbold'){out+='** ';antes='x';continue}
      if(x.t==='txt'&&x.v===' '&&antes==='main')continue
      if(x.t==='var'){ const k=x.path.join(' '); const m=marc.get(k); out+=(antes==='var'&&!m?' ':'')+(m&&!visto.has(k)?`[${m}]`:'')+nm(x.ply,x.san,antes!=='var'||!!m)+x.mk; visto.add(k); antes='var'; continue }
      out+=x.t==='av'?x.v:x.v; antes=x.t }
    const tx=r.saida.filter(x=>x.t==='txt'||x.t==='b').map(x=>x.v).join(''); 
    console.log(out.replace(/\n\s*\n/g,'\n').replace(/ +/g,' ')); console.log('FIM>>',r.saida.slice(-120).map(x=>x.v??((x.ply%2?Math.ceil(x.ply/2)+'.':'')+(x.san??''))).join(' ').replace(/\s+/g,' ').slice(-450)) }
}
