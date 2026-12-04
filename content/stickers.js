const L=require('./lib.js');(async()=>{const OUT=__dirname+'/sv';const r=await L('../audit/app151.html',OUT,'https://app.liveloveplanners.com/?demo&sample#week-20261130');const {p,w,move,keep}=r;
await w(1200);
const tab=async t=>{await r.clickEl(`[data-sttab="${t}"]`);await w(250);};
const newest=async()=>(await p.$$('.stlayer .stk')).pop();
const add=async(id,tx,ty,{wd=null,grab='c',rot=null}={})=>{
  await r.clickEl(`#sttray [data-stadd="${id}"]`);await w(350);
  let st=await newest(); const ix=await st.$eval('[data-stx]',e=>e.dataset.stx).catch(()=>null);
  if(ix!=null&&wd){await r.set(`stickers|list.${ix}.w|${wd}`);await w(200);}
  if(ix!=null&&rot!=null){await r.set(`stickers|list.${ix}.r|${rot}`);await w(150);}
  st=await newest(); let bb=await st.boundingBox(); let gx=bb.x+bb.width/2, gy=bb.y+bb.height/2;
  if(grab==='h'){const h=await st.$('.wgh'); const hb=await h.boundingBox(); gx=hb.x+hb.width*0.8; gy=hb.y+hb.height/2;}
  if(grab==='l'){gx=bb.x+5; gy=bb.y+bb.height/2;}
  await move(gx,gy,10); await w(80); await p.mouse.down(); await move(tx-(bb.x+bb.width/2-gx),ty-(bb.y+bb.height/2-gy),20); await p.mouse.up(); await w(250);
  await move(tx+120,ty+60,8); return ix; };
keep.start('week');
await move(700,450,10);await w(500);
await r.clickEl('button[title*="ticker" i], [aria-label*="ticker" i]');await w(600);
await add('life-gym-time',470,226,{wd:6});
await add('life-grocery-run',470,322,{wd:6});
await tab('everyday'); await add('misc-10',330,415,{wd:5});
await tab('labels'); await add('c:lbl|Birthday',300,576,{grab:'l'});
await tab('icons'); await r.typeIn('#stsearch','christmas',0,45); await w(400); await add('c:ico|Christmas',400,672,{wd:4.5});
await tab('notes'); await add('c:washi|2',830,664,{rot:3,wd:9}); await add('c:quote|3',895,776,{wd:5.5,rot:4});
await tab('widgets'); await add('w:grateful',750,574,{grab:'h',wd:17});
const gi=(await p.$$('.stlayer .stk .wi'))[0]; if(gi){const b=await gi.boundingBox();await move(b.x+40,b.y+b.height/2,8);await p.mouse.down();await p.mouse.up();await p.keyboard.type('A sunny school run',{delay:35});} else console.log('no wi');
await w(300);
await r.clickEl('[data-stdone]');await w(300);await move(640,150,10);await p.mouse.down();await p.mouse.up();await w(150);await move(900,820,15);await w(2600);
// day page
await r.go('day-20261204',500);await move(700,460,10);await w(400);
await r.clickEl('button[title*="ticker" i], [aria-label*="ticker" i]');await w(500);
await tab('lifestyle'); await add('life-cosy-reading',820,490,{wd:7});
await tab('labels'); await add('c:lbl|Call',790,434,{grab:'l'});
await tab('icons'); await add('c:ico|Coffee or Tea',455,252,{wd:4.5});
await tab('notes'); await add('c:washi|5',790,606,{rot:3,wd:9});
await r.clickEl('[data-stdone]');await w(300);await move(640,150,10);await p.mouse.down();await p.mouse.up();await w(150);await move(1000,700,15);await w(2600);
await r.finish();})();
