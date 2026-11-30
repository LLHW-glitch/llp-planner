/* Live Love Planners: shared core for every online system (budget, and the ones after it).
   One file the next system copies as it is: store and saving, undo/redo, colours, the shell (brand, top tabs,
   side tabs), field helpers, tables, charts and the setup builder frame. Each system only writes its own pages.
   Built from the 2027 Online Planner (app/index.html), which is left untouched. */
(function(){
'use strict';
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const MS=MONTHS.map(m=>m.slice(0,3));
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const RAINBOW=[['#ffe3e3','#ea8686'],['#ffe7ef','#ef90ab'],['#ffecdc','#ee9d5f'],['#fff3d1','#d9ab2e'],['#eef7d9','#94bd4e'],['#e0f2ec','#50b694'],['#dcf3f5','#36aab8'],['#dcefff','#4a9be0'],['#e4e8fb','#7187d8'],['#f2eafb','#b48fe0'],['#fbe6f6','#d07fbf'],['#ffe3ea','#e0708e']];
const TONES=[["rainbow","Rainbow","#fff4d6","#ef90ab"],["linen","Linen","#faf0e6","#935927"],["blush","Blush","#ffe7ef","#ef90ab"],["sky","Sky","#d7f2ff","#0091d7"],["arctic","Arctic","#ffffff","#1b1b1b"],["breeze","Breeze","#e0f2ec","#50b694"],["orchid","Orchid","#f2eafb","#b48fe0"],["midnight","Midnight","#ffffff","#1b1b1b"],["shea","Shea","#f1eae4","#b18a70"],["slate","Slate","#b1c0cd","#4a6174"],["dustyrose","Dusty Rose","#e7cbcb","#d7a9a9"],["afterdark","Afterdark","#1b1b1b","#ffffff"]];

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>parseFloat(String(v==null?'':v).replace(/[^0-9.\-]/g,''))||0;
const pad=n=>String(n).padStart(2,'0');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const clamp01=p=>Math.max(0,Math.min(1,p||0));

/* ---------- store ----------
   Docs are small JSON objects keyed by name. Fields are saved one by one (flat keys like "inc~0~amt"), so two
   devices can never wipe each other. The adapter decides where they go: this browser (preview) or the account. */
const docs={}, pend={}, timers={};
let DEFAULTS={}, PREFIX='llp:', adapter=null;
function doc(k){ return docs[k]||(docs[k]={}); }
function set(){ return Object.assign({},DEFAULTS,docs.settings||{}); }
function getPath(o,p){ return p.split('.').reduce((a,k)=>a==null?undefined:a[k],o); }
function setPath(o,p,v){ const ks=p.split('.'); let a=o; ks.slice(0,-1).forEach(k=>{ if(a[k]==null||typeof a[k]!=='object') a[k]={}; a=a[k]; }); a[ks[ks.length-1]]=v; }
function list(k,f,min=0){ const o=doc(k); let l=getPath(o,f);
  if(!Array.isArray(l)){ const src=l&&typeof l==='object'?l:{}; l=[]; Object.keys(src).forEach(i=>{ if(/^\d+$/.test(i)) l[+i]=src[i]; }); setPath(o,f,l); }
  for(let i=0;i<l.length;i++) if(!l[i]||typeof l[i]!=='object') l[i]={};
  while(l.length<min) l.push({id:uid()}); return l; }
function flat(o,pre,out){ out=out||{}; if(o&&typeof o==='object'){ (Array.isArray(o)?o.map((v,i)=>[i,v]):Object.entries(o)).forEach(([k,v])=>{ const kk=pre?pre+'~'+k:String(k); if(v&&typeof v==='object') flat(v,kk,out); else if(v!==undefined&&v!==null&&v!=='') out[kk]=v; }); } return out; }
const listSnap=(k,f)=>flat(getPath(doc(k),f),f.split('.').join('~'));
function status(text,warn){ const s=document.getElementById('status'); if(!s) return; s.className='status'+(warn?' warn':''); s.lastElementChild.textContent=text; }
/* Local adapter: keeps everything in this browser. Used for ?try / ?demo and while the account isn't connected. */
const localAdapter={ name:'local',
  load(){ try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k&&k.startsWith(PREFIX)) docs[k.slice(PREFIX.length)]=JSON.parse(localStorage.getItem(k)); } }catch(e){} },
  write(k){ try{ localStorage.setItem(PREFIX+k,JSON.stringify(docs[k])); }catch(e){} return Promise.resolve(); } };
function queue(k,fields){ pend[k]=Object.assign(pend[k]||{},fields); status('Saving'); clearTimeout(timers[k]); timers[k]=setTimeout(()=>flush(k),350); }
async function flush(k){ const fields=pend[k]; if(!fields) return; delete pend[k];
  try{ await (adapter||localAdapter).write(k,fields); status(adapter&&adapter.name!=='local'?'All changes saved':'Saved in this browser'); }
  catch(e){ pend[k]=Object.assign(fields,pend[k]||{}); status('Not saved yet, trying again',true); timers[k]=setTimeout(()=>flush(k),3000); } }
function _saveField(k,f,v){ queue(k,{[f.split('.').join('~')]:(v===''?null:v)}); }
function _saveList(k,f,before){ const pre=f.split('.').join('~'), now=flat(getPath(doc(k),f),pre), fields=Object.assign({},now); Object.keys(before||{}).forEach(x=>{ if(!(x in now)) fields[x]=null; }); queue(k,fields); }

/* ---------- undo / redo (same behaviour as the planner) ---------- */
const HIST=[], REDO=[], SHADOW={}; let undoing=false, curG=null, gid=0;
const cl_=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
const shadowOf=k=>SHADOW[k]||(SHADOW[k]=cl_(docs[k]||{}));
function histG(){ if(curG==null){ curG=++gid; setTimeout(()=>{ curG=null; },0); } return curG; }
function saveField(k,f,v){ if(!undoing){ const sh=shadowOf(k), last=HIST[HIST.length-1], now=Date.now();
    if(last&&last.t==='f'&&last.k===k&&last.f===f&&now-last.at<1500) last.at=now; else HIST.push({t:'f',k,f,prev:cl_(getPath(sh,f)),at:now,g:histG()});
    REDO.length=0; if(HIST.length>300) HIST.shift(); setPath(sh,f,cl_(v)); updUndo(); }
  _saveField(k,f,v); }
function saveList(k,f,before){ if(!undoing){ const sh=shadowOf(k); HIST.push({t:'l',k,f,prev:cl_(getPath(sh,f)),at:Date.now(),g:histG()}); REDO.length=0; if(HIST.length>300) HIST.shift(); setPath(sh,f,cl_(getPath(doc(k),f))); updUndo(); }
  _saveList(k,f,before); }
function histStep(from,to,msg){ if(!from.length) return; const g=from[from.length-1].g; undoing=true;
  try{ while(from.length&&from[from.length-1].g===g){ const h=from.pop(); to.push({t:h.t,k:h.k,f:h.f,prev:cl_(getPath(shadowOf(h.k),h.f)),at:0,g});
    if(h.t==='f'){ setPath(doc(h.k),h.f,cl_(h.prev)); _saveField(h.k,h.f,h.prev==null?'':h.prev); setPath(shadowOf(h.k),h.f,cl_(h.prev)); }
    else { const b=listSnap(h.k,h.f); setPath(doc(h.k),h.f,cl_(h.prev)||[]); _saveList(h.k,h.f,b); setPath(shadowOf(h.k),h.f,cl_(h.prev)||[]); } } }
  finally{ undoing=false; }
  rerender(); toast(msg); updUndo(); }
const undo=()=>histStep(HIST,REDO,'Undone'), redo=()=>histStep(REDO,HIST,'Redone');
function updUndo(){ const b=document.getElementById('undoBtn'); if(b) b.disabled=!HIST.length; const r=document.getElementById('redoBtn'); if(r) r.disabled=!REDO.length; }

/* ---------- field helpers ---------- */
const inp=(k,f,ph='',cls='line',extra='')=>`<input class="${cls}" type="text" data-k="${k}" data-f="${f}" value="${esc(getPath(doc(k),f))}" placeholder="${esc(ph)}" aria-label="${esc(ph||'Entry')}"${extra}>`;
const area=(k,f,ph='',cls='box')=>`<textarea class="${cls}" data-k="${k}" data-f="${f}" placeholder="${esc(ph)}" aria-label="${esc(ph||'Notes')}">${esc(getPath(doc(k),f))}</textarea>`;
const chk=(k,f,round,label='Done',rr)=>`<input type="checkbox" class="chk${round?' round':''}" data-k="${k}" data-f="${f}" ${getPath(doc(k),f)?'checked':''} aria-label="${esc(label)}"${rr?' data-rr':''}>`;
const sel=(k,f,opts,label,cur)=>{ const v=cur!==undefined?cur:getPath(doc(k),f); return `<select data-k="${k}" data-f="${f}" aria-label="${esc(label)}">${opts.map(([val,n])=>`<option value="${esc(val)}"${String(v??'')===String(val)?' selected':''}>${esc(n)}</option>`).join('')}</select>`; };
const nav=(prev,next,extra='')=>`<div class="nav">${extra}${prev?`<a class="arrow" href="#${prev}" aria-label="Previous">‹</a>`:''}${next?`<a class="arrow" href="#${next}" aria-label="Next">›</a>`:''}</div>`;
const page=(head,cols,inner)=>`${head}<div class="body" style="grid-template-columns:${cols}">${inner}</div>`;
let CUR='£';
const fmtMoney=(v,c)=>(v<0?'-':'')+(c||CUR)+Math.abs(v).toLocaleString('en-GB',{minimumFractionDigits:2,maximumFractionDigits:2});
const money=v=>fmtMoney(v).replace(/\.00$/,'');
/* table: cols = [[field,type,extra]] with type '', 'num', 'chk', 'date', 'sel' (extra = options) or a function(row,i) returning a cell */
function tbl(k,f,heads,cols,min,opt={}){ const l=list(k,f,min);
  const cell=(c,i,r)=>{ const [fld,type,x]=c;
    if(typeof type==='function') return type(r,i);
    if(type==='chk') return `<td class="c">${chk(k,`${f}.${i}.${fld}`,false,fld,true)}</td>`;
    if(type==='sel') return `<td>${sel(k,`${f}.${i}.${fld}`,x,fld)}</td>`;
    return `<td><input data-k="${k}" data-f="${f}.${i}.${fld}" value="${esc(r[fld])}" class="${type==='num'?'num':''}" inputmode="${type==='num'?'decimal':'text'}" data-money aria-label="${esc(fld)}"${type==='date'?' placeholder="dd/mm"':''}${x&&type!=='sel'?` placeholder="${esc(x)}"`:''}></td>`; };
  return `<div class="scroll grow"><table class="tbl">${opt.colgroup||''}<tr>${heads.map(x=>`<th>${x}</th>`).join('')}<th></th></tr>${l.map((r,i)=>`<tr>${cols.map(c=>cell(c,i,r)).join('')}<td class="x"><button class="del" data-del="${k}|${f}|${i}" aria-label="Remove">×</button></td></tr>`).join('')}</table></div><button class="add" data-add="${k}|${f}">${opt.addLabel||'+ Add row'}</button>`; }
function donut(parts,size=150){ const tot=parts.reduce((a,p)=>a+Math.max(0,p.v),0)||1, r=size/2-12, c=2*Math.PI*r; let off=0;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg);flex:none">${parts.filter(p=>p.v>0).map(p=>{ const len=p.v/tot*c; const el=`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${p.c}" stroke-width="20" stroke-dasharray="${Math.max(0,len-2)} ${c}" stroke-dashoffset="${-off}"/>`; off+=len; return el; }).join('')||`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--mint)" stroke-width="20"/>`}</svg>`; }
function ring(pct,label,sub,size=64){ const r=(size-8)/2, c=2*Math.PI*r, off=c*(1-clamp01(pct));
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle class="bg" cx="${size/2}" cy="${size/2}" r="${r}"/><circle class="fg" cx="${size/2}" cy="${size/2}" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${off}" style="--full:${c}"/></svg><b>${label}</b>${sub?`<small>${sub}</small>`:''}</div>`; }
let _vid=0;
function jarSvg(pct,VH=156,JW=84){ const id='jc'+(++_vid), p=clamp01(pct), top=46, bot=VH-6, h=(bot-top)*p, L=18, R=L+JW, J=`M${L+12} 40c-8 6-12 14-12 26v${bot-76}c0 6 4 10 10 10h${JW-20}c6 0 10-4 10-10V66c0-12-4-20-12-26z`;
  const ticks=Array.from({length:11},(_,i)=>{ const y=bot-(bot-top)*i/10; return `<path class="tk" d="M${R-2} ${y}h10"/><text x="${R+11}" y="${y+3}">${i*10}%</text>`; }).join('');
  return `<svg class="jar${VH>156?' tall':''}" viewBox="0 0 ${R+34} ${VH}" role="img" aria-label="${Math.round(p*100)}% saved"><defs><clipPath id="${id}"><path d="${J}"/></clipPath></defs><rect class="fillj" x="0" y="${bot-h}" width="${R+34}" height="${h+12}" clip-path="url(#${id})"/><path class="ol" d="${J}"/><rect class="ol pf" x="${L+7}" y="24" width="${JW-14}" height="16" rx="5"/><path class="ol" d="M${L+13} 32h${JW-26}" stroke-dasharray="2 4"/>${ticks}<text class="pc" x="${L+JW/2}" y="${p>.55?bot-h+24:bot-h-8}" text-anchor="middle">${Math.round(p*100)}%</text></svg>`; }
function toast(t){ const e=document.createElement('div'); e.className='toast'; e.textContent=t; document.body.appendChild(e); setTimeout(()=>e.remove(),2600); }
function confetti(){ if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let cv=document.getElementById('confetti'); if(!cv){ cv=document.createElement('canvas'); cv.id='confetti'; document.body.appendChild(cv); }
  const ctx=cv.getContext('2d'); cv.width=innerWidth; cv.height=innerHeight; const cs=getComputedStyle(document.documentElement);
  const cols=[cs.getPropertyValue('--line').trim()||'#ef90ab','#f2c94c','#9dd3c0','#b48fe0'];
  const P=Array.from({length:120},()=>({x:innerWidth/2,y:innerHeight/3,vx:(Math.random()-.5)*12,vy:Math.random()*-11-3,s:Math.random()*6+4,r:Math.random()*6,c:cols[Math.floor(Math.random()*cols.length)]}));
  let t=0; (function f(){ ctx.clearRect(0,0,cv.width,cv.height); P.forEach(p=>{ p.vy+=.35; p.x+=p.vx; p.y+=p.vy; p.r+=.1; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.fillStyle=p.c; ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2); ctx.restore(); }); if(++t<110) requestAnimationFrame(f); else ctx.clearRect(0,0,cv.width,cv.height); })(); }

/* ---------- colours ---------- */
function applyTone(tone){ const t=TONES.some(x=>x[0]===tone)?tone:'rainbow'; document.documentElement.dataset.tone=t; try{ localStorage.setItem(PREFIX+'tone',t); }catch(e){} return t; }
const toneSwatch=([id,n,l,c])=>`<i style="background:${id==='rainbow'?'conic-gradient(#ea8686,#ee9d5f,#d9ab2e,#94bd4e,#36aab8,#7187d8,#b48fe0,#ea8686)':`linear-gradient(135deg,${l} 50%,${c} 50%)`};border:1px solid ${c}"></i>`;
function bMini([id,n,l,c]){ const dark=id==='afterdark', P=dark?'#131313':'#fff', L=dark?'#222222':l, C=dark?'#cfcfcf':c;
  const tab=i=>id==='rainbow'?`style="background:${RAINBOW[i*3][0]};border-color:${RAINBOW[i*3][1]}"`:'';
  return `<span class="bmini${dark?' dark':''}" style="--l:${L};--c:${C};--p:${P}"><span class="bm-tabs">${[0,1,2,3].map(i=>`<i ${tab(i)}></i>`).join('')}</span><span class="bm-page"><i class="bm-h"></i><i class="bm-b"></i><i class="bm-b"></i><i class="bm-l"></i><i class="bm-l"></i></span><span class="bm-side">${[0,1,2].map(i=>`<i ${id==='rainbow'?`style="background:${RAINBOW[i*4+1][0]};border-color:${RAINBOW[i*4+1][1]}"`:''}></i>`).join('')}</span></span>`; }
/* a real page drawn small inside the setup builder, with settings swapped in just for the preview */
function bPreview(fn,ov){ const st=doc('settings'), keep={}; Object.keys(ov||{}).forEach(k=>{ keep[k]=st[k]; st[k]=ov[k]; }); let h=''; try{ h=fn(); }catch(e){ h=''; } Object.keys(ov||{}).forEach(k=>{ if(keep[k]===undefined) delete st[k]; else st[k]=keep[k]; }); return `<div class="bprev"><div class="bprev-in" inert>${h}</div></div>`; }
function fitPrev(){ document.querySelectorAll('.bprev').forEach(b=>{ const i=b.firstElementChild; if(i) i.style.transform=`scale(${b.clientWidth/1280})`; }); }

/* ---------- shell ---------- */
const UI={};
let APP=null, sheet=null;
const isPhone=()=>matchMedia('(max-width:739px)').matches;
function brand(name,word){ document.getElementById('brandName').innerHTML=`<span class="bscr">${esc(name?name+'\'s':'My')}</span><span class="byr">${esc(word)}<svg viewBox="0 0 120 14" aria-hidden="true"><path d="M3 10c22-7 58-9 114-4"/></svg></span><i class="bspk">✦</i>`; }
function render(){
  const s=set(); CUR=s.cur||'£'; applyTone(s.tone);
  const out=APP.render(s)||{};
  brand(s.name,out.word||'');
  document.getElementById('ttabs').innerHTML=(out.tabs||[]).map(([h,n,on])=>`<a href="#${h}" class="${on?'on':''}">${esc(n)}</a>`).join('');
  document.getElementById('stabs').innerHTML=out.side||'';
  sheet.innerHTML=out.html||''; sheet.className='sheet'+(out.cls?' '+out.cls:'');
  fitPrev();
  if(isPhone()) sheet.querySelectorAll('table.tbl').forEach(t=>{ const pe=t.parentElement; if(pe.classList.contains('scroll')||pe.classList.contains('tscroll')) return; const w=document.createElement('div'); w.className='tscroll'; t.replaceWith(w); w.appendChild(t); });
  /* framed panels with a tinted heading bar, like the planner */
  sheet.querySelectorAll('.col>.blk').forEach(bk=>{ if(bk.firstElementChild&&bk.firstElementChild.classList.contains('lbl')) bk.classList.add('pnl'); });
  if(APP.after) APP.after();
}
function rerender(){
  const a=document.activeElement, isText=a&&a.dataset&&a.dataset.k&&(a.tagName==='TEXTAREA'||(a.tagName==='INPUT'&&a.type!=='checkbox'));
  const id=isText?[a.dataset.k,a.dataset.f]:null; let pos=null; try{ pos=isText?a.selectionStart:null; }catch(e){}
  const sc=[...sheet.querySelectorAll('.scroll')].map(e=>e.scrollTop), y=window.scrollY, st=sheet.scrollTop;
  document.body.classList.add('calm'); render();
  sheet.querySelectorAll('.scroll').forEach((e,i)=>{ if(sc[i]) e.scrollTop=sc[i]; }); window.scrollTo(0,y); sheet.scrollTop=st;
  if(id){ const el=sheet.querySelector(`[data-k="${id[0]}"][data-f="${id[1]}"]`); if(el){ el.focus({preventScroll:true}); try{ if(pos!=null) el.setSelectionRange(pos,pos); }catch(e){} } }
}
function onField(t){ const k=t.dataset.k, f=t.dataset.f; let v=t.type==='checkbox'?t.checked:t.value;
  setPath(doc(k),f,v); saveField(k,f,v);
  /* rows in a list carry an id (bills, goals, debts link to it), so save it alongside the first thing typed */
  const pm=/^(.+\.\d+)\.[^.]+$/.exec(f); if(pm){ const it=getPath(doc(k),pm[1]); if(it&&it.id&&!/\.id$/.test(f)) _saveField(k,pm[1]+'.id',it.id); }
  if(t.type==='checkbox'){ const r=t.closest('.row'); if(r) r.classList.toggle('done',t.checked); }
  if(APP.onField) APP.onField(t); }
function wire(){
  sheet.addEventListener('input',e=>{ const t=e.target; if(!t.dataset||!t.dataset.k||t.type==='checkbox'||t.tagName==='SELECT') return; onField(t); });
  sheet.addEventListener('change',e=>{ const t=e.target; if(!t.dataset||!t.dataset.k) return; if(t.type==='checkbox'||t.tagName==='SELECT') onField(t); if(t.tagName==='SELECT'||t.dataset.rr!==undefined) rerender(); });
  /* money fields: totals update live as you type (the page itself never redraws mid-typing) */
  sheet.addEventListener('input',e=>{ if(e.target.dataset&&e.target.dataset.money!==undefined&&APP.liveTotals) APP.liveTotals(); });
  document.addEventListener('click',e=>{
    if(e.target.closest('#undoBtn')) return undo(); if(e.target.closest('#redoBtn')) return redo();
    const a=e.target.closest('[data-add],[data-del],[data-set],[data-ui],[data-push]'); if(!a) return;
    if(a.dataset.add){ const [k,f]=a.dataset.add.split('|'); const b=listSnap(k,f); list(k,f).push({id:uid()}); saveList(k,f,b); rerender(); }
    else if(a.dataset.del){ const [k,f,i]=a.dataset.del.split('|'); const b=listSnap(k,f); list(k,f).splice(+i,1); saveList(k,f,b); rerender(); }
    else if(a.dataset.set){ const [k,f,raw]=a.dataset.set.split('|'); const v=/^-?\d+$/.test(raw)?+raw:raw==='true'?true:raw==='false'?false:raw; setPath(doc(k),f,v); saveField(k,f,v); if(APP.onSet) APP.onSet(k,f,v); rerender(); }
    else if(a.dataset.push){ const [k,f]=a.dataset.push.split('|'); const b=listSnap(k,f); list(k,f).push({id:uid()}); saveList(k,f,b); if(!a.dataset.ui) rerender(); }
    if(a.dataset.ui){ const [k,v]=a.dataset.ui.split('|'); UI[k]=v; rerender(); }
  });
  document.addEventListener('keydown',e=>{ const kz=e.key.toLowerCase(); if((e.metaKey||e.ctrlKey)&&(kz==='z'||kz==='y')){ const a=document.activeElement; if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA')) return; e.preventDefault(); if(kz==='y'||e.shiftKey) redo(); else undo(); } });
  addEventListener('hashchange',()=>{ document.body.classList.remove('calm'); render(); sheet.scrollTop=0; window.scrollTo(0,0); });
  addEventListener('resize',()=>fitPrev());
  /* + menu */
  const ab=document.getElementById('addBtn'), am=document.getElementById('addMenu');
  if(ab) ab.addEventListener('click',e=>{ e.stopPropagation(); am.innerHTML=APP.menu?APP.menu():''; am.hidden=!am.hidden; ab.setAttribute('aria-expanded',String(!am.hidden)); });
  document.addEventListener('click',e=>{ if(am&&!am.hidden&&!e.target.closest('#addMenu')){ am.hidden=true; ab.setAttribute('aria-expanded','false'); } });
}
function start(app){
  APP=app; PREFIX=app.prefix||'llp:'; DEFAULTS=app.defaults||{}; adapter=app.adapter||localAdapter;
  sheet=document.getElementById('sheet');
  try{ const t=localStorage.getItem(PREFIX+'tone'); if(t) document.documentElement.dataset.tone=t; }catch(e){}
  adapter.load(); if(app.seed) app.seed();
  wire(); render(); updUndo(); status(adapter.name==='local'?'Saved in this browser':'All changes saved');
}

window.LLP={MONTHS,MS,DAYS,RAINBOW,TONES,esc,num,pad,uid,clamp01,docs,doc,set,getPath,setPath,list,listSnap,saveField,saveList,status,
  inp,area,chk,sel,nav,page,tbl,fmtMoney,money,donut,ring,jarSvg,toast,confetti,applyTone,toneSwatch,bMini,bPreview,UI,start,rerender,render,isPhone,localAdapter};
})();
