from gen import *
steps=[('1','Buy it here on Etsy','#e0789a'),('2','Open your PDF and pop in your order number','#ef9a6a'),('3','Your access code appears straight away','#d9b54a'),('4','Sign in on any device and start planning','#56b48a')]
sc=''.join(f'<div style="display:flex;align-items:center;gap:14px;background:#fff;border-radius:16px;padding:13px 18px;box-shadow:0 10px 22px rgba(70,40,50,.10);border-left:7px solid {c}"><b style="flex:none;width:36px;height:36px;border-radius:50%;background:{c};color:#fff;display:grid;place-items:center;font-size:17px">{n}</b><span style="font-size:18.5px;font-weight:600">{t}</span></div>' for n,t,c in steps)
art=(f'<div style="position:absolute;left:575px;top:96px;width:610px;display:flex;flex-direction:column;gap:11px;z-index:3">{sc}</div>'
 +mac('laptop-dash',520,430,900)+phone('phone-dash',470,520,200))
feature('12-start','','#e0789a','Start planning','straight away','No app to download. No files to sync.',
 ['Works on iPhone, iPad, Android, Mac and Windows','Saves as you type and backs itself up','Lost your phone? Your planner\'s safe','Pay once. No subscription, ever'],art,extra_css='body{overflow:hidden}')
