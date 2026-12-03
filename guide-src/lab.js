const {chromium}=require('playwright'),fs=require('fs');const FS='/home/claude/llp-planner/pdf/node_modules/@fontsource/';
const html=fs.readFileSync(__dirname+'/app121.html','utf8');
const css=`@font-face{font-family:'Forum';src:url(https://fonts.gstatic.com/l/forum.woff2)}${[400,500,600,700].map(w=>`@font-face{font-family:'Figtree';font-weight:${w};src:url(https://fonts.gstatic.com/l/fig${w}.woff2)}`).join('')}@font-face{font-family:'Figtree';font-style:italic;src:url(https://fonts.gstatic.com/l/figi.woff2)}@font-face{font-family:'Dancing Script';src:url(https://fonts.gstatic.com/l/dance.woff2)}`;
const ff={forum:FS+'forum/files/forum-latin-400-normal.woff2',figi:FS+'figtree/files/figtree-latin-400-italic.woff2',dance:FS+'dancing-script/files/dancing-script-latin-400-normal.woff2'};[400,500,600,700].forEach(w=>ff['fig'+w]=FS+`figtree/files/figtree-latin-${w}-normal.woff2`);
const routes=Object.fromEntries(JSON.parse(fs.readFileSync(__dirname+'/routes.json','utf8')));
const feats=JSON.parse(fs.readFileSync(__dirname+'/feats.json','utf8'));
const hints=JSON.parse(fs.readFileSync(__dirname+'/hints.json','utf8'));
const OPEN={'affirm':['#tpl-affirm','New script'],'meetings':['#tpl-meetings','New meeting'],'recipes-open':['#recipes','New recipe'],'recurring-open':['#recurring','Add a recurring task'],};
const only=process.argv[2]?process.argv[2].split(','):null;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:860},deviceScaleFactor:2});
await p.route(/fonts\.googleapis\.com/,r=>r.fulfill({status:200,contentType:'text/css',body:css}));
await p.route(/fonts\.gstatic\.com\/l\//,r=>{const k=r.request().url().split('/l/')[1].replace('.woff2','');r.fulfill({status:200,contentType:'font/woff2',body:fs.readFileSync(ff[k])});});
await p.route(/jsdelivr|supabase|trial_events/,r=>r.fulfill({status:200,contentType:'text/javascript',body:''}));
await p.route('https://app.liveloveplanners.com/**',r=>r.fulfill({status:200,contentType:'text/html',body:html}));
await p.goto('https://app.liveloveplanners.com/?demo&sample#dashboard');await p.waitForTimeout(2500);
const report={};
for(const [slug,labels] of feats){ if(only&&!only.includes(slug)) continue;
 const [hash,btn]=OPEN[slug]||[routes[slug],null];
 await p.evaluate(h=>{location.hash='#blank';location.hash=h},hash);await p.waitForTimeout(900);
 if(slug==='brain'){await p.fill('#brainin','Book the dentist');await p.press('#brainin','Enter');await p.waitForTimeout(500);}
 if(btn){try{await p.getByText(btn).first().click({timeout:2000});}catch(e){} await p.waitForTimeout(700);}
 const H=(hints[slug]||[]);
 const res=await p.evaluate(({labels,H})=>{
  document.querySelectorAll('.lblx').forEach(x=>x.remove());
  const root=document.getElementById('sheet')||document.body;
  const vis=e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(e).visibility!=='hidden'};
  const all=[...root.querySelectorAll('*')].filter(e=>!e.closest('.tabs,.mtabs,#mtabs,.top,.banner .nav')&&vis(e));
  const norm=t=>(t||'').replace(/\s+/g,' ').trim().toLowerCase().replace(/^[+★♥]\s*/,'');
  const find=h=>{ if(h.startsWith('css:')){const e=root.querySelector(h.slice(4));return e&&vis(e)?e:null;}
    const q=norm(h); let c=all.filter(e=>{const ph=norm(e.getAttribute('placeholder')||e.getAttribute('aria-label')||'');if(ph&&ph.includes(q))return true;const own=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ');const t=norm(own)||(e.children.length<=1?norm(e.innerText):'');return t&&(t===q||t.startsWith(q));});
    const ex=e=>{const ph=norm(e.getAttribute('placeholder')||e.getAttribute('aria-label')||'');const own=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ');const t=norm(own)||(e.children.length<=1?norm(e.innerText):'');return (t===q||ph===q)?0:1};c.sort((a,b)=>{const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();return ex(a)-ex(b)||ra.top-rb.top||ra.left-rb.left});return c[0]||null;};
  const out=[];const boxes=[];
  labels.forEach((l,i)=>{const h=(H[i]&&H[i]!=='')?H[i]:l.replace(/^\+ /,'').replace(/ and ×$/,'').replace(/\?$/,'');const e=h==='-'?null:find(h);
   if(!e){out.push([i+1,l,h,null]);return;}
   const r=e.getBoundingClientRect();boxes.push(r);out.push([i+1,l,h,[r.left,r.top,r.width,r.height]]);
   const o=document.createElement('div');o.className='lblx';o.style.cssText=`position:fixed;left:${r.left-4}px;top:${r.top-3}px;width:${r.width+8}px;height:${r.height+6}px;border:2px solid #d9718f;border-radius:8px;z-index:99998;pointer-events:none;box-shadow:0 0 0 3px rgba(255,255,255,.7)`;
   const n=document.createElement('div');n.className='lblx';n.textContent=i+1;n.style.cssText=`position:fixed;left:${Math.max(2,r.left-17)}px;top:${Math.max(2,r.top-15)}px;width:26px;height:26px;border-radius:50%;background:#d9718f;color:#fff;font:700 14px/26px Figtree,sans-serif;text-align:center;z-index:99999;border:2px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.25)`;
   document.body.append(o,n);});
  const s=root.getBoundingClientRect(); const bottom=Math.max(...boxes.map(r=>Math.min(r.bottom,r.top+300)),s.top+300);
  return {out,clip:{x:Math.max(0,s.left-4),y:Math.max(0,s.top+2),w:s.width+8,h:Math.min(860,bottom+40)-(s.top+2)}};},{labels,H});
 report[slug]=res.out.filter(x=>!x[3]||x[3][1]>835||x[3][1]<0).map(x=>x[0]+':'+x[1]+(x[3]?' OFF '+Math.round(x[3][1]):' ['+x[2]+']'));
 const c=res.clip; await p.screenshot({path:`${__dirname}/lab/${slug}.png`,clip:{x:c.x,y:c.y,width:Math.min(c.w,1180-c.x),height:Math.max(260,c.h)}});
}
fs.writeFileSync(__dirname+'/miss.json',JSON.stringify(report,null,1));
for(const [k,v] of Object.entries(report)) if(v.length) console.log(k,'MISSING',v.join(' | '));
await b.close();})();
