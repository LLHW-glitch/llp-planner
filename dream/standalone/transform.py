# Turns src-v2.html (the dream house prototype) into src.html: planner fonts, hosted images,
# calendar reminders, + Today on dream steps, tap-through links. Run: python3 transform.py
s=open('src-v2.html').read()
def r(a,b,cnt=1):
    global s
    assert a in s, 'MISSING '+a[:70]
    s=s.replace(a,b,cnt)
r('family=Instrument+Serif:ital@0;1&family=Figtree:wght@400;500;600&display=swap','family=Forum&family=Figtree:ital,wght@0,400;0,500;0,600;1,400&family=Dancing+Script:wght@500;600&display=swap')
r("--d:'Instrument Serif',Georgia,serif}","--d:'Forum',Georgia,serif;--sc:'Dancing Script',cursive}")
r(".brand{font-family:var(--d);font-style:italic;font-size:26px;color:var(--a)}",".brand{font-family:var(--sc);font-size:30px;color:var(--a)}")
r(".intro-sub{font-family:var(--d);font-style:italic;",".intro-sub{font-family:var(--sc);")
r(".chap{font-family:var(--d);font-style:italic;color:var(--a);font-size:22px;",".chap{font-family:var(--sc);color:var(--a);font-size:26px;")
r(".aff{font-family:var(--d);font-style:italic;font-size:26px;",".aff{font-family:var(--sc);font-size:28px;")
r("padding:24px 24px 120px;text-align:center;font-family:var(--d);font-style:italic;","padding:24px 24px 120px;text-align:center;font-family:var(--sc);")
r('font-family="Instrument Serif"','font-family="Forum"')
r("<script>/*IMGS*/</script>","<script>const IMG={money:'/sample/vision/sunset.jpg',self:'/sample/vision/toast.jpg',home:'/sample/vision/tulips.jpg',love:'/sample/vision/rose.png',career:'/sample/vision/madeformore.png'};</script>")
r("const src=d=>!d||!d.img?'':d.img.startsWith('data:')?d.img:imgOf(d.img);","const src=d=>!d||!d.img?'':/^(data:|\\/)/.test(d.img)?d.img:imgOf(d.img);")
r(".muted{color:var(--soft);font-size:14px}",""".muted{color:var(--soft);font-size:14px}
.calb{flex:none;width:30px;height:30px;border-radius:50%;display:inline-grid;place-items:center;color:var(--a);background:rgba(255,255,255,.7);border:1px solid var(--line);text-decoration:none}
.calb svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.calb:hover{background:#fff}
.tod{flex:none;border:1px solid var(--line);background:rgba(255,255,255,.7);color:var(--a);border-radius:999px;font-size:12px;padding:4px 10px;min-height:30px}
.toast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:90;background:var(--deep);color:#fff;padding:10px 18px;border-radius:999px;font-size:14px;animation:fadeup .4s}""")
r("const money=n=>","""const CALSVG='<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M12 13v4M10 15h4"/></svg>';
const calB=(p,k,h,fixed)=>`<a class="calb" href="#" target="_blank" rel="noopener" data-cal="${esc(p)}|${k}|${h}" ${fixed?`data-ct="${esc(fixed)}"`:''} title="Add a reminder to my calendar" aria-label="Add a reminder to my calendar">${CALSVG}</a>`;
function calHref(t,k,h,len){const s=k.replace(/-/g,'')+'T'+String(h).padStart(2,'0')+'0000',em=h*60+(len||30),e=k.replace(/-/g,'')+'T'+String(Math.floor(em/60)).padStart(2,'0')+String(em%60).padStart(2,'0')+'00';
 return S.cal==='apple'?`/api/ics?t=${encodeURIComponent(t)}&s=${s}&e=${e}&u=${encodeURIComponent(location.origin+location.pathname)}`:`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(t)}&dates=${s}/${e}`}
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2400)}
const money=n=>""")
r("document.addEventListener('input',e=>{const t=e.target;if(t.dataset.b)","""document.addEventListener('click',e=>{const a=e.target.closest('[data-cal]');if(!a)return;const[p,k,h]=a.dataset.cal.split('|'),t=a.dataset.ct||get(p);if(!t||!String(t).trim()){e.preventDefault();toast('Write something first, then add the reminder');return}a.href=calHref(String(t),k,+h);if(S.cal==='apple'){a.removeAttribute('target')}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-today]');if(!b)return;const[di,si]=b.dataset.today.split('-').map(Number),t=S.dreams[di].steps[si].t;if(!t){toast('Write the step first');return}const P=S.days[TK]=S.days[TK]||{},L=P.todo=P.todo||[];if(L.includes(t)){toast('Already on today\\u2019s list');return}const i=L.findIndex(x=>!x);if(i>-1)L[i]=t;else L.push(t);save();b.textContent='\\u2713 Today';toast('Added to today\\u2019s to do')});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.b)""")
r("""if(sc.sched)out.push(panel('Schedule',`<div class="sched">${HOURS.map(h=>`<span class="t">${hl(h)}</span>${ck(b+'.sd.'+h,'Done')}${inp(b+'.sched.'+h,'')}`).join('')}</div>`""","""if(sc.sched)out.push(panel('Schedule',`<div class="sched" style="grid-template-columns:auto 30px minmax(0,1fr) 30px">${HOURS.map(h=>`<span class="t">${hl(h)}</span>${ck(b+'.sd.'+h,'Done')}${inp(b+'.sched.'+h,'')}${calB(b+'.sched.'+h,k,h)}`).join('')}</div><p class="muted" style="font-size:12px;margin:8px 0 0">Type your plan, then tap the calendar to add a reminder.</p>`""")
r("""function pageR(d,i){const n=d.steps.filter(x=>x.done).length;return d.steps.map((st,si)=>`<div class="stp ${st.done?'done':''}"><button class="ck round ${st.done?'on':''}" data-step="${i}-${si}" aria-label="Done"></button>${inp(`dreams.${i}.steps.${si}.t`,'A tiny step')}${inp(`dreams.${i}.steps.${si}.m`,'5 min','m')}</div>`).join('')""","""function pageR(d,i){const n=d.steps.filter(x=>x.done).length;return d.steps.map((st,si)=>`<div class="stp ${st.done?'done':''}" style="grid-template-columns:24px minmax(0,1fr) 54px auto 30px"><button class="ck round ${st.done?'on':''}" data-step="${i}-${si}" aria-label="Done"></button>${inp(`dreams.${i}.steps.${si}.t`,'A tiny step')}${inp(`dreams.${i}.steps.${si}.m`,'5 min','m')}<button class="tod" data-today="${i}-${si}">+ Today</button>${calB(`dreams.${i}.steps.${si}.t`,TK,9)}</div>`).join('')""")
r("""<p class="muted" style="margin:8px 0 0">Check in on ${esc(S.checkin.toLowerCase())} each month.</p>""","""<div class="row" style="margin-top:8px"><span class="muted" style="flex:1">Check in on ${esc(S.checkin.toLowerCase())} each month.</span>${calB('',`2027-${String(MONTHS.indexOf(d.due)+1).padStart(2,'0')}-${new Date(2027,MONTHS.indexOf(d.due)+1,0).getDate()}`,9,'Dream deadline: '+d.t)}</div>""")
r("""<input class="ln" type="date" data-b="tasks.${j}.due" value="${esc(t.due||'')}" style="width:150px" aria-label="Due date">""","""<input class="ln" type="date" data-b="tasks.${j}.due" value="${esc(t.due||'')}" style="width:150px" aria-label="Due date">${calB('tasks.'+j+'.t',t.due||TK,9)}""")
r("""dates.map((_,j)=>`<div class="row">${inp(b+'.dates.'+j+'.d','Day','ln" style="width:56px')}${inp(b+'.dates.'+j+'.t','')}</div>`).join('')""","""dates.map((x,j)=>`<div class="row">${inp(b+'.dates.'+j+'.d','Day','ln" style="width:56px')}${inp(b+'.dates.'+j+'.t','')}${calB(b+'.dates.'+j+'.t',mk+'-'+String(+(x&&x.d)||1).padStart(2,'0'),9)}</div>`).join('')""")
r("""<div class="ss"><p class="lbl">Your name</p>""","""<div class="ss"><p class="lbl">My calendar (for reminders)</p><div class="pills" id="st-cal"></div></div>
  <div class="ss"><p class="lbl">Your name</p>""")
r("""$('#st-name').value=S.name}""","""$('#st-name').value=S.name;$('#st-cal').innerHTML=[['google','Google Calendar'],['apple','Apple Calendar']].map(([k,l])=>`<button class="pill ${(S.cal||'google')===k?'sel':''}" data-calc="${k}">${l}</button>`).join('')}""")
r("""if(b.dataset.tab)S.tabs[b.dataset.tab]=S.tabs[b.dataset.tab]?0:1;""","""if(b.dataset.tab)S.tabs[b.dataset.tab]=S.tabs[b.dataset.tab]?0:1;if(b.dataset.calc){S.cal=b.dataset.calc;save();openSheet();return}""")
r("""return `<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line)">""","""return `<div class="row" data-open-day="${u.k}" role="button" tabindex="0" style="padding:6px 0;border-bottom:1px solid var(--line);cursor:pointer">""")
r("""document.addEventListener('click',e=>{const b=e.target.closest('[data-go2]');""","""document.addEventListener('click',e=>{const b=e.target.closest('[data-open-day]');if(b){S.cur=b.dataset.openDay;go('today')}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-go2]');""")
r("""HOURS.filter(h=>(p.sched||{})[h]).map(h=>`<span class="t">${hl(h)}</span>${ck(`days.${TK}.sd.${h}`,'Done')}<span>${esc(p.sched[h])}</span>`).join('')""","""HOURS.filter(h=>(p.sched||{})[h]).map(h=>`<span class="t">${hl(h)}</span>${ck(`days.${TK}.sd.${h}`,'Done')}<span class="row" style="justify-content:space-between">${esc(p.sched[h])}${calB(`days.${TK}.sched.${h}`,TK,h)}</span>`).join('')""")
r("const blank=()=>({v:2,","const blank=()=>({v:2,cal:'google',")
r("try{const j=localStorage.getItem('dreamhouse27b')","try{const j=localStorage.getItem('llp-dream27')")
r("localStorage.setItem('dreamhouse27b'","localStorage.setItem('llp-dream27'")
r('<title>My 2027 dream house</title>','<title>My 2027 \u00b7 Live Love Planners</title><link rel="icon" href="/favicon.ico" sizes="any"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><meta name="robots" content="noindex">')
r("c.tabIndex=a?-1:0});","c.tabIndex=a?-1:0;c.classList.toggle('side',a>0)});")
r(".cfnav{",".cfc.side .t,.cfc.side .nt{opacity:0;transition:opacity .4s}\n.cfnav{")
open('src.html','w').write(s); print('ok',len(s))
