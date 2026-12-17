/* ================= Dream edition (demo layer, v1) =================
   Added on top of the planner: dreams journal (#dreams), bottom tabs,
   seasonal sky, intro + dream session, dream film, monthly wrapped.
   All dream data lives in doc('dreams'): {wins:[], areas:[], checkin, plan, list:[dream]}
   dream = {t, room, img, why, block, help, books, skills, inspo, cur, target, unit, due, steps:[{t,m,c}]} */
const DM_V='/sample/vision/';
const DM_ROOMS={
 money:{n:'Money',img:DM_V+'sunset.jpg',aff:'Financial freedom is my new normal',d:['I have 3 months of bills saved','My business pays me every month','I\u2019m debt-free by December'],s:[['Move \u00a320 into savings','2 min'],['Cancel one subscription I don\u2019t use','5 min'],['Write my income goal for the month','5 min']]},
 home:{n:'Home',img:DM_V+'tulips.jpg',aff:'I come home to a life I love',d:['I live in a home that feels like us','Every room is calm and clutter-free','We host Sunday dinners at ours'],s:[['Declutter one drawer','10 min'],['Save one home I love to my board','3 min'],['Plan next week\u2019s meals','10 min']]},
 self:{n:'Me',img:DM_V+'toast.jpg',aff:'I celebrate every little win',d:['I feel fit and full of energy','I read 12 books this year','I say no without feeling guilty'],s:[['10-minute walk, no phone','10 min'],['Read 10 pages','10 min'],['Write 3 wins from this week','5 min']]},
 love:{n:'Love',img:DM_V+'rose.png',aff:'Abundance looks good on me',d:['Date night every month, no phones','I feel cherished and calm','We plan one trip just for us'],s:[['Book a date night','5 min'],['Send a kind message for no reason','2 min'],['Write 3 things I love about us','5 min']]},
 career:{n:'Career',img:DM_V+'madeformore.png',aff:'I was made for more',d:['I launch the thing I keep talking about','I earn more doing work I love','I\u2019m known for what I do best'],s:[['Write the first line of my plan','5 min'],['Message one person who inspires me','5 min'],['Block 30 minutes of deep work','2 min']]},
 family:{n:'Family',img:'',aff:'Our home is full of laughter',d:['Slow Saturday mornings together','A family holiday we talk about for years','Less rushing, more being there'],s:[['Plan one screen-free evening','5 min'],['Ask the kids their favourite part of today','2 min'],['Print one photo from this month','5 min']]},
 body:{n:'Body',img:'',aff:'I feel strong in my own skin',d:['I move my body every day','I sleep 8 hours most nights','I drink my water without thinking'],s:[['Set out tomorrow\u2019s workout clothes','2 min'],['Fill my water bottle','1 min'],['Phone down by 10pm','1 min']]},
 travel:{n:'Travel',img:'',aff:'The world is waiting for me',d:['A week somewhere warm and new','A girls\u2019 weekend away','Passports ready, savings pot full'],s:[['Start a travel savings pot','5 min'],['Save 3 places I\u2019d love to go','5 min'],['Check my passport date','2 min']]}
};
const DM_RM=matchMedia('(prefers-reduced-motion: reduce)');
const dmL=()=>list('dreams','list',0).filter(x=>x&&x.t!==undefined);
const dmAll=()=>list('dreams','list',0);
const dmProg=d=>{ const s=(d.steps||[]).filter(x=>x&&x.t); return s.length? s.filter(x=>x.c).length/s.length : 0; };
const dmLit=()=>dmAll().filter(d=>d&&d.t&&(d.steps||[]).some(x=>x&&x.t)&&dmProg(d)===1).length;
const dmStepsDone=()=>dmAll().reduce((a,d)=>a+((d&&d.steps)||[]).filter(x=>x&&x.t&&x.c).length,0);
const dmCi=()=>({'1st of the month':'the 1st of the month','Last Sunday':'the last Sunday','Payday':'payday','15th':'the 15th'})[doc('dreams').checkin||'Last Sunday']||'the last Sunday';
const dmRoomOf=d=>DM_ROOMS[d.room]||{n:'Dream',aff:'',d:[],s:[]};
const dmStarPts=r=>Array.from({length:10},(_,i)=>{ const t=i*Math.PI/5-Math.PI/2, rr=i%2?r*.45:r; return (Math.cos(t)*rr).toFixed(1)+','+(Math.sin(t)*rr).toFixed(1); }).join(' ');
let DM_I=0, DM_F='all';
function dmPut(k,f,v){ setPath(doc(k),f,v); saveField(k,f,v); }
function dmMkDream(room,j,fill){ const R=DM_ROOMS[room]; return {t:fill?R.d[j]:'',room,img:j===0?R.img:'',why:'',block:'',help:'',books:'',skills:'',inspo:'',cur:0,target:'',unit:'',due:'',steps:R.s.map(([t,m])=>({t,m,c:false}))}; }

/* ---------- sample dreams for ?demo&sample ---------- */
function dmSeed(){
  const D=doc('dreams'); D.wins=['Finally launched my shop','Kept my Sunday reset going for 3 months','Said yes to the scary thing']; D.areas=['money','home','self','love','career']; D.checkin='Last Sunday'; D.plan='15 minutes after school drop-off, three days a week';
  D.list=[]; D.areas.forEach(r=>[0,1,2].forEach(j=>D.list.push(dmMkDream(r,j,true))));
  const imgs=[[4,DM_V+'sunset.jpg'],[7,DM_V+'toast.jpg'],[3,DM_V+'tulips.jpg'],[10,DM_V+'rose.png'],[13,DM_V+'madeformore.png']]; imgs.forEach(([i,s])=>{ if(D.list[i]) D.list[i].img=s; });
  Object.assign(D.list[0],{why:'So I never panic when the car breaks down again. Calm, not scraping by.',block:'Takeaway spending and saying yes to everything',help:'My sister, for a monthly money check',books:'A budgeting book I keep meaning to read. A money podcast for the school run.',skills:'Reading my bank statement properly',inspo:'Women who share their savings journey honestly',cur:1,target:'3',unit:'months saved',due:'Jun 30'});
  D.list[0].steps[0].c=true; D.list[3].steps[1].c=true; D.list[6].steps.forEach(x=>x.c=true); D.list[1].steps[0].c=true;
  D.list.forEach((d,i)=>{ if(!d.due) d.due=['Jun 30','Sep 30','Dec 31'][i%3]; });
}

/* ---------- the dreams page ---------- */
function vDreams(){
  const all=dmAll().map((d,i)=>[d,i]).filter(([d])=>d&&(d.t||d.img||d.room));
  const areas=(doc('dreams').areas||[]).filter(a=>DM_ROOMS[a]);
  const L=all.filter(([d])=>DM_F==='all'||d.room===DM_F);
  if(DM_I>=L.length) DM_I=Math.max(0,L.length-1);
  const head=`<div class="ph"><h1>My 2027 dreams</h1><span class="sub">${dmLit()} of ${all.length} stars lit \u00b7 ${dmStepsDone()} tiny steps done</span><div class="nav"><button class="pill" data-dmfilm>\u25B6 Dream film</button><button class="pill" data-dmsession>Dream session</button><button class="pill" data-dmnew>+ Add a dream</button></div></div>`;
  if(!all.length) return head+`<div class="dm-empty"><h2>Your dreams live here</h2><p>Do the 20-minute dream session and this page fills with your goals, photos and tiny steps.</p><button class="dm-btn" data-dmsession>Start my dream session</button></div>`;
  const chips=`<div class="pchips dm-chips">${[['all','All dreams'],...areas.map(a=>[a,DM_ROOMS[a].n])].map(([k,n])=>`<button class="pchip${DM_F===k?' on':''}" data-dmf="${k}">${n}</button>`).join('')}</div>`;
  const cards=L.map(([d,i],n)=>{ const R=dmRoomOf(d), st=(d.steps||[]).filter(x=>x&&x.t); return `<button class="dm-card" data-dmc="${n}" aria-label="${esc(d.t||'Dream')}">${d.img?`<img src="${esc(d.img)}" alt="">`:`<span class="dm-nt">${esc(R.aff||d.t)}</span>`}<span class="dm-ct"><b>${esc(R.n)}</b><em>${esc(d.t||'A new dream')}</em><small>${st.filter(x=>x.c).length} of ${st.length} steps${d.due?' \u00b7 by '+esc(d.due):''}</small></span></button>`; }).join('');
  const dots=L.map((_,n)=>`<i class="${n===DM_I?'on':''}"></i>`).join('');
  return head+`<div class="dm-scroll">${chips}<div class="dm-cf" id="dmcf">${cards}</div><div class="dm-cfnav"><button class="arrow" data-dmgo="-1" aria-label="Previous dream">\u2039</button><span class="dm-dots">${dots}</span><button class="arrow" data-dmgo="1" aria-label="Next dream">\u203A</button></div><div class="dm-spread" id="dmspread">${L.length?dmSpread(L[DM_I][0],L[DM_I][1],DM_I,L.length):''}</div></div>`;
}
function dmSpread(d,i,n,tot){
  const R=dmRoomOf(d), k='dreams', b=`list.${i}`, steps=list(k,b+'.steps',0), done=steps.filter(x=>x.t&&x.c).length, real=steps.filter(x=>x.t).length;
  const dk='d'+key(curDay());
  const stepRows=steps.map((s,j)=>`<div class="row${s.c?' done':''}">${chk(k,`${b}.steps.${j}.c`,true,'Done')}${inp(k,`${b}.steps.${j}.t`,j===0?'A tiny step':'')}<input class="mini-in dm-min" data-k="${k}" data-f="${b}.steps.${j}.m" value="${esc(s.m)}" placeholder="min" aria-label="Minutes"><button class="dm-mini" data-dmtoday="${i}|${j}" title="Add to today\u2019s to do" aria-label="Add to today">+ Today</button><a class="dm-mini dm-cal" target="_blank" rel="noopener" href="${esc(calLink(s.t||d.t||'Tiny step',curDay(),9*60,15))}" title="Remind me" aria-label="Remind me in my calendar"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M12 13v4M10 15h4"/></svg></a><button class="del" data-del="${k}|${b}.steps|${j}" aria-label="Remove">\u00d7</button></div>`).join('');
  const L=(lab,f,ph)=>`<div class="dm-sec"><p class="lbl">${lab}</p>${area(k,`${b}.${f}`,ph,'box white')}</div>`;
  return `<div class="dm-pg dm-l" style="--rz:-6deg"><div class="dm-photo">${d.img?`<img src="${esc(d.img)}" alt="">`:`<span>Add a photo that makes you feel it</span>`}<button class="pill" data-dmphoto="${i}">${d.img?'Change photo':'Add a photo'}</button></div><p class="dm-aff">\u201C${esc(R.aff)}\u201D</p><div class="dm-sec"><p class="lbl">Why this matters to me</p>${area(k,`${b}.why`,'How will it feel when it happens?','box white')}</div><div class="dm-sec"><p class="lbl">Where it stands</p><div class="dm-count"><button class="arrow" data-dmcnt="${i}|-1" aria-label="Down one">\u2212</button><b>${+d.cur||0}</b><button class="arrow" data-dmcnt="${i}|1" aria-label="Up one">+</button><span>of</span>${inp(k,`${b}.target`,'3','line dm-tg')}${inp(k,`${b}.unit`,'months saved','line')}</div></div></div>
  <div class="dm-pg dm-r" style="--rz:6deg"><p class="dm-kick">${esc(R.n)} \u00b7 dream ${n+1} of ${tot}</p><textarea class="dm-goal" rows="2" data-k="${k}" data-f="${b}.t" placeholder="Write it like it already happened" aria-label="My dream">${esc(d.t)}</textarea>
  <div class="dm-sec"><p class="lbl">One thing, then the next <span class="r hint">${done} of ${real} done</span></p><div class="dm-bar"><i style="width:${real?done/real*100:0}%"></i></div>${stepRows}<button class="add" data-add="${k}|${b}.steps">+ Add a step</button><p class="dm-note">${real&&done===real?'Every step done. Your star is lit \u2728':'Tick them all off and this dream\u2019s star lights up on your dashboard.'}</p></div>
  <div class="dm-g2">${L('What might get in the way','block','Time, confidence, money, my environment')}${L('Who can help','help','A person, a mentor, a friend')}${L('Books and resources','books','Books, podcasts, courses')}${L('Skills I need to learn','skills','What I don\u2019t know yet')}${L('People who inspire me','inspo','Someone who has already done it')}<div class="dm-sec"><p class="lbl">Deadline and check-in</p><div class="row"><span class="hint" style="min-width:56px">Finish by</span><input class="mini-in" style="width:96px" data-k="${k}" data-f="${b}.due" value="${esc(d.due)}" placeholder="Pick a date" aria-label="Finish by" data-date readonly>${d.due&&parseMD(d.due)?`<a class="dm-mini dm-cal" target="_blank" rel="noopener" href="${esc(calLink('Dream deadline: '+(d.t||''),parseMD(d.due),9*60,30))}" title="Add the deadline to my calendar" aria-label="Add the deadline to my calendar"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M12 13v4M10 15h4"/></svg></a>`:''}</div><p class="dm-note">Check in on ${esc(dmCi())} each month and mark how close you are.</p></div></div></div>`;
}
function dmLayoutCF(){ const cards=[...document.querySelectorAll('#dmcf .dm-card')]; cards.forEach((c,n)=>{ const o=n-DM_I, a=Math.abs(o); c.style.transform=`translateX(calc(-50% + ${o*68}%)) translateZ(${-a*110}px) rotateY(${-Math.sign(o)*Math.min(a,2)*16}deg) scale(${a?.84:1})`; c.style.zIndex=50-a; c.style.opacity=a>2?0:1-a*.28; c.style.filter=a?'saturate(.85)':'none'; c.tabIndex=a?-1:0; c.classList.toggle('side',a>0); }); document.querySelectorAll('.dm-dots i').forEach((x,n)=>x.classList.toggle('on',n===DM_I)); }
function dmGo(n){ const cnt=document.querySelectorAll('#dmcf .dm-card').length; if(!cnt) return; const nx=Math.max(0,Math.min(cnt-1,n)); if(nx===DM_I) return; DM_I=nx; dmLayoutCF(); const all=dmAll().map((d,i)=>[d,i]).filter(([d])=>d&&(d.t||d.img||d.room)).filter(([d])=>DM_F==='all'||d.room===DM_F); const sp=document.getElementById('dmspread'); if(sp&&all[DM_I]){ sp.innerHTML=dmSpread(all[DM_I][0],all[DM_I][1],DM_I,all.length); sp.classList.remove('dm-pop'); void sp.offsetWidth; sp.classList.add('dm-pop'); } }

/* ---------- dashboard spotlight ---------- */
function dmSpot(){ const ds=dmAll().filter(d=>d&&d.img&&d.t); if(!ds.length) return null; const n=ds.length, dur=n*5;
  return `<a class="card dm-spot" href="#dreams" style="grid-column:4;grid-row:1 / span 2;--dur:${dur}s" aria-label="Open my dreams">${ds.map((d,i)=>`<span class="dm-sl${i?'':' on'}"><img src="${esc(d.img)}" alt=""><span class="dm-sc"><b>${esc(dmRoomOf(d).n)}</b><em>${esc(d.t)}</em></span></span>`).join('')}<span class="dm-stars">${dmStarsSvg()}</span><span class="dm-sgo">${dmLit()} of ${dmAll().filter(d=>d&&d.t).length} stars lit \u00b7 Open my dreams \u203A</span></a>`; }
function dmStarsSvg(){ const ds=dmAll().filter(d=>d&&d.t); let seed=11; const rnd=()=>(seed=(seed*9301+49297)%233280)/233280; const P=ds.map((d,i)=>({p:dmProg(d),x:12+(i+.5)/Math.max(1,ds.length)*196+(rnd()-.5)*12,y:12+rnd()*44}));
  return `<svg viewBox="0 0 220 70" aria-hidden="true"><polyline points="${P.map(s=>s.x.toFixed(1)+','+s.y.toFixed(1)).join(' ')}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-dasharray="2 3"/>${P.map(s=>{ const L=s.p===1, r=L?7:3.5+s.p*3; return `<g transform="translate(${s.x} ${s.y})">${L?'<circle r="11" fill="#ffd88a" opacity=".45"/>':''}<polygon points="${dmStarPts(r)}" fill="${s.p>0?'#f2b544':'#fff'}" fill-opacity="${s.p>0?.55+s.p*.45:.85}"/></g>`; }).join('')}</svg>`; }

/* ---------- bottom tabs ---------- */
function dmTabs(){ let el=document.getElementById('dmtabs'); if(!el){ el=document.createElement('nav'); el.id='dmtabs'; el.setAttribute('aria-label','Planner sections'); document.body.appendChild(el); document.body.classList.add('dm-on'); }
  const v=route.v, fm=(route.m!=null?route.m:mIdx(curDay())), wk=key(wstart(curDay())), s=set();
  const T=[['dashboard','Home','<path d="M3 11l9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/>',['dashboard']],['dreams','Dreams','<path d="M12 3l2.6 5.6 6 .6-4.5 4 1.3 6-5.4-3.2-5.4 3.2 1.3-6-4.5-4 6-.6z"/>',['dreams']],['habits-'+(fm+1),'Habits','<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',['habits']],['today','Today','<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',['day','journal']],[(s.weekLayout==='sched'?'wsched-':'week-')+wk,'Week','<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',['week','wsched','review']],['month-'+(fm+1),'Month','<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 10h18M7 14h2M11 14h2M15 14h2M7 17h2M11 17h2"/>',['month']],['money-'+(fm+1),'Money','<rect x="2" y="6" width="20" height="13" rx="3"/><circle cx="12" cy="12.5" r="2.5"/><path d="M6 10v5M18 10v5"/>',['money','moneyyear']],['brain','Tasks','<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',['brain','recurring']]];
  el.innerHTML=T.map(([h,n,ic,vs])=>`<a href="#${h}" class="${vs.includes(v)?'on':''}"><svg viewBox="0 0 24 24">${ic}</svg><span>${n}</span></a>`).join('');
}

/* ---------- seasonal sky ---------- */
const DM_SKY={cvs:[],P:[],raf:0};
function dmSeason(){ const m=new Date().getMonth(); return m<2||m===11?'winter':m<5?'spring':m<8?'summer':'autumn'; }
function dmSky(){ cancelAnimationFrame(DM_SKY.raf); const s=dmSeason(), ny=(()=>{ const n=new Date(); return (n.getMonth()===11&&n.getDate()>=20)||(n.getMonth()===0&&n.getDate()<8); })(), dp=Math.min(2,devicePixelRatio||1);
  DM_SKY.cvs=[...document.querySelectorAll('canvas.dm-sky')].filter(c=>c.offsetParent!==null||c.id==='dmsky');
  const W=innerWidth*dp, H=innerHeight*dp; DM_SKY.cvs.forEach(c=>{ c.width=W; c.height=H; });
  const n=innerWidth<700?26:44; DM_SKY.P=Array.from({length:n},(_,i)=>({x:Math.random()*W,y:Math.random()*H,r:(s==='winter'?1.6+Math.random()*2.8:s==='summer'?1+Math.random()*2.4:4+Math.random()*4.5)*dp,vy:(s==='summer'?-.1-Math.random()*.25:.3+Math.random()*.6)*dp,vx:(Math.random()-.5)*.35*dp,a:Math.random()*6.28,va:(Math.random()-.5)*.03,gold:ny&&i%4===0,ph:Math.random()*6.28}));
  const tint=getComputedStyle(document.documentElement).getPropertyValue('--line').trim()||'#ef90ab';
  const draw=()=>{ DM_SKY.P.forEach(p=>{ p.x+=p.vx+Math.sin(p.ph+=.01)*.3; p.y+=p.vy; p.a+=p.va; if(p.y>H+20)p.y=-20; if(p.y<-20)p.y=H+20; if(p.x>W+20)p.x=-20; if(p.x<-20)p.x=W+20; });
    DM_SKY.cvs.forEach(c=>{ const g=c.getContext('2d'); g.clearRect(0,0,W,H); DM_SKY.P.forEach(p=>{ g.save(); g.translate(p.x,p.y); g.rotate(p.a); g.shadowBlur=0;
      if(p.gold){ g.fillStyle='rgba(242,181,68,'+(.55+.45*Math.sin(p.ph*4))+')'; g.beginPath(); for(let i=0;i<10;i++){ const t=i*Math.PI/5-Math.PI/2, rr=i%2?p.r*.7:p.r*1.6; g.lineTo(Math.cos(t)*rr,Math.sin(t)*rr); } g.closePath(); g.fill(); }
      else if(s==='winter'){ g.fillStyle='rgba(255,255,255,.95)'; g.shadowColor=tint; g.shadowBlur=4*dp; g.beginPath(); g.arc(0,0,p.r,0,6.28); g.fill(); }
      else if(s==='summer'){ g.fillStyle='rgba(255,206,110,'+(.35+.35*Math.sin(p.ph*3))+')'; g.shadowColor='rgba(255,200,90,.9)'; g.shadowBlur=12; g.beginPath(); g.arc(0,0,p.r,0,6.28); g.fill(); }
      else if(s==='spring'){ g.fillStyle='rgba(244,166,184,.7)'; g.beginPath(); g.ellipse(0,0,p.r,p.r*.55,0,0,6.28); g.fill(); }
      else { g.fillStyle='rgba(214,130,70,.65)'; g.beginPath(); g.moveTo(0,-p.r); g.quadraticCurveTo(p.r,0,0,p.r); g.quadraticCurveTo(-p.r,0,0,-p.r); g.fill(); }
      g.restore(); }); });
    if(!DM_RM.matches&&!document.hidden) DM_SKY.raf=requestAnimationFrame(draw); };
  draw(); }
addEventListener('resize',()=>{ clearTimeout(DM_SKY.t); DM_SKY.t=setTimeout(dmSky,200); });
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) dmSky(); });

/* ---------- overlays: intro + dream session ---------- */
function dmOv(id){ let o=document.getElementById(id); if(!o){ o=document.createElement('div'); o.id=id; o.className='dm-ov'; document.body.appendChild(o); } return o; }
function dmIntro(){ const o=dmOv('dmintro'), t=new Date(2027,0,1)-new Date(), d=Math.max(0,Math.floor(t/864e5)), h=Math.max(0,Math.floor(t/36e5)%24), m=Math.max(0,Math.floor(t/6e4)%60), nm=set().name;
  o.innerHTML=`<canvas class="dm-sky" aria-hidden="true"></canvas><div class="dm-in"><div class="dm-27" aria-label="2027"><span>2</span><span>0</span><span>2</span><span>7</span></div><p class="dm-is dm-f" style="animation-delay:1.1s">is going to be your year${nm?', '+esc(nm):''}</p>${t>0?`<div class="dm-count dm-f" style="animation-delay:1.5s">${[[d,'days'],[h,'hours'],[m,'minutes']].map(([n,l])=>`<div><b>${n}</b><small>${l}</small></div>`).join('')}</div>`:''}<div class="dm-f dm-acts" style="animation-delay:1.9s">${dmAll().some(x=>x&&x.t)?`<button class="dm-btn" data-dmclose>Open my planner</button><button class="dm-btn ghost" data-dmfilm>Play my dream film</button>`:`<button class="dm-btn" data-dmsession>Start my dream session</button><button class="dm-btn ghost" data-dmclose>Look around first</button>`}</div><p class="dm-f dm-small" style="animation-delay:2.2s">Your goals, your dreams and your whole year, all in one place.</p></div>`;
  o.classList.add('on'); requestAnimationFrame(dmSky); }
const DM_CH=()=>['name','reflect','areas',...(doc('dreams').areas||[]).map((_,i)=>'area'+i),'block','keys','habits','checkin','build'];
const DM_W=['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen'];
let DM_STEP=0;
function dmSession(step){ DM_STEP=step==null?0:step; const o=dmOv('dmsess'); o.classList.add('on'); dmIntroClose(); dmSessR(); requestAnimationFrame(dmSky); }
function dmIntroClose(){ const o=document.getElementById('dmintro'); if(o) o.classList.remove('on'); }
function dmSessR(){ const o=document.getElementById('dmsess'), c=DM_CH(), i=Math.min(DM_STEP,c.length-1), k=c[i], D=doc('dreams'), areas=D.areas||[];
  const head=(q,h)=>`<p class="dm-chap">Chapter ${DM_W[i]}</p><h1 class="dm-q">${q}</h1><p class="dm-help">${h}</p>`; let h='';
  const fld=(kk,f,ph)=>`<input class="dm-field" data-dk="${kk}" data-df="${f}" value="${esc(getPath(doc(kk),f)||'')}" placeholder="${esc(ph)}" aria-label="${esc(ph)}">`;
  if(k==='name') h=head('First, what should we call you?','Set aside 20 minutes, on your own if you can. This isn\u2019t a pretty collage. It\u2019s how you actually get there.')+fld('settings','name','Your first name');
  if(k==='reflect') h=head('Before we dream forward, look back.','What went well in 2026? Every small win counts. You did more than you think.')+`<div class="dm-stack">${[0,1,2].map(j=>fld('dreams','wins.'+j,['A win I\u2019m proud of','Something I kept going with','A moment I want more of'][j])).join('')}</div>`;
  if(k==='areas') h=head('Pick 3 areas of your life.','Career, relationships, money, whatever matters most right now. Three is the sweet spot. Up to 5 if you really need it.')+`<div class="dm-rooms">${Object.entries(DM_ROOMS).map(([rk,R])=>`<button class="dm-room${areas.includes(rk)?' on':''}" data-dmarea="${rk}" aria-pressed="${areas.includes(rk)}">${R.img?`<img src="${R.img}" alt="">`:''}<span>${R.n}</span></button>`).join('')}</div>`;
  if(/^area\d/.test(k)){ const rk=areas[+k.slice(4)], R=DM_ROOMS[rk], ds=dmAll().map((d,j)=>[d,j]).filter(([d])=>d&&d.room===rk);
    h=head(`3 goals for ${R.n.toLowerCase()}.`,'Write each one like it has already happened. Tap the picture to add a photo that makes you feel it.')+`<div class="dm-stack">${ds.map(([d,j],n)=>`<div class="dm-drow"><button class="dm-ph" data-dmphoto="${j}" aria-label="Add a photo">${d.img?`<img src="${esc(d.img)}" alt="">`:'+ Photo'}</button>${fld('dreams',`list.${j}.t`,R.d[n])}</div>`).join('')}</div>`; }
  if(k==='block') h=head('What could get in the way?','Your environment, confidence, money, skills you don\u2019t have yet. Name it now so it can\u2019t surprise you in March.')+`<div class="dm-pills">${['Time','Money','Confidence','Skills I don\u2019t have yet','My environment','Other people','Energy'].map(b=>`<button class="dm-pill${(D.blockers||[]).includes(b)?' on':''}" data-dmblock="${esc(b)}">${b}</button>`).join('')}</div><p class="dm-help" style="margin:20px 0 8px">When it shows up, I will\u2026</p>`+fld('dreams','plan','15 minutes after school drop-off, three days a week');
  if(k==='keys') h=head('Who or what can help?','A person, a book, a podcast, someone who has already done it. Study the people who inspire you (in a non-creepy way).')+`<div class="dm-stack">${[0,1,2].map(j=>fld('dreams','helpers.'+j,['A person who can help','A book, podcast or course','Someone who inspires me'][j])).join('')}</div>`;
  if(k==='habits'){ const hs=set().habits||[]; h=head('The habits that get you there.','Your dreams happen in the little things you do on ordinary days. These go straight into your habit tracker.')+`<div class="dm-stack">${[0,1,2,3].map(j=>`<input class="dm-field" data-dmhab="${j}" value="${esc((hs[j]&&hs[j].t)||'')}" placeholder="${['Drink water','Move for 20 minutes','Read 10 pages','No phone after 9pm'][j]}" aria-label="Habit ${j+1}">`).join('')}</div>`; }
  if(k==='checkin') h=head('Deadlines and check-ins.','Urgency is key. Every goal gets a date, and once a month you mark how close you are.')+`<div class="dm-pills">${['1st of the month','Last Sunday','Payday','15th'].map(b=>`<button class="dm-pill${(D.checkin||'Last Sunday')===b?' on':''}" data-dmci="${b}">${b}</button>`).join('')}</div>`;
  if(k==='build'){ h=`<div class="dm-build"><p class="dm-chap">The last chapter</p><h1 class="dm-q">Building your 2027\u2026</h1><p class="dm-help">${areas.length} areas. ${dmAll().filter(d=>d&&d.room).length} dreams. One year that looks like you.</p><svg class="dm-bstars" viewBox="0 0 300 60" aria-hidden="true">${Array.from({length:9},(_,n)=>`<polygon points="${dmStarPts(9)}" transform="translate(${20+n*32} ${20+(n%3)*12})" style="animation-delay:${n*.18}s"/>`).join('')}</svg></div>`;
    setTimeout(()=>{ const b_=listSnap('dreams','list'); dmAll().forEach(d=>{ if(!d||!d.room) return; const R=DM_ROOMS[d.room], j=dmAll().filter(x=>x&&x.room===d.room).indexOf(d); if(!d.t) d.t=R.d[j]||'A new dream'; if(!d.help) d.help=(D.helpers||[]).filter(Boolean).join(', '); if(!d.block) d.block=[(D.blockers||[]).join(', '),D.plan].filter(Boolean).join('. '); }); saveList('dreams','list',b_); dmPut('dreams','done',true); o.classList.remove('on'); DM_F='all'; DM_I=0; if(location.hash==='#dreams') rerender(); else location.hash='dreams'; if(typeof confetti==='function') confetti(); },2600); }
  o.innerHTML=`<canvas class="dm-sky" aria-hidden="true"></canvas><div class="dm-sw"><div class="dm-top"><span class="dm-brand">dream session</span><span class="dm-step">${k==='build'?'Building':'Step '+(i+1)+' of '+(c.length-1)}</span><button class="dm-x" data-dmexit aria-label="Close">\u00d7</button></div><div class="dm-prog"><i style="width:${i/(c.length-1)*100}%"></i></div><div class="dm-body dm-stepin">${h}</div>${k==='build'?'':`<div class="dm-nav2"><button class="dm-btn ghost" data-dmback style="visibility:${i?'visible':'hidden'}">Back</button><button class="dm-btn" data-dmnext>${k==='checkin'?'Build my 2027':'Next'}</button></div>`}</div>`;
  requestAnimationFrame(dmSky); const f=o.querySelector('.dm-field'); if(f) f.focus({preventScroll:true});
}

/* ---------- dream film + wrapped ---------- */
let DM_FI=0, DM_FT=0, DM_FL=[];
function dmFilm(){ DM_FL=dmAll().filter(d=>d&&d.img&&d.t).map(d=>({img:d.img,room:dmRoomOf(d).n,t:d.t})); DM_FL.push({end:1}); DM_FI=0; const o=dmOv('dmfilm'); o.classList.add('on','dm-dark'); o.innerHTML=`<div class="dm-bars">${DM_FL.map(()=>'<i><b></b></i>').join('')}</div><button class="dm-x" data-dmexit aria-label="Close">\u00d7</button><div class="dm-stage"></div><button class="dm-tap" data-dmfp style="left:0" aria-label="Previous"></button><button class="dm-tap" data-dmfn style="right:0" aria-label="Next"></button>`; dmIntroClose(); dmFilmShow(); }
function dmFilmShow(){ clearTimeout(DM_FT); const o=document.getElementById('dmfilm'), s=DM_FL[DM_FI]; if(!s){ o.classList.remove('on'); return; }
  const bars=[...o.querySelectorAll('.dm-bars b')]; bars.forEach((b,i)=>{ b.getAnimations().forEach(a=>a.cancel()); b.style.width=i<DM_FI?'100%':'0'; }); if(bars[DM_FI]&&!DM_RM.matches) bars[DM_FI].animate([{width:'0'},{width:'100%'}],{duration:5500,fill:'forwards'});
  const words=t=>esc(t).split(' ').map((w,i)=>`<span style="animation-delay:${.4+i*.12}s">${w}</span>`).join(' ');
  o.querySelector('.dm-stage').innerHTML=s.end?`<div class="dm-slide dm-end"><div class="dm-cap"><p class="dm-big">${words('2027')}</p><b>This is the year it happens${set().name?', '+esc(set().name):''}.</b></div></div>`:`<div class="dm-slide"><img src="${esc(s.img)}" alt=""><i class="dm-shade"></i><div class="dm-cap"><b>${esc(s.room.toUpperCase())}</b><p>${words(s.t)}</p></div></div>`;
  DM_FT=setTimeout(()=>{ DM_FI++; dmFilmShow(); },5500); }
let DM_WI=0, DM_WT=0, DM_WL=[];
function dmWrapped(){ const n=new Date(), mo=MONTHS[n.getMonth()], hs=(set().habits||[]).filter(x=>x&&x.t);
  DM_WL=[`<p>${set().name?esc(set().name)+'\u2019s':'Your'} life, wrapped</p><h2>${mo} ${n.getFullYear()}</h2><p>Let\u2019s look at what you did this month.</p>`,`<div class="dm-n" data-n="${dmStepsDone()}">0</div><h2>tiny steps done</h2><p>Small things, done on ordinary days. That\u2019s how it happens.</p>`,`<div class="dm-n" data-n="${dmLit()}">0</div><h2>stars lit</h2><p>Each one is a dream you finished every step for.</p>`,hs.length?`<p>The habits you kept</p><h2>${hs.slice(0,3).map(x=>esc(x.t)).join('<br>')}</h2>`:'',`<h2>Next month, one dream at a time.</h2><p>Your check-in is ${esc(dmCi())}.</p>`].filter(Boolean);
  DM_WI=0; const o=dmOv('dmwrap'); o.classList.add('on','dm-dark'); o.innerHTML=`<div class="dm-bars">${DM_WL.map(()=>'<i><b></b></i>').join('')}</div><button class="dm-x" data-dmexit aria-label="Close">\u00d7</button><div class="dm-stage"></div><button class="dm-tap" data-dmwp style="left:0" aria-label="Previous"></button><button class="dm-tap" data-dmwn style="right:0" aria-label="Next"></button>`; dmWShow(); }
function dmWShow(){ clearTimeout(DM_WT); const o=document.getElementById('dmwrap'); if(DM_WI>=DM_WL.length){ o.classList.remove('on'); return; } o.querySelectorAll('.dm-bars b').forEach((b,i)=>b.style.width=i<=DM_WI?'100%':'0'); o.querySelector('.dm-stage').innerHTML=`<div class="dm-slide dm-end dm-stepin"><div class="dm-cap dm-wr">${DM_WL[DM_WI]}</div></div>`;
  o.querySelectorAll('[data-n]').forEach(el=>{ const n=+el.dataset.n; if(DM_RM.matches){ el.textContent=n; return; } let t0=0; const st=ts=>{ t0=t0||ts; const k=Math.min(1,(ts-t0)/1200); el.textContent=Math.round(n*(1-(1-k)**3)); if(k<1) requestAnimationFrame(st); }; requestAnimationFrame(st); });
  if(DM_WI<DM_WL.length-1) DM_WT=setTimeout(()=>{ DM_WI++; dmWShow(); },4500); }

/* ---------- star fly when a step or habit is ticked ---------- */
function dmFly(el){ if(DM_RM.matches||!el) return; const a=el.getBoundingClientRect(), tg=document.querySelector('.dm-spot .dm-stars')||document.querySelector('#dmtabs a[href="#dreams"]'), t=tg?tg.getBoundingClientRect():{left:innerWidth-60,top:20,width:0,height:0};
  const x1=t.left+t.width/2-13, y1=t.top+t.height/2-13, f=document.createElement('div'); f.className='dm-fly'; f.innerHTML=`<svg viewBox="-12 -12 24 24" width="26" height="26"><polygon points="${dmStarPts(11)}" fill="#f2b544"/></svg>`; document.body.appendChild(f);
  f.animate([{transform:`translate(${a.left}px,${a.top}px) scale(.6)`},{transform:`translate(${(a.left+x1)/2+50}px,${Math.min(a.top,y1)-70}px) scale(1.7) rotate(180deg)`,offset:.5},{transform:`translate(${x1}px,${y1}px) scale(1) rotate(360deg)`,opacity:.2}],{duration:900,easing:'cubic-bezier(.3,.6,.3,1)'}).onfinish=()=>f.remove(); }

/* ---------- events ---------- */
document.addEventListener('change',e=>{ const t=e.target; if(t.type==='checkbox'&&t.checked&&t.dataset.k&&((t.dataset.k==='dreams'&&/steps\.\d+\.c$/.test(t.dataset.f))||/^hb\d{6}$/.test(t.dataset.k))) { dmFly(t); if(t.dataset.k==='dreams'&&route.v==='dreams') setTimeout(rerender,700); } });
document.addEventListener('input',e=>{ const t=e.target; if(t.dataset.dk){ dmPut(t.dataset.dk,t.dataset.df,t.value); } if(t.dataset.dmhab!=null){ const b=listSnap('settings','habits'); const l=list('settings','habits',4); l[+t.dataset.dmhab].t=t.value; saveList('settings','habits',b); } });
document.addEventListener('pointerdown',e=>{ if(e.target.closest('#dmcf')) DM_SKY.sx=e.clientX; });
document.addEventListener('pointerup',e=>{ if(DM_SKY.sx==null) return; const dx=e.clientX-DM_SKY.sx; DM_SKY.sx=null; if(Math.abs(dx)>40){ DM_SKY.swiped=1; dmGo(DM_I+(dx<0?1:-1)); setTimeout(()=>DM_SKY.swiped=0,50); } });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') document.querySelectorAll('.dm-ov.on').forEach(o=>{ if(o.id!=='dmsess') o.classList.remove('on'); });
  if(route.v==='dreams'&&!/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||'')&&!document.querySelector('.dm-ov.on')){ if(e.key==='ArrowLeft') dmGo(DM_I-1); if(e.key==='ArrowRight') dmGo(DM_I+1); } });
document.addEventListener('click',e=>{ const b=e.target.closest('[data-dmfilm],[data-dmsession],[data-dmnew],[data-dmf],[data-dmc],[data-dmgo],[data-dmphoto],[data-dmcnt],[data-dmtoday],[data-dmclose],[data-dmexit],[data-dmnext],[data-dmback],[data-dmarea],[data-dmblock],[data-dmci],[data-dmfp],[data-dmfn],[data-dmwp],[data-dmwn],[data-dmwrapped]'); if(!b) return; const d=b.dataset;
  if(d.dmfilm!==undefined) dmFilm();
  else if(d.dmwrapped!==undefined) dmWrapped();
  else if(d.dmsession!==undefined) dmSession(0);
  else if(d.dmclose!==undefined) dmIntroClose();
  else if(d.dmexit!==undefined){ clearTimeout(DM_FT); clearTimeout(DM_WT); b.closest('.dm-ov').classList.remove('on'); }
  else if(d.dmnew!==undefined){ const room=DM_F!=='all'?DM_F:((doc('dreams').areas||[])[0]||'self'); const bf=listSnap('dreams','list'); const nd=dmMkDream(room,0,false); nd.img=''; nd.steps=[{t:'',m:'',c:false}]; list('dreams','list',0).push(nd); saveList('dreams','list',bf); DM_F='all'; DM_I=dmAll().filter(x=>x&&(x.t!==undefined)).length-1; rerender(); setTimeout(()=>{ const g=document.querySelector('.dm-goal'); if(g) g.focus(); },100); }
  else if(d.dmf){ DM_F=d.dmf; DM_I=0; rerender(); }
  else if(d.dmc){ if(!DM_SKY.swiped) dmGo(+d.dmc); }
  else if(d.dmgo) dmGo(DM_I+ +d.dmgo);
  else if(d.dmphoto!==undefined){ const i=+d.dmphoto, fi=document.createElement('input'); fi.type='file'; fi.accept='image/*'; fi.onchange=()=>{ const f=fi.files[0]; if(!f) return; resizeImage(f).then(src=>{ dmPut('dreams',`list.${i}.img`,src); if(document.getElementById('dmsess').classList.contains('on')) dmSessR(); else rerender(); }).catch(()=>{}); }; fi.click(); }
  else if(d.dmcnt){ const [i,dl]=d.dmcnt.split('|').map(Number), v=Math.max(0,(+getPath(doc('dreams'),`list.${i}.cur`)||0)+dl); dmPut('dreams',`list.${i}.cur`,v); const bb=b.parentElement.querySelector('b'); if(bb){ bb.textContent=v; if(!DM_RM.matches) bb.animate([{transform:'scale(1.4)'},{transform:'none'}],{duration:300}); } }
  else if(d.dmtoday){ const [i,j]=d.dmtoday.split('|'), t=getPath(doc('dreams'),`list.${i}.steps.${j}.t`); if(!t){ toast('Write the step first'); return; } const dk='d'+key(curDay()), bf=listSnap(dk,'ptodo'), l=list(dk,'ptodo',0); if(l.some(x=>x&&x.t===t)){ toast('Already on today\u2019s list'); return; } const slot=l.findIndex(x=>!x||!x.t); if(slot>-1) l[slot]={t}; else l.push({t}); saveList(dk,'ptodo',bf); toast('Added to today\u2019s to do'); b.textContent='\u2713 Today'; }
  else if(d.dmnext!==undefined){ const k=DM_CH()[DM_STEP]; if(k==='areas'&&!(doc('dreams').areas||[]).length){ b.closest('.dm-sw').querySelector('.dm-rooms').animate([{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'none'}],300); return; } DM_STEP++; dmSessR(); }
  else if(d.dmback!==undefined){ DM_STEP=Math.max(0,DM_STEP-1); dmSessR(); }
  else if(d.dmarea){ const D=doc('dreams'), A=(D.areas||[]).slice(), k=d.dmarea, x=A.indexOf(k), bf=listSnap('dreams','list'); if(x>-1){ A.splice(x,1); const l=list('dreams','list',0); for(let q=l.length-1;q>=0;q--) if(l[q]&&l[q].room===k&&!l[q].t) l.splice(q,1); } else if(A.length<5){ A.push(k); [0,1,2].forEach(j=>list('dreams','list',0).push(dmMkDream(k,j,false))); } saveList('dreams','list',bf); dmPut('dreams','areas',A); dmSessR(); }
  else if(d.dmblock){ const D=doc('dreams'), A=(D.blockers||[]).slice(), x=A.indexOf(d.dmblock); x>-1?A.splice(x,1):A.push(d.dmblock); dmPut('dreams','blockers',A); b.classList.toggle('on'); }
  else if(d.dmci){ dmPut('dreams','checkin',d.dmci); dmSessR(); }
  else if(d.dmfp!==undefined){ DM_FI=Math.max(0,DM_FI-1); dmFilmShow(); } else if(d.dmfn!==undefined){ DM_FI++; dmFilmShow(); }
  else if(d.dmwp!==undefined){ DM_WI=Math.max(0,DM_WI-1); dmWShow(); } else if(d.dmwn!==undefined){ DM_WI++; dmWShow(); }
});

/* ---------- hook into the planner's render ---------- */
function dmAfter(){ dmTabs(); if(!document.getElementById('dmsky')){ const c=document.createElement('canvas'); c.id='dmsky'; c.className='dm-sky'; c.setAttribute('aria-hidden','true'); document.body.prepend(c); dmSky(); }
  if(route.v==='dreams'){ requestAnimationFrame(dmLayoutCF); }
  clearInterval(DM_SKY.spot); const sl=[...document.querySelectorAll('.dm-spot .dm-sl')]; if(sl.length>1&&!DM_RM.matches){ let q=0; DM_SKY.spot=setInterval(()=>{ if(!sl[0].isConnected){ clearInterval(DM_SKY.spot); return; } sl[q].classList.remove('on'); q=(q+1)%sl.length; sl[q].classList.add('on'); },5000); }
  if(route.v==='dashboard'&&!document.querySelector('.dm-wrapbtn')){ const nv=sheet.querySelector('.dhrow'); if(nv){ const w=document.createElement('button'); w.className='pill dm-wrapbtn'; w.style.marginLeft='auto'; w.dataset.dmwrapped=''; w.textContent=MONTHS[new Date().getMonth()]+' wrapped'; nv.appendChild(w); } }
}
setTimeout(()=>{ if(!sessionStorage.getItem('dm-intro')){ try{ sessionStorage.setItem('dm-intro','1'); }catch(e){} dmIntro(); } },900);
