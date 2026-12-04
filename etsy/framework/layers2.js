const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1250,height:1000},deviceScaleFactor:2});const out={};
for(const f of process.argv.slice(2)){await p.goto('file://'+__dirname+'/'+f+'.html');await p.waitForTimeout(900);
 // 1. text items + hide text
 const texts=await p.evaluate(()=>{const R=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){ const t=n.nodeValue.replace(/\s+/g,' ').trim(); if(!t) continue; const el=n.parentElement; if(el.closest('svg')) continue;
   const only=[...el.childNodes].filter(x=>x.nodeType===3?x.nodeValue.trim():true).length===1; const rg=document.createRange(); rg.selectNodeContents(n); const r=only?el.getBoundingClientRect():rg.getBoundingClientRect(); const cs=getComputedStyle(el);
   const grad=cs.backgroundClip==='text'||cs.webkitBackgroundClip==='text';
   R.push({t,x:r.left,y:r.top,w:r.width,h:r.height,lines:rg.getClientRects().length,ff:cs.fontFamily,fs:parseFloat(cs.fontSize),fw:+cs.fontWeight||400,it:cs.fontStyle==='italic',col:grad?'#e0789a':cs.color,al:cs.textAlign,tt:cs.textTransform,lh:parseFloat(cs.lineHeight)||0});
   el.style.setProperty('color','transparent','important'); el.style.setProperty('-webkit-text-fill-color','transparent','important'); }
  return R;});
 // 2. layer list: body children except text-only ones; li icons separately
 const layers=await p.evaluate(()=>{ const L=[]; let id=0; const tag=(el)=>{ el.dataset.lyr=++id; const r=el.getBoundingClientRect(); L.push({id,x:r.left,y:r.top,w:r.width,h:r.height}); };
  [...document.body.children].forEach(el=>{ if(el.matches('.wash,h1,.sub,style,script')) return; if(el.tagName==='UL'){ el.querySelectorAll('li').forEach(li=>{ const i=li.querySelector('i'); if(i) tag(i); }); const r=el.getBoundingClientRect(); return; }
    if(el.matches('.grid,.how,.chips,.foot,.bar')&&el.children.length>1&&!el.matches('.how')){ [...el.children].forEach(tag); return; } tag(el); });
  return L; });
 // background
 await p.evaluate(()=>{ document.querySelectorAll('body > *').forEach(e=>{ if(!e.matches('.wash')) e.style.visibility='hidden'; }); });
 await p.screenshot({path:__dirname+`/canva/${f}-bg.jpg`,type:'jpeg',quality:88});
 await p.evaluate(()=>{ document.querySelectorAll('body > *').forEach(e=>e.style.visibility=''); document.body.style.background='transparent'; document.querySelector('.wash')&&(document.querySelector('.wash').style.display='none'); });
 for(const L of layers){ await p.evaluate(id=>{ document.querySelectorAll('body *').forEach(e=>e.style.visibility=''); document.querySelectorAll('[data-lyr]').forEach(e=>e.style.visibility=e.dataset.lyr==id?'visible':'hidden'); document.querySelectorAll('body > *').forEach(e=>{ if(!e.querySelector(`[data-lyr="${id}"]`)&&e.dataset.lyr!=id) e.style.visibility='hidden'; else if(!e.dataset.lyr) e.style.visibility='hidden'; }); const t=document.querySelector(`[data-lyr="${id}"]`); t.style.visibility='visible'; t.querySelectorAll('*').forEach(c=>{ if(!c.dataset.lyr) c.style.visibility='visible'; }); },L.id);
   const pad=40, x=Math.max(0,L.x-pad), y=Math.max(0,L.y-pad), w=Math.min(1250-x,L.w+pad*2), h=Math.min(1000-y,L.h+pad*2); L.cx=x;L.cy=y;L.cw=w;L.ch=h;
   await p.screenshot({path:__dirname+`/canva/${f}-L${L.id}.png`,clip:{x,y,width:w,height:h},omitBackground:true}); }
 await p.evaluate(()=>document.querySelectorAll('*').forEach(e=>e.style.visibility=''));
 out[f]={texts,layers};}
fs.writeFileSync(__dirname+'/canva/layers2.json',JSON.stringify(out));await b.close();})();
