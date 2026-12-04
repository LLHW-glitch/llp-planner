from gen import CSS,crop
cats=[('📅','Plan','#e0789a',['Dashboard','Year','Quarter','Month','Week','Day','Journal','Brain dump','Focus timer','Notes']),
('🎯','Goals &amp; habits','#ef9a6a',['2027 goals','Goal planner','Habit tracker','Vision boards','Project planner','Routines','Priority matrix','Checklists']),
('💷','Money','#d9b54a',['Monthly budget','Paycheck budget','Savings goals','Sinking funds','Debt payoff','Subscriptions','52 week savings','No spend challenge']),
('🏡','Home &amp; life','#56b48a',['Meal planner','Recipes','Shopping list','Cleaning schedule','Travel planner','Event planner','Wishlist','Memories','Contacts','Passwords']),
('🌿','Health &amp; wellness','#4f92d4',['Workout log','Wellness tracker','Water tracker','Weight tracker','Body measurements','30 day challenge','Self-care','Gratitude journal']),
('✨','Seasonal, business &amp; fun','#9b74d2',['Christmas','Wedding','Easter','Halloween','Back to school','Content planner','Income &amp; expenses','Book library','Movie tracker','Series tracker'])]
cards=''.join(f'<div class="cat" style="--c:{c}"><h3><span>{e}</span>{t}</h3><div class="tags">{"".join(f"<em>{x}</em>" for x in l)}</div></div>' for e,t,c,l in cats)
cur='<svg width="34" height="34" viewBox="0 0 24 24" style="position:absolute;right:6px;bottom:-18px;z-index:9"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10l.5-.1V4.5a1.5 1.5 0 0 1 3 0v5.6l.4-.1V6.5a1.5 1.5 0 0 1 3 0V14c0 3.6-2.4 7-6.3 7-2.6 0-4-1-5.6-3.3L4.3 13.5a1.5 1.5 0 0 1 2.4-1.8L9 14z" fill="#fff" stroke="#2b2427" stroke-width="1.3" stroke-linejoin="round"/></svg>'
def step(n,t,inner,c): return f'<div class="st" style="--c:{c}"><p><b>{n}</b>{t}</p><div class="shot">{inner}</div></div>'
def C(img,x,y,w,h,s): return f'<div style="width:{w*s:.0f}px;height:{h*s:.0f}px;border-radius:10px;background:url(shots/{img}.png) -{x*s:.0f}px -{y*s:.0f}px/{1440*s:.0f}px auto no-repeat"></div>'
steps=(step(1,'Open bonus pages',C('laptop-templates',28,166,410,64,0.72),'#e0789a')
 +step(2,'Pick the one you need',C('laptop-templates',28,166,190,234,1.28),'#d9b54a')
 +step(3,'Add it to your planner','<div style="position:relative;display:inline-block">'+C('laptop-goal-add',880,160,197,40,1.6)+cur+'</div>','#4f92d4'))
css=CSS+'''
h1{left:0;right:0;width:auto;top:40px;text-align:center;font-size:62px}h1 em{margin:0 auto;font-size:70px}
.grid{position:absolute;left:44px;width:790px;top:232px;display:grid;grid-template-columns:1fr 1fr;gap:16px}
.cat{background:#fff;border-radius:20px;padding:16px 18px 18px;box-shadow:0 12px 26px rgba(70,40,50,.10);border-top:7px solid var(--c)}
.cat h3{display:flex;align-items:center;gap:9px;font-size:20px;font-weight:700;margin-bottom:11px}
.cat h3 span{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:17px;background:color-mix(in srgb,var(--c) 18%,#fff)}
.tags{display:flex;flex-wrap:wrap;gap:6px}
.tags em{font-style:normal;font-size:14.5px;font-weight:600;color:#3d3337;background:color-mix(in srgb,var(--c) 14%,#fff);border-radius:999px;padding:5px 11px}
.how{position:absolute;left:858px;right:40px;top:232px;bottom:40px;background:#fff;border-radius:22px;padding:20px 20px;box-shadow:0 12px 26px rgba(70,40,50,.10);border-top:7px solid #9b74d2}
.how h3{font-size:22px;font-weight:700;margin-bottom:4px}.how .hs{font-size:15px;color:#6b5d62;margin-bottom:12px}
.st{margin-bottom:22px}.st p{display:flex;align-items:center;gap:9px;font-size:16.5px;font-weight:700;margin-bottom:8px}
.st p b{width:26px;height:26px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font-size:14px}
.shot{border-radius:12px;box-shadow:0 0 0 1.5px #eee3e8;overflow:visible;display:inline-block;padding:4px;background:#fff}
.bar{position:absolute;left:44px;width:790px;bottom:40px;display:flex;justify-content:center;gap:10px;font-size:17px;font-weight:700}
.bar span{background:#fff;border-radius:999px;padding:10px 18px;box-shadow:0 8px 18px rgba(70,40,50,.10)}
'''
html=f'<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head><body><div class="wash"></div><h1>Your whole life,<em>finally in one place</em></h1><div class="grid">{cards}</div><div class="how"><h3>Add pages in one click</h3><p class="hs">Only use what you need. Add more any time.</p>{steps}</div><div class="bar"><span>Core pages</span><span>50+ bonus pages</span><span>Your own sections</span></div></body></html>'
open('03-inside.html','w').write(html)
