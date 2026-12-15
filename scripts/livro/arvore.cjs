// Lê livro.txt e monta a árvore de cada partida. Uso: node arvore.cjs [partida|todas] [plyMax]
const fs=require('fs')
const {Chess}=require('chess.js')
let t=fs.readFileSync(__dirname+'/livro.txt','utf8').replace(/\r/g,'')
t=t.replace('8.Qf3»\nN«bd7','8.Qf3 Nbd7') // negrito quebrado na fonte do PDF
t=t.replace(/\n@@p\d+\n/g,'\n').replace(/\[diag\]\n/g,'').replace(/analysis diagram¶?\n/g,'')
t=t.replace(/¶?\n\[\[(.*?)\]\]\n/g,(_,s)=>' '+s+' ')
t=t.replace(/([^\n])¶\n/g,'$1\n¶').replace(/\n(?!¶)/g,' ').replace(/ +/g,' ')
t=t.replace(/» ?«/g,' ').replace(/0-[ ¶\n]+0/g,'0-0').replace(/(\d\.{1,3})[ ¶\n]+(?=[KQRBNa-h0])/g,'$1')
const ini=[...t.matchAll(/«Game (\d+)»/g)].map(m=>({n:+m[1],i:m.index}))
const cut=t.indexOf('«Chapter 11»')
const partidas={}
ini.forEach((g,k)=>{ const id=g.i>cut?'P'+g.n:g.n; let f=ini[k+1]?.i??t.length; for(const x of ['«Chapter ','«Index of ','«VERSUS']){const j=t.indexOf(x,g.i);if(j>0&&j<f)f=j} partidas[id]=t.slice(g.i,f) })
const SAN=/^(?:[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h]x[a-h][1-8](?:=?[QRBN])?|[a-h][1-8](?:=?[QRBN])?|0-0-0|0-0)[+#]?/
const cache=new Map()
const fens=new Map([['',new Chess().fen()]])
function fenDe(path){ const k=path.join(' '); if(fens.has(k))return fens.get(k); const c=new Chess(fenDe(path.slice(0,-1))); c.move(path.at(-1)); fens.set(k,c.fen()); return c.fen() }
function joga(path,san){ const k=path.join(' ')+'|'+san; if(cache.has(k))return cache.get(k)
  let r=null; try{ const c=new Chess(fenDe(path)); r=c.move(san.replace(/0-0-0/,'O-O-O').replace(/0-0/,'O-O').replace(/[+#]/g,'')).san; fens.set([...path,r].join(' '),c.fen()) }catch{}
  cache.set(k,r); return r }
function parse(id,txt){
  const avisos=[]; const main=[]; const no={} // chave caminho → {marca,aval,ap}
  const saida=[] // tokens para impressão
  const i0=txt.search(/«[^»]*1\.(d4|Nf3|e4|c4)/)
  const cab=txt.slice(0,i0).replace(/[¶«»]/g,' ').replace(/ +/g,' ').trim()
  const vistos=new Set(), est={}; let rel=0; let s=txt.slice(i0), p=0, bold=false, cur=[], pilha=[], labels={}, num=null, adj=false, parNovo=false, ult=null
  const anot=(path,o)=>Object.assign(no[path.join(' ')]??={path},o)
  while(p<s.length){
    const r=s.slice(p); let m
    if(r[0]==='«'){bold=true;labels={};vistos.clear();pilha=[];p++;continue}
    if(r[0]==='»'){bold=false;cur=main.slice();num=null;adj=false;p++;saida.push({t:'fimbold'});continue}
    if(r[0]==='¶'){p++;if(adj&&!bold&&/^ ?[KQRBNa-hO0]/.test(s.slice(p))&&SAN.test(s.slice(p).trim()))continue;parNovo=true;adj=false;saida.push({t:'txt',v:'\n'});if(pilha.length&&!/^\s*\)/.test(r.slice(1)) ){} continue}
    if(r[0]===' '){p++;if(!adj)saida.push({t:'txt',v:' '});continue}
    if(!bold&&(m=r.match(/^([A-Z])(\d*)\) ?/))&&/[\n ]$/.test(saida.at(-1)?.v??' ')){
      const L=m[1]+m[2]; 
      const irm0=m[2]? (m[2].at(-1)==='1'?null:L.slice(0,-1)+(m[2].at(-1)-1)) : null; const reuso=m[2]&&labels[L]!==undefined&&(irm0===null?vistos.has(L):(est[irm0]??0)>(est[L]??0))
      if(labels[L]===undefined||L==='A'||reuso){ est[L]=++rel; const irma=m[2]? (m[2].at(-1)==='1'?null:L.slice(0,-1)+(m[2].at(-1)-1)) : (m[1]==='A'?null:String.fromCharCode(m[1].charCodeAt()-1)); labels[L]= irma&&labels[irma]?labels[irma]:cur.slice() }
      vistos.add(L); cur=labels[L].slice(); pilha=[]; p+=m[0].length; saida.push({t:'txt',v:L+') '}); adj=false; parNovo=false; num=null; continue }
    if((m=r.match(/^(\d+)(\.\.\.|\.)\s*(?=[KQRBNa-h0])/))&&SAN.test(r.slice(m[0].length).replace(/^¶/,''))){ num=(+m[1])*2-(m[2]==='.'?1:0); p+=m[0].length; if(s[p]==='¶')p++; continue }
    if((num||adj||bold)&&(m=r.match(SAN))){
      const explicito=num!==null; const ply=num??cur.length+1; num=null; const san=m[0]; let q=p+san.length
      const mk=s.slice(q).match(/^(!!|\?\?|!\?|\?!|!|\?)+/)?.[0]??''; q+=mk.length
      if(bold){
        const ok=joga(main,san); if(!ok||ply!==main.length+1){avisos.push(`MAIN ${ply} ${san} (esp ${main.length+1}) ${ok}`)}
        if(ok){main.push(ok);anot(main.slice(),{marca:mk,main:true});saida.push({t:'main',ply:main.length,san:ok,mk})}
        cur=main.slice();p=q;adj=true;continue }
      const cands=[]; const add=(a,o)=>{if(a.length>=ply-1)cands.push([a.slice(0,ply-1),o])}
      if(explicito&&parNovo&&!pilha.length&&!Object.keys(labels).length)add(main,'main')
      add(cur,'cur'); for(const x of [...pilha].reverse())add(x,'pilha'); for(const L of Object.keys(labels).reverse())add(labels[L],'lab'); add(main,'main')
      if(ult)add(ult,'ult')
      let ok=null,base
      for(const [b] of cands){const z=joga(b,san);if(z){ok=z;base=b;break}}
      if(!ok){avisos.push(`VAR ply ${ply} ${san} em "${s.slice(Math.max(0,p-40),p+25).replace(/¶/g,' ')}" cur=${cur.slice(-4)}`);saida.push({t:'txt',v:`{?${explicito?Math.ceil(ply/2)+(ply%2?'.':'...'):''}${san}${mk}}`});p=q;adj=false;continue}
      if(explicito&&no[[...base,ok].join(' ')]&&/\b(with|than|saw|see|to)\s*$/.test(saida.slice(-4).map(x=>x.v??'.').join(''))&&!pilha.length){saida.push({t:'txt',v:(ply%2?Math.ceil(ply/2)+'.':ply/2+'...')+ok+mk});p=q;adj=false;continue}
      const nova=!(base.length===cur.length&&base.join()===cur.join())||saida.at(-1)?.t!=='var'
      cur=[...base,ok]; ult=cur; const existia=no[cur.join(' ')]; anot(cur.slice(),{marca:existia?.marca||mk}); saida.push({t:'var',ply,san:ok,mk,path:cur.slice(),nova}); p=q;adj=true;parNovo=false;continue }
    if((m=r.match(/^(\+-{1,2}|-{1,2}\+|=|⩲|±|⩱|⯹|∓|∞|⇆)/))&&!bold){ let v=m[0][0]==='+'?'+−':m[0][0]==='-'?'−+':m[0]; if(cur.length)anot(cur.slice(),{aval:v}); saida.push({t:'av',v});p+=m[0].length;continue }
    if(r[0]==='('&&!bold){pilha.push(cur.slice());saida.push({t:'txt',v:'('});p++;adj=false;num=null;continue}
    if(r[0]===')'&&!bold){if(pilha.length)cur=pilha.pop();saida.push({t:'txt',v:')'});p++;adj=true;continue}
    m=r.match(/^[A-Za-zÀ-ÿ½][\wÀ-ÿ'½-]*|^\d+|^[^]/); 
    saida.push({t:bold?'b':'txt',v:m[0]}); p+=m[0].length; adj=false; num=null; parNovo=false
  }
  return {id,cab,main,no,saida,avisos}
}
module.exports={partidas,parse,texto:t,fenDe}
if(require.main===module){ let tot=0
  for(const id of Object.keys(partidas)){const r=parse(id,partidas[id]); tot+=r.avisos.length; console.log(id,r.cab.slice(0,110),'| main',r.main.length,'nos',Object.keys(r.no).length,'avisos',r.avisos.length); if(process.argv[2]==='v')r.avisos.slice(0,40).forEach(a=>console.log('    ',a))}
  console.log(tot) }
