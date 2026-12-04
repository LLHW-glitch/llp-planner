const L=require('./lib.js');(async()=>{const OUT=__dirname+'/dv';const r=await L('../audit/app150.html',OUT,'https://app.liveloveplanners.com/?demo#dashboard');const {p,w,move,keep,set,go}=r;
const marks=[];const seg=async(n,fn)=>{keep.start(n);try{await fn();}catch(e){console.log(n,e.message);}keep.end();};
for(const v of ['settings|name|Chrissy','settings|tone|rainbow','settings|built|true','settings|reminders|true','settings|mood|true']) await set(v);
await go('money-0'); for(const v of ['bills.0.name|Rent','bills.0.due|Dec 1','bills.0.amt|950','bills.1.name|Car insurance','bills.1.due|Dec 15','bills.1.amt|48','bills.2.name|Phone','bills.2.due|Dec 20','bills.2.amt|22']) await set('money0|'+v);
await go('workout-0'); const wo0=[[4,'Gym class'],[11,'Run 5k'],[20,'Yoga'],[27,'Long walk']]; for(let i=0;i<wo0.length;i++){ await set(`workout0|log.${i}.act|${wo0[i][1]}`); await set(`workout0|log.${i}.date|Dec ${wo0[i][0]}`); }
const days={1:[['0900','School run'],['1100','Etsy listing photos']],2:[['1000','Client call'],['1800','Gym class']],3:[['0900','Write blog post'],['1500','Pick up kids']],7:[['0900','Planner launch prep'],['1800','Gym class']],9:[['1100','Coffee with Sophie'],['1900','Christmas lights trip']],10:[['0900','Pinterest batch'],['1600','Swimming lessons']],14:[['1000','Launch day!'],['1500','Answer customer emails']],15:[['1200','Lunch with Mum']],16:[['1800','Gym class'],['2000','Movie night']],17:[['1000','Office party']],18:[['1400','Break up for Christmas']],21:[['1000','Grocery run'],['1500','Wrap presents']],22:[['1100','Cinema with the kids']],23:[['1000','Christmas baking']],24:[['1500','Christmas Eve boxes']],28:[['1000','Plan 2027 goals']],29:[['1100','Walk in the park']],30:[['1000','January content batch']]};
for(const [d,l] of Object.entries(days)) for(const [t,x] of l) await set(`d202612${String(d).padStart(2,'0')}|sched.t${t}|${x}`);
for(const [d,t,x] of [[5,'1000','Pay school trip'],[12,'0900','Order turkey'],[19,'1800','Post Christmas cards']]) { await set(`d202612${String(d).padStart(2,'0')}|rem.0.t|${x}`); await set(`d202612${String(d).padStart(2,'0')}|rem.0.time|${t}`); }
await set('d20261208|ptodo.0.t|Book Christmas Eve dinner');await set('d20261208|ptodo.1.t|Order Mia\'s costume');await set('d20261208|ptodo.2.t|Pick up the turkey order form');
await go('month-1',300); await go('month-0',900);
const tray=async on=>{ if(on){await r.clickEl('button[title*="ticker" i], [aria-label*="ticker" i]');await w(450);} else {await r.clickEl('[data-stdone]');await w(300);} };
const tab=async t=>{await r.clickEl(`[data-sttab="${t}"]`);await w(200);};
const cell=async d=>{const ce=await p.$(`.mcal a.cell[href="#day-202612${String(d).padStart(2,'0')}"]`);return ce.boundingBox();};
const newest=async()=>(await p.$$('.stlayer .stk')).pop();
const stick=async(id,tx,ty,{wd=null,rot=null,grab='c'}={})=>{ await r.clickEl(`#sttray [data-stadd="${id}"]`);await w(300); let st=await newest(); const ix=await st.$eval('[data-stx]',e=>e.dataset.stx).catch(()=>null);
  if(ix!=null&&wd){await set(`stickers|list.${ix}.w|${wd}`);await w(150);} if(ix!=null&&rot!=null){await set(`stickers|list.${ix}.r|${rot}`);await w(100);}
  st=await newest(); const bb=await st.boundingBox(); const gx=grab==='l'?bb.x+5:bb.x+bb.width/2, gy=bb.y+bb.height/2;
  await move(gx,gy,8); await p.mouse.down(); await move(tx-(bb.x+bb.width/2-gx),ty,16); await p.mouse.up(); await w(200); };
const pickDate=async(sel,day)=>{await r.clickEl(sel);await w(300);const d=await p.$$('.dp button');for(const x of d){if((await x.innerText()).trim()===String(day)&&await x.isVisible()){const bb=await x.boundingBox();await move(bb.x+bb.width/2,bb.y+bb.height/2,10);await p.mouse.down();await p.mouse.up();break;}}await w(250);};
const drag=async(src,dst)=>{const a=await r.at(src),c=await r.at(dst);await move(a.x+30,a.y+a.height/2,10);await p.mouse.down();await w(550);await move(c.x+c.width/2,c.y+c.height/2,22);await w(150);await p.mouse.up();await w(400);};
// ---------- the edit, interleaved
await seg('m-focus',async()=>{await move(700,450,1);await w(300);await r.typeIn('[data-f="focus"]','Slow, cosy and organised. Launch the planner and enjoy Christmas.',0,22);});
await go('day-20261208',600);
await seg('d-pri',async()=>{await r.typeIn('[data-f="pri.0.t"]','Finish launch email',0,28);await r.typeIn('[data-f="pri.1.t"]','Wrap the kids\' presents',0,28);});
await go('month-0',600);
await seg('m-stk1',async()=>{await tray(true);let c=await cell(2);await stick('life-gym-sesh',c.x+c.width*.72,c.y+c.height*.66,{wd:5.2});c=await cell(9);await stick('life-cafe-sesh',c.x+c.width*.72,c.y+c.height*.66,{wd:5.2});c=await cell(16);await stick('life-movienight',c.x+c.width*.72,c.y+c.height*.66,{wd:5.2});await tray(false);await w(500);});
await go('week-20261207',600);
await seg('w-todo',async()=>{await r.typeIn('[data-f="pri.0.t"]','Launch the 2027 planner',0,26);await r.typeIn('[data-f="todo.0.t"]','Order Christmas cards',0,26);await r.typeIn('[data-f="todo.1.t"]','Book the Christmas food delivery',0,26);});
await seg('w-drag',async()=>{await drag('[data-f="todo.1.t"]','[data-f="days.d3"]');await w(500);});
await go('month-0',600);
await seg('m-dates',async()=>{await r.typeIn('[data-f="dates.0.t"]','Nativity play',0,28);await pickDate('[data-f="dates.0.d"]',11);await r.typeIn('[data-f="dates.1.t"]','Christmas Day',0,28);await pickDate('[data-f="dates.1.d"]',25);await w(300);});
await go('day-20261208',600);
await seg('d-sched',async()=>{await r.typeIn('[data-f="sched.t0900"]','School run',0,28);await r.typeIn('[data-f="sched.t1200"]','Lunch with Sophie',0,28);await drag('[data-f="ptodo.0.t"]','[data-f="sched.t1500"]');});
await go('month-0',600);
await seg('m-stk2',async()=>{await tray(true);await tab('icons');let c=await cell(25);await stick('c:ico|Christmas',c.x+c.width*.75,c.y+c.height*.62,{wd:5});c=await cell(18);await stick('c:ico|Celebration',c.x+c.width*.75,c.y+c.height*.62,{wd:5});
  await tab('labels');c=await cell(14);await stick('c:lbl|Important',c.x+c.width*.5,c.y+c.height*.72,{grab:'l',wd:7});
  await tab('everyday');c=await cell(22);await stick('misc-4',c.x+c.width*.75,c.y+c.height*.65,{wd:4});
  await tab('notes');await stick('c:washi|3',560,140,{rot:-2});await tray(false);await w(500);});
await go('day-20261208',600);
await seg('d-tick',async()=>{await r.clickEl('[data-f="pri.0.c"]');await w(900);await r.typeIn('[data-f="wtodo.0.t"]','Schedule Pinterest pins',0,28);});
await go('month-0',600);
await seg('m-goals',async()=>{await r.typeIn('[data-f="pri.0.t"]','Launch my 2027 online planner',0,26);await r.typeIn('[data-f="goals.0.t"]','Save £300 for January',0,26);await r.clickEl('[data-f="pri.0.c"]').catch(()=>{});await w(700);});
await seg('m-final',async()=>{await p.evaluate(()=>scrollTo(0,0));await move(500,450,20);await w(1400);await move(900,600,20);await w(1800);});
await go('week-20261207',700);
await seg('w-final',async()=>{await move(720,500,15);await w(1600);});
await go('dashboard',900);
await seg('dash',async()=>{await move(720,450,15);await w(2400);});
await r.finish();})();
