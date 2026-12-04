const {chromium}=require('playwright'),fs=require('fs');const FS='/home/claude/llp-planner/pdf/node_modules/@fontsource/';
const html=fs.readFileSync(__dirname+'/../audit/app151.html','utf8');const OUT=__dirname+'/shots/';
const css=`@font-face{font-family:'Forum';src:url(https://fonts.gstatic.com/l/forum.woff2)}${[400,500,600,700].map(w=>`@font-face{font-family:'Figtree';font-weight:${w};src:url(https://fonts.gstatic.com/l/fig${w}.woff2)}`).join('')}@font-face{font-family:'Figtree';font-style:italic;src:url(https://fonts.gstatic.com/l/figi.woff2)}@font-face{font-family:'Dancing Script';src:url(https://fonts.gstatic.com/l/dance.woff2)}`;
const ff={forum:FS+'forum/files/forum-latin-400-normal.woff2',figi:FS+'figtree/files/figtree-latin-400-italic.woff2',dance:FS+'dancing-script/files/dancing-script-latin-400-normal.woff2'};[400,500,600,700].forEach(w=>ff['fig'+w]=FS+`figtree/files/figtree-latin-${w}-normal.woff2`);
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:2});
await ctx.addInitScript(()=>{const D=Date,fix=new D('2026-12-04T10:15:00').getTime(),off=fix-D.now();window.Date=class extends D{constructor(...a){super(...(a.length?a:[D.now()+off]))}static now(){return D.now()+off}};});
const p=await ctx.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.route(/fonts\.googleapis\.com/,r=>r.fulfill({status:200,contentType:'text/css',body:css}));
await p.route(/fonts\.gstatic\.com\/l\//,r=>{const k=r.request().url().split('/l/')[1].replace('.woff2','');r.fulfill({status:200,contentType:'font/woff2',body:fs.readFileSync(ff[k])});});
await p.route(/jsdelivr|supabase|trial_events/,r=>r.fulfill({status:200,contentType:'text/javascript',body:''}));
await p.route('https://app.liveloveplanners.com/**',r=>{const u=new URL(r.request().url());if(u.pathname.startsWith('/sample/')||u.pathname.startsWith('/stickers/'))return r.fulfill({status:200,body:fs.readFileSync('/home/claude/llp-planner/app'+u.pathname)});r.fulfill({status:200,contentType:'text/html',body:html})});
await p.goto('https://app.liveloveplanners.com/?demo&sample#day-20261204');await p.waitForTimeout(1500);
const set=v=>p.evaluate(v=>{const x=document.createElement('button');x.dataset.set=v;x.hidden=true;document.body.appendChild(x);x.click();x.remove();},v);
await set('settings|tone|rainbow');
const cov=fs.readFileSync(__dirname+'/cover.txt','utf8');
for(const v of ['tpl-reading|books.0.id|b1','tpl-reading|books.0.title|The Little Bookshop','tpl-reading|books.0.author|Jo Hartley','tpl-reading|books.0.prog|62']) await set(v);
await p.evaluate(c=>{const x=document.createElement('button');x.dataset.set='tpl-reading-cover-b1|src|'+c;x.hidden=true;document.body.appendChild(x);x.click();x.remove();},cov);
await p.waitForTimeout(500);
await p.click('button[title*="ticker" i], [aria-label*="ticker" i]');await p.waitForTimeout(400);await p.click('[data-sttab="widgets"]');await p.waitForTimeout(300);
const idx=[];for(const id of ['w:reading','w:grateful','w:priorities']){await p.click(`#sttray [data-stadd="${id}"]`);await p.waitForTimeout(300);idx.push(await p.evaluate(()=>{const e=[...document.querySelectorAll('.stlayer .stk')].pop();return e.dataset.sti;}));}
console.log(idx);
const [ri,gi,pi]=idx;
for(const v of [`${gi}|d.g0|Sunshine on the school run`,`${gi}|d.g1|Coffee with Sophie`,`${gi}|d.g2|A cosy night in`,`${pi}|d.p1|Finish the client proposal`,`${pi}|d.p2|Book the dentist`,`${pi}|d.p3|30 minute walk`,`${pi}|d.c1|true`]) {const [i,f,val]=v.split('|');await set(`stickers|list.${i}.${f}|${val}`);}
await p.click('[data-stdone]');await p.waitForTimeout(400);
// widget element shots
for(const [n,i] of [['w-reading',ri],['w-grateful',gi],['w-priorities',pi]]){ for(const j of idx) await set(`stickers|list.${j}.pg|${j===i?'#day-20261204':'x'}`); await set(`stickers|list.${i}.x|30`);await set(`stickers|list.${i}.y|40`);await set(`stickers|list.${i}.w|22`); await p.evaluate(()=>location.hash='#day-20261203');await p.waitForTimeout(200);await p.evaluate(()=>location.hash='#day-20261204');await p.waitForTimeout(700); const e=await p.$(`.stlayer .stk[data-sti="${i}"] .wg`);await e.screenshot({path:OUT+n+'.png'});}
await set(`stickers|list.${ri}.pg|#day-20261204`);
// day with reading widget in notes box
await set(`stickers|list.${gi}.pg|x`);await set(`stickers|list.${pi}.pg|x`);
const nb=await p.evaluate(()=>{const h=[...document.querySelectorAll('#sheet .lbl,#sheet h3,#sheet p')].find(e=>e.textContent.trim()==='Notes');const r=h.closest('.blk')?.getBoundingClientRect()||h.getBoundingClientRect();const s=document.getElementById('sheet').getBoundingClientRect();return [r.x,r.y,r.width,r.height,s.x,s.y,s.width,s.height];});console.log(nb);
await set(`stickers|list.${ri}.x|${((nb[0]+nb[2]/2-nb[4])/nb[6]*100).toFixed(2)}`);await set(`stickers|list.${ri}.y|${((nb[1]+nb[3]/2+8-nb[5])/nb[7]*100).toFixed(2)}`);await set(`stickers|list.${ri}.w|14.5`);
await p.evaluate(()=>location.hash='#day-20261203');await p.waitForTimeout(300);await p.evaluate(()=>location.hash='#day-20261204');await p.waitForTimeout(900);
await p.evaluate(()=>{[...document.querySelectorAll('body *')].filter(e=>e.children.length<=2&&/^Preview with sample/.test((e.innerText||'').trim())).forEach(e=>e.style.visibility='hidden');});
await p.screenshot({path:OUT+'laptop-day-read.png'});
// templates + add button boxes
await p.evaluate(()=>location.hash='#templates');await p.waitForTimeout(900);await p.screenshot({path:OUT+'laptop-templates.png'});
console.log('tpl', await p.evaluate(()=>[...document.querySelectorAll('#sheet *')].filter(e=>/Finance|Health & fitness|Savings goals/.test(e.textContent)&&e.children.length<2).slice(0,6).map(e=>{const r=e.getBoundingClientRect();return e.textContent.trim().slice(0,20)+' '+[r.x,r.y,r.width,r.height].map(Math.round)})));
await p.evaluate(()=>location.hash='#tpl-goalplan');await p.waitForTimeout(900);await p.screenshot({path:OUT+'laptop-goal-add.png'});
console.log('add',await p.evaluate(()=>{const e=[...document.querySelectorAll('button,a')].find(x=>/Add a copy/.test(x.textContent));const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)}));
await b.close();})();
