const {chromium}=require('playwright'),fs=require('fs');const FS='/home/claude/llp-planner/pdf/node_modules/@fontsource/';
const html=fs.readFileSync(__dirname+'/../pguide/app122.html','utf8');
const css=`@font-face{font-family:'Forum';src:url(https://fonts.gstatic.com/l/forum.woff2)}${[400,500,600,700].map(w=>`@font-face{font-family:'Figtree';font-weight:${w};src:url(https://fonts.gstatic.com/l/fig${w}.woff2)}`).join('')}@font-face{font-family:'Figtree';font-style:italic;src:url(https://fonts.gstatic.com/l/figi.woff2)}@font-face{font-family:'Dancing Script';src:url(https://fonts.gstatic.com/l/dance.woff2)}`;
const ff={forum:FS+'forum/files/forum-latin-400-normal.woff2',figi:FS+'figtree/files/figtree-latin-400-italic.woff2',dance:FS+'dancing-script/files/dancing-script-latin-400-normal.woff2'};[400,500,600,700].forEach(w=>ff['fig'+w]=FS+`figtree/files/figtree-latin-${w}-normal.woff2`);

(async()=>{const b=await chromium.launch();
const shots=[['laptop-dash',1440,900,2,'#dashboard'],['laptop-month',1440,900,2,'#month-0'],['laptop-day',1440,900,2,'#day-20261203'],['phone-day',390,844,3,'#day-20261203'],['phone-dash',390,844,3,'#dashboard'],['ipad-month',1180,820,2,'#month-0'],['laptop-money',1440,900,2,'#money-1'],['laptop-week',1440,900,2,'#week-20270104'],['laptop-tpl',1440,900,2,'#templates'],['laptop-habits',1440,900,2,'#habits-1']];
for(const [n,w,h,s,hash] of shots){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:s});
await p.route(/fonts\.googleapis\.com/,r=>r.fulfill({status:200,contentType:'text/css',body:css}));
await p.route(/fonts\.gstatic\.com\/l\//,r=>{const k=r.request().url().split('/l/')[1].replace('.woff2','');r.fulfill({status:200,contentType:'font/woff2',body:fs.readFileSync(ff[k])});});
await p.route(/jsdelivr|supabase|trial_events/,r=>r.fulfill({status:200,contentType:'text/javascript',body:''}));
await p.route('https://app.liveloveplanners.com/**',r=>r.fulfill({status:200,contentType:'text/html',body:html}));
await p.goto('https://app.liveloveplanners.com/?demo&sample#dashboard');await p.waitForTimeout(2000);
const errs=[];p.on('pageerror',e=>console.log('ERR',e.message));await p.evaluate(()=>{const x=document.createElement('button');x.dataset.set='settings|tone|rainbow';document.body.appendChild(x);x.click();x.remove();});
await p.evaluate(h=>location.hash=h,hash);await p.waitForTimeout(1500);
await p.evaluate(()=>{document.querySelectorAll('.gnote').forEach(e=>e.remove());[...document.querySelectorAll('body *')].filter(e=>e.children.length<=2&&/^Preview with sample/.test((e.innerText||'').trim())).forEach(e=>e.style.visibility='hidden');});await p.waitForTimeout(300);
await p.screenshot({path:`${__dirname}/${n}.png`});await p.close();}
await b.close();})();