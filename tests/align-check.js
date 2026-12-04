const {chromium,devices}=require('playwright'),fs=require('fs');const html=fs.readFileSync(__dirname+'/../audit/app157.html','utf8');
const ids=process.argv.slice(2);
(async()=>{const b=await chromium.launch();
for(const [dn,opt] of [['desk',{viewport:{width:1440,height:900}}],['tab',{viewport:{width:820,height:1180}}],['phone',{...devices['iPhone 13']}]]){
 const ctx=await b.newContext(opt);const p=await ctx.newPage();
 await p.route(/jsdelivr|supabase|trial_events|googleapis|gstatic/,r=>r.fulfill({status:200,body:''}));
 await p.route('https://app.liveloveplanners.com/**',r=>r.fulfill({status:200,contentType:'text/html',body:html}));
 await p.goto('https://app.liveloveplanners.com/?demo#templates');await p.waitForTimeout(1000);
 for(const id of ids){ await p.evaluate(h=>location.hash=h,(id[0]==='#'?id:'#tpl-'+id));await p.waitForTimeout(200);
  const r=await p.evaluate(()=>{ const out=[];
   // CSS grids: header cells vs body cells in the same column
   document.querySelectorAll('#sheet *').forEach(g=>{ const cs=getComputedStyle(g); if(cs.display!=='grid') return; const cols=cs.gridTemplateColumns.split(' ').length; if(cols<5) return;
     const kids=[...g.children].filter(c=>c.offsetParent); if(kids.length<cols*2) return;
     for(let c=0;c<cols;c++){ const col=kids.filter((_,i)=>i%cols===c).map(e=>{const r=e.getBoundingClientRect();return r.left+r.width/2}); const d=Math.max(...col)-Math.min(...col); if(d>6){ out.push((g.className||'grid')+' col'+c+' off '+Math.round(d)); break; } } });
   // tables: th vs first td
   document.querySelectorAll('#sheet table').forEach(t=>{ const th=[...t.rows[0].cells], td=t.rows[1]?[...t.rows[1].cells]:[]; th.forEach((h,i)=>{ if(!td[i]) return; const a=h.getBoundingClientRect(),c=td[i].getBoundingClientRect(); if(Math.abs(a.left-c.left)>2) out.push('table col'+i); }); });
   return out; });
  if(r.length) console.log(dn,id,r.slice(0,4)); }
 await ctx.close(); }
await b.close();})();
