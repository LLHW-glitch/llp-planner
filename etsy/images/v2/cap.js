const {chromium}=require('playwright'),fs=require('fs');const FS='/home/claude/llp-planner/pdf/node_modules/@fontsource/';
const html=fs.readFileSync(__dirname+'/../audit/app151.html','utf8');const OUT=__dirname+'/shots/';
const css=`@font-face{font-family:'Forum';src:url(https://fonts.gstatic.com/l/forum.woff2)}${[400,500,600,700].map(w=>`@font-face{font-family:'Figtree';font-weight:${w};src:url(https://fonts.gstatic.com/l/fig${w}.woff2)}`).join('')}@font-face{font-family:'Figtree';font-style:italic;src:url(https://fonts.gstatic.com/l/figi.woff2)}@font-face{font-family:'Dancing Script';src:url(https://fonts.gstatic.com/l/dance.woff2)}`;
const ff={forum:FS+'forum/files/forum-latin-400-normal.woff2',figi:FS+'figtree/files/figtree-latin-400-italic.woff2',dance:FS+'dancing-script/files/dancing-script-latin-400-normal.woff2'};[400,500,600,700].forEach(w=>ff['fig'+w]=FS+`figtree/files/figtree-latin-${w}-normal.woff2`);
const only=process.argv.slice(2);
(async()=>{const b=await chromium.launch();
const L=[1440,900,2],P=[390,844,3],I=[1180,820,2];
const shots=[['laptop-day',L,'#day-20261204'],['phone-day',P,'#day-20261204'],['laptop-week',L,'#week-20261130'],['laptop-wsched',L,'#wsched-20261130'],['phone-week',P,'#week-20261130'],
 ['laptop-month',L,'#month-0'],['ipad-month',I,'#month-0'],['laptop-vision',L,'#vision-0'],['laptop-habits',L,'#habits-0'],['laptop-goal',L,'#tpl-goalplan','goal'],['phone-goal',P,'#tpl-goalplan','goal'],
 ['laptop-money',L,'#money-0'],['phone-money',P,'#money-0'],['laptop-meals',L,'#meals-20261130'],['laptop-workout',L,'#workout-0','wo'],['laptop-wellness',L,'#wellness'],['laptop-templates',L,'#templates'],
 ['laptop-dark',L,'#dashboard','dark'],['phone-dark',P,'#day-20261204','dark'],['laptop-dash',L,'#dashboard'],['phone-dash',P,'#dashboard'],['laptop-stickers',L,'#week-20261130','stk'],['t-blush',L,'#month-0','tone:blush'],['t-sky',L,'#month-0','tone:sky'],['t-breeze',L,'#month-0','tone:breeze'],['t-linen',L,'#month-0','tone:linen'],['t-orchid',L,'#month-0','tone:orchid'],['phone-dash2',P,'#dashboard']];
for(const [n,[w,h,s],hash,extra] of shots){ if(only.length&&!only.includes(n)) continue;
const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:s,hasTouch:w<500,isMobile:w<500});
await ctx.addInitScript(()=>{const D=Date,fix=new D('2026-12-04T10:15:00').getTime(),off=fix-D.now();window.Date=class extends D{constructor(...a){super(...(a.length?a:[D.now()+off]))}static now(){return D.now()+off}};});
const p=await ctx.newPage();p.on('pageerror',e=>console.log('ERR',n,e.message));
await p.route(/fonts\.googleapis\.com/,r=>r.fulfill({status:200,contentType:'text/css',body:css}));
await p.route(/fonts\.gstatic\.com\/l\//,r=>{const k=r.request().url().split('/l/')[1].replace('.woff2','');r.fulfill({status:200,contentType:'font/woff2',body:fs.readFileSync(ff[k])});});
await p.route(/jsdelivr|supabase|trial_events/,r=>r.fulfill({status:200,contentType:'text/javascript',body:''}));
await p.route('https://app.liveloveplanners.com/**',r=>{const u=new URL(r.request().url());if(u.pathname.startsWith('/sample/')||u.pathname.startsWith('/stickers/'))return r.fulfill({status:200,contentType:u.pathname.endsWith('.webp')?'image/webp':u.pathname.endsWith('.png')?'image/png':'image/jpeg',body:fs.readFileSync('/home/claude/llp-planner/app'+u.pathname)});r.fulfill({status:200,contentType:'text/html',body:html})});
await p.goto('https://app.liveloveplanners.com/?demo&sample#dashboard');await p.waitForTimeout(1500);
const set=v=>p.evaluate(v=>{const x=document.createElement('button');x.dataset.set=v;x.hidden=true;document.body.appendChild(x);x.click();x.remove();},v);
await set('settings|tone|'+(extra==='dark'?'afterdark':extra&&extra.startsWith('tone:')?extra.slice(5):'rainbow'));
await p.evaluate(h=>location.hash=h,hash);await p.waitForTimeout(1000);
if(extra==='goal'){const k=await p.evaluate(()=>document.querySelector('[data-f="items.0.goal"]').dataset.k);
 for(const v of ['items.0.goal|Run my first 10k','items.0.by|Mar 29','items.0.steps.0.t|Buy running shoes','items.0.steps.0.c|true','items.0.steps.0.d|Nov 20','items.0.steps.1.t|Run 3k without stopping','items.0.steps.1.c|true','items.0.steps.1.d|Dec 1','items.0.steps.2.t|Run 5k','items.0.steps.2.d|Jan 10','items.0.steps.3.t|Run 8k','items.0.steps.3.d|Feb 21','items.0.steps.4.t|Race day 10k','items.0.steps.4.d|Mar 29','items.0.reward|New running watch','items.0.why|To prove to myself I can, and feel strong for the kids.','items.0.habits.0.t|Run 3 times a week','items.0.habits.1.t|Stretch every night','items.0.block|Dark evenings, so run at lunchtime on Tuesdays and Thursdays','items.0.notes|1 Dec: 3k done! Legs hurt but I didn\'t stop.']) await set(k+'|'+v);
 await p.evaluate(()=>location.hash='#templates');await p.waitForTimeout(300);await p.evaluate(()=>location.hash='#tpl-goalplan');await p.waitForTimeout(900);}
if(extra==='wo'){for(const [i,a,d,m] of [[0,'Gym class','Dec 1','45'],[1,'Run 5k','Dec 2','32'],[2,'Yoga','Dec 3','30'],[3,'Long walk','Dec 4','60']]){await set(`workout0|log.${i}.act|${a}`);await set(`workout0|log.${i}.date|${d}`);await set(`workout0|log.${i}.mins|${m}`);} await p.evaluate(()=>location.hash='#dashboard');await p.waitForTimeout(300);await p.evaluate(h=>location.hash=h,hash);await p.waitForTimeout(900);}
await p.evaluate(()=>{document.querySelectorAll('.gnote').forEach(e=>e.remove());[...document.querySelectorAll('body *')].filter(e=>e.children.length<=2&&/^Preview with sample/.test((e.innerText||'').trim())).forEach(e=>e.style.visibility='hidden');scrollTo(0,0);});
await p.waitForTimeout(500);await p.screenshot({path:OUT+n+'.png'});await ctx.close();}
await b.close();})();
