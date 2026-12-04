const {chromium}=require('playwright'),fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8'), OUT=process.argv[3]||__dirname+'/vid';
const W=1440,H=900;
(async()=>{
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:W,height:H},recordVideo:{dir:OUT,size:{width:W,height:H}}});
await ctx.addInitScript(()=>{
  const D=Date, fix=new D('2026-12-04T10:15:00').getTime(), off=fix-D.now();
  window.Date=class extends D{constructor(...a){super(...(a.length?a:[D.now()+off]))} static now(){return D.now()+off}};
  setInterval(()=>{ document.querySelectorAll('body *').forEach(e=>{ if(e.children.length<3&&/^\s*Preview: nothing is saved/.test(e.textContent||'')) e.style.visibility='hidden'; }); },200);
  addEventListener('DOMContentLoaded',()=>{ const c=document.createElement('div'); c.id='fakecur'; c.style.cssText='position:fixed;z-index:2147483647;left:-40px;top:-40px;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:rgba(224,120,154,.35);border:2px solid #e0789a;pointer-events:none;transition:transform .12s'; document.body.appendChild(c);
    addEventListener('mousemove',e=>{c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';},true);
    addEventListener('mousedown',()=>c.style.transform='scale(.7)',true); addEventListener('mouseup',()=>c.style.transform='',true); });
});
const p=await ctx.newPage(); const T0=Date.now(); p.on('pageerror',e=>console.log('ERR',e.message));
await p.route(/jsdelivr|supabase|trial_events|googleapis|gstatic/,r=>r.fulfill({status:200,body:''}));
await p.route('https://app.liveloveplanners.com/**',r=>{const u=new URL(r.request().url());if(u.pathname.startsWith('/sample/')||u.pathname.startsWith('/stickers/'))return r.fulfill({status:200,contentType:u.pathname.endsWith('.webp')?'image/webp':u.pathname.endsWith('.png')?'image/png':'image/jpeg',body:fs.readFileSync('/home/claude/llp-planner/app'+u.pathname)});r.fulfill({status:200,contentType:'text/html',body:html})});
const w=ms=>p.waitForTimeout(ms);
let mx=W/2,my=H/2;
const move=async(x,y,steps=18)=>{await p.mouse.move(x,y,{steps});mx=x;my=y;};
const at=async(sel,i=0)=>{const all=await p.$$(sel);const els=[];for(const x of all) if(await x.isVisible()) els.push(x);const e=els[i];if(!e)throw new Error('missing '+sel);await e.scrollIntoViewIfNeeded();const bb=await e.boundingBox();return bb;};
const clickEl=async(sel,i=0,dx=.5,dy=.5)=>{const bb=await at(sel,i);await move(bb.x+bb.width*dx,bb.y+bb.height*dy);await w(120);await p.mouse.down();await p.mouse.up();await w(250);};
const typeIn=async(sel,txt,i=0)=>{await clickEl(sel,i,.15);await p.keyboard.type(txt,{delay:38});await w(250);};
const set=async v=>{await p.evaluate(v=>{const x=document.createElement('button');x.dataset.set=v;x.hidden=true;document.getElementById('sheet').appendChild(x);x.click();x.remove();},v);};
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await w(900);};
const pickDate=async(sel,day)=>{await clickEl(sel);await w(350);const d=await p.$$('.dp button');let t=null;for(const x of d){if((await x.innerText()).trim()===String(day)&&await x.isVisible()){t=x;break;}}if(t){const bb=await t.boundingBox();await move(bb.x+bb.width/2,bb.y+bb.height/2,12);await p.mouse.down();await p.mouse.up();}await w(350);};

await p.goto('https://app.liveloveplanners.com/?demo#dashboard');await w(800);
// quiet setup: name, colour
for(const v of ['settings|name|Chrissy','settings|tone|rainbow','settings|built|true','settings|reminders|true','settings|mood|true']) await set(v);
await go('money-0'); for(const v of ['bills.0.name|Rent','bills.0.due|Dec 1','bills.0.amt|950','bills.1.name|Car insurance','bills.1.due|Dec 15','bills.1.amt|48','bills.2.name|Phone','bills.2.due|Dec 20','bills.2.amt|22']) await set('money0|'+v);
await go('workout-0'); const wo0=[[4,'Gym class'],[11,'Run 5k'],[20,'Yoga'],[27,'Long walk']]; for(let i=0;i<wo0.length;i++){ await set(`workout0|log.${i}.act|${wo0[i][1]}`); await set(`workout0|log.${i}.date|Dec ${wo0[i][0]}`); }
await go('dashboard'); await w(1500); const CUT=(Date.now()-T0)/1000; fs.writeFileSync(__dirname+'/cut.txt',String(CUT));
await go('dashboard'); await move(700,420,1); await w(1500);

// ---- MONTH: focus, priorities, goals, dates
await clickEl('a[href="#month-0"]').catch(()=>{}); await w(900);
await go('month-0');
await typeIn('[data-f="focus"]','Slow, cosy and organised. Launch the 2027 planner and enjoy Christmas with the kids.');
await typeIn('[data-f="pri.0.t"]','Launch my 2027 online planner');
await typeIn('[data-f="pri.1.t"]','Christmas presents bought & wrapped');
await typeIn('[data-f="pri.2.t"]','Plan January content');
await typeIn('[data-f="goals.0.t"]','Save £300 for January');
await typeIn('[data-f="goals.1.t"]','Gym 3 times a week');
await typeIn('[data-f="dates.0.t"]','Nativity play');await pickDate('[data-f="dates.0.d"]',11);
await typeIn('[data-f="dates.1.t"]','Christmas Day');await pickDate('[data-f="dates.1.d"]',25);
await typeIn('[data-f="dates.2.t"]','New Year\'s Eve party');await pickDate('[data-f="dates.2.d"]',31);
// quietly fill the rest of the month (bills, workouts, schedules, reminders)
const days={1:[['0900','School run'],['1100','Etsy listing photos']],2:[['1000','Client call'],['1800','Gym class']],3:[['0900','Write blog post'],['1500','Pick up kids']],7:[['0900','Planner launch prep'],['1800','Gym class']],8:[['1000','Dentist'],['1400','Wrap presents']],9:[['1100','Coffee with Sophie'],['1900','Christmas lights trip']],10:[['0900','Pinterest batch'],['1600','Swimming lessons']],14:[['1000','Launch day!'],['1500','Answer customer emails']],15:[['1200','Lunch with Mum']],16:[['1800','Gym class'],['2000','Movie night']],17:[['1000','Office party']],18:[['1400','Break up for Christmas']],21:[['1000','Grocery run'],['1500','Wrap presents']],22:[['1100','Cinema with the kids']],23:[['1000','Christmas baking']],24:[['1500','Christmas Eve boxes']],28:[['1000','Plan 2027 goals']],29:[['1100','Walk in the park']],30:[['1000','January content batch']]};
for(const [d,l] of Object.entries(days)) for(const [t,x] of l) await set(`d202612${String(d).padStart(2,'0')}|sched.t${t}|${x}`);
for(const [d,t,x] of [[5,'1000','Pay school trip'],[12,'0900','Order turkey'],[19,'1800','Post Christmas cards']]) { await set(`d202612${String(d).padStart(2,'0')}|rem.0.t|${x}`); await set(`d202612${String(d).padStart(2,'0')}|rem.0.time|${t}`); }
await go('month-1'); await go('month-0'); await w(700);

// ---- stickers on the month
await clickEl('button[title*="ticker" i], [aria-label*="ticker" i]'); await w(900);
const place=[['life-gym-sesh',2],['life-cafe-sesh',9],['life-meal-prep',6],['life-movienight',16],['life-cosy-reading',13],['life-travel-day',22],['life-desk-working',14],['life-cleaning-sesh',20]];
for(const [id,day] of place){
  const t=await p.$(`.sti[data-stadd="${id}"]`); if(!t){console.log('no',id);continue;}
  await t.scrollIntoViewIfNeeded(); const bb=await t.boundingBox(); await move(bb.x+bb.width/2,bb.y+bb.height/2,14); await w(150); await p.mouse.down(); await p.mouse.up(); await w(500);
  // the new sticker is the last .stk on the page
  const st=(await p.$$('.stlayer .stk')).pop(); if(!st) continue; const sb=await st.boundingBox();
  // find the day cell
  const ce=await p.$(`.mcal a.cell[href="#day-202612${String(day).padStart(2,'0')}"]`); const cb=ce?await ce.boundingBox():null; if(!cb){console.log('nocell',day);continue;}
  const ix=await st.$eval('[data-stx]',e=>e.dataset.stx).catch(()=>null); if(ix!=null){ await set(`stickers|list.${ix}.w|5.2`); await w(350); } const st2=(await p.$$('.stlayer .stk')).pop(); const sb2=await st2.boundingBox(); await move(sb2.x+sb2.width/2,sb2.y+sb2.height/2,10); await p.mouse.down(); await move(cb.x+cb.width*.8,cb.y+cb.height*.72,22); await p.mouse.up(); await w(300);
}
// a quote sticker beside the notes
await clickEl('[data-sttab="lifestyle"]').catch(()=>{});
const q=await p.$('.sti[data-stadd="life-quote-3"]'); if(q){const bb=await q.boundingBox(); await move(bb.x+bb.width/2,bb.y+bb.height/2,14); await p.mouse.down(); await p.mouse.up(); await w(500);}
await clickEl('[data-stdone]'); await w(1200);

// ---- day page
await go('day-20261208'); await w(600);
await typeIn('[data-f="pri.0.t"]','Finish launch email');
await typeIn('[data-f="pri.1.t"]','Wrap the kids\' presents');
await typeIn('[data-f="pri.2.t"]','30 minute walk');
await typeIn('[data-f="sched.t0900"]','School run');
await typeIn('[data-f="sched.t1200"]','Lunch with Sophie');
await typeIn('[data-f="sched.t1900"]','Christmas film night').catch(()=>{});
await typeIn('[data-f="ptodo.0.t"]','Book Christmas Eve dinner');
await typeIn('[data-f="ptodo.1.t"]','Order Mia\'s costume');
await typeIn('[data-f="wtodo.0.t"]','Schedule Pinterest pins').catch(()=>{});
// tick a priority
await clickEl('[data-f="pri.1.c"]').catch(()=>{});
await w(900);
// ---- week view and back to the month to show it all
await go('week-20261207'); await move(720,500,20); await w(2200);
await go('month-0'); await move(500,450,25); await w(1200); await move(900,600,25); await w(2500);
await go('dashboard'); await move(720,450,20); await w(2500);
await ctx.close(); await b.close();
})();
