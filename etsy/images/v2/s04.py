from gen import *
W=lambda n,l,t,w: f'<img src="shots/{n}.png" style="position:absolute;z-index:6;left:{l}px;top:{t}px;width:{w}px;border-radius:14px;box-shadow:0 18px 36px rgba(70,40,50,.2),0 0 0 5px #fff">'
art=(mac('laptop-day-read',575,236,640)+crop('laptop-day-read',41,372,480,160,530,500,0.82)
 +calpop(915,80,'Lunch with Sophie','Fri 4 Dec · 12:00 to 13:00')
 +crop('laptop-day-read',974,178,381,152,905,420,0.85)+tag('Reading journal, built in',925,392,'#e0789a')
 +dragchip(640,540,'Book the dentist')
 +'<p style="position:absolute;left:575px;top:742px;font-size:15px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#9b74d2">Swap in what you want to track</p>'
 +W('m-food',575,776,210)+W('m-ex',797,776,210)+W('m-spend',1019,776,210))
feature('04-day','','#e0789a','Your whole day,','on one page','No more lists in five different apps.',
 ['Priorities you enter once show on your dashboard, week and day','Plans changed? Drag it anywhere you want','One-click Google &amp; Apple Calendar integration','Choose a layout that suits <span style="font-style:italic">your</span> needs','Built-in sticker library with 500+ stickers','Your planner, your way'],art)
