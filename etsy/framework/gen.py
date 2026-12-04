import json,sys
RB=['#e0789a','#ef9a6a','#d9b54a','#56b48a','#4f92d4','#9b74d2']
CSS='''@font-face{font-family:Forum;src:url(fonts/forum.woff2)}
@font-face{font-family:Fig;font-weight:400;src:url(fonts/fig400.woff2)}
@font-face{font-family:Fig;font-weight:600;src:url(fonts/fig600.woff2)}
@font-face{font-family:Fig;font-weight:700;src:url(fonts/fig700.woff2)}
@font-face{font-family:Dance;src:url(fonts/dance.woff2)}
*{box-sizing:border-box;margin:0}
body{width:1250px;height:1000px;overflow:hidden;font-family:Fig,sans-serif;color:#2b2427;position:relative;background:linear-gradient(120deg,#fde3ec 0%,#ffeedd 22%,#fdf5d6 40%,#e2f4ea 60%,#e0eefb 80%,#eee5fb 100%)}
.wash{position:absolute;inset:0;background:radial-gradient(ellipse at 30% 45%,rgba(255,255,255,.8),rgba(255,255,255,0) 65%)}
.kick{position:absolute;left:64px;top:92px;display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--k)}
.kick:before{content:"";width:26px;height:3px;border-radius:3px;background:var(--k)}
h1{position:absolute;left:60px;top:128px;width:520px;font-family:Forum;font-weight:400;font-size:66px;line-height:1.02;color:#2b2427}
h1 em{display:block;font-family:Dance;font-style:normal;font-size:76px;line-height:1.05;padding:2px 0 6px;background:linear-gradient(90deg,#e0789a 0%,#ef9a6a 25%,#d9b54a 45%,#56b48a 65%,#4f92d4 82%,#9b74d2 100%);-webkit-background-clip:text;color:transparent;width:max-content;max-width:560px}
.sub{position:absolute;left:64px;top:318px;width:440px;font-size:20px;line-height:1.45;color:#5f5257}
ul{position:absolute;left:64px;top:392px;width:450px;list-style:none;padding:0;display:flex;flex-direction:column}
li{display:flex;gap:14px;align-items:center;font-size:21px;line-height:1.25;color:#2b2427;font-weight:600;padding:18px 0;border-bottom:1.5px solid rgba(43,36,39,.10)}li:first-child{border-top:1.5px solid rgba(43,36,39,.10)}
li b{color:#2b2427;font-weight:700}
li i{flex:none;width:30px;height:30px;border-radius:50%;background:var(--c);display:grid;place-items:center;box-shadow:0 4px 10px color-mix(in srgb,var(--c) 40%,transparent)}
li i:after{content:"";width:11px;height:6px;border:solid #fff;border-width:0 0 3px 3px;transform:rotate(-45deg) translate(1px,-1px)}
.foot{position:absolute;left:64px;bottom:58px;display:flex;gap:10px}
.foot span{background:#fff;border-radius:999px;padding:9px 16px;font-size:14.5px;font-weight:600;box-shadow:0 6px 14px rgba(70,40,50,.09);display:flex;align-items:center;gap:8px}
.foot span:before{content:"";width:10px;height:10px;border-radius:50%;background:var(--c)}
.mac{position:absolute;z-index:1}
.mac .lid{background:#1d1d1f;border-radius:22px 22px 6px 6px;padding:13px 13px 18px;box-shadow:0 34px 60px rgba(80,40,30,.24),inset 0 0 0 2px #3a3a3d}
.mac .lid img{display:block;width:100%;border-radius:4px}
.mac .base{height:20px;margin:0 -50px;background:linear-gradient(#e9e7ea,#bdbbc0 70%,#8f8d92);border-radius:0 0 22px 22px;position:relative;box-shadow:0 18px 28px rgba(80,40,30,.2)}
.mac .base:before{content:"";position:absolute;left:50%;top:0;width:110px;margin-left:-55px;height:7px;background:#a9a7ac;border-radius:0 0 8px 8px}
.ph{position:absolute;z-index:5;background:#1d1d1f;border-radius:40px;padding:9px;box-shadow:0 30px 50px rgba(60,30,40,.3),inset 0 0 0 2px #3a3a3d}
.ph .scr{border-radius:32px;overflow:hidden;position:relative;background:#fff}
.ph .scr img{display:block;width:100%}
.ph .scr:before{content:"";position:absolute;top:8px;left:50%;width:31%;height:22px;margin-left:-15.5%;background:#1d1d1f;border-radius:20px;z-index:2}
.pad{position:absolute;z-index:1;background:#1d1d1f;border-radius:30px;padding:14px;box-shadow:0 30px 55px rgba(80,40,30,.24),inset 0 0 0 2px #3a3a3d}.pad img{display:block;width:100%;border-radius:16px}
.zc{position:absolute;z-index:6;border-radius:16px;background-repeat:no-repeat;box-shadow:0 22px 44px rgba(70,40,50,.22),0 0 0 6px #fff}
.tag{position:absolute;z-index:7;background:#fff;border-radius:999px;padding:7px 14px;font-size:14px;font-weight:700;box-shadow:0 8px 18px rgba(70,40,50,.15);display:flex;gap:7px;align-items:center;color:#2b2427}
.tag:before{content:"";width:10px;height:10px;border-radius:50%;background:var(--c)}
'''
def crop(img,x,y,w,h,left,top,s=1.0,base=1440):
    return f'<div class="zc" style="left:{left}px;top:{top}px;width:{w*s:.0f}px;height:{h*s:.0f}px;background-image:url(shots/{img}.png);background-size:{base*s:.0f}px auto;background-position:-{x*s:.0f}px -{y*s:.0f}px"></div>'
def mac(img,left,top,w): return f'<div class="mac" style="left:{left}px;top:{top}px;width:{w}px"><div class="lid"><img src="shots/{img}.png"></div><div class="base"></div></div>'
def phone(img,left,top,w,cut=None): 
    h=f'height:{cut}px;' if cut else ''
    return f'<div class="ph" style="left:{left}px;top:{top}px;width:{w}px"><div class="scr" style="{h}"><img src="shots/{img}.png"></div></div>'
def pad(img,left,top,w): return f'<div class="pad" style="left:{left}px;top:{top}px;width:{w}px"><img src="shots/{img}.png"></div>'
def tag(t,left,top,c): return f'<span class="tag" style="--c:{c};left:{left}px;top:{top}px">{t}</span>'
def feature(name,kick,kc,l1,l2,sub,ticks,art,foot=None,extra_css=''):
    import os
    extra_css+=os.environ.get('XCSS','')
    t=''.join(f'<li style="--c:{RB[i%6]}"><i></i><span>{x}</span></li>' for i,x in enumerate(ticks))
    f=''
    if foot: f='<div class="foot">'+''.join(f'<span style="--c:{RB[i*2%6]}">{x}</span>' for i,x in enumerate(foot))+'</div>'
    html=f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}{extra_css}</style></head><body><div class="wash"></div>{f"<p class=\"kick\" style=\"--k:{kc}\">{kick}</p>" if kick else ""}<h1>{l1}<em>{l2}</em></h1><p class="sub">{sub}</p><ul>{t}</ul>{f}{art}</body></html>'
    open(name+'.html','w').write(html)

CAL='<svg viewBox="0 0 24 24" width="22" height="22"><rect x="3" y="5" width="18" height="16" rx="3" fill="#fff" stroke="COL" stroke-width="2"/><path d="M3 10h18" stroke="COL" stroke-width="2"/><path d="M8 3v4M16 3v4" stroke="COL" stroke-width="2" stroke-linecap="round"/><text x="12" y="18.5" text-anchor="middle" font-size="7" font-weight="700" fill="COL" font-family="Fig">4</text></svg>'
def calpop(left,top,title,when):
    g=CAL.replace('COL','#4285f4'); a=CAL.replace('COL','#ff3b30')
    return f'''<div style="position:absolute;z-index:8;left:{left}px;top:{top}px;width:300px;background:#fff;border-radius:20px;padding:16px 18px 18px;box-shadow:0 24px 48px rgba(60,30,40,.25)">
<p style="font-size:12px;font-weight:700;letter-spacing:.12em;color:#9a8e93;text-transform:uppercase">Add to your calendar</p>
<p style="font-size:20px;font-weight:700;margin:6px 0 2px">{title}</p><p style="font-size:14.5px;color:#6b5d62;margin-bottom:14px">{when}</p>
<div style="display:flex;flex-direction:column;gap:8px">
<span style="display:flex;align-items:center;gap:10px;border:1.5px solid #e6e0e3;border-radius:12px;padding:9px 12px;font-size:15.5px;font-weight:600">{g}Google Calendar<b style="margin-left:auto;color:#4285f4">Open ›</b></span>
<span style="display:flex;align-items:center;gap:10px;border:1.5px solid #e6e0e3;border-radius:12px;padding:9px 12px;font-size:15.5px;font-weight:600">{a}Apple Calendar<b style="margin-left:auto;color:#ff3b30">Open ›</b></span></div></div>'''
def dragchip(left,top,text,c='#e0789a'):
    cur='<svg width="34" height="34" viewBox="0 0 24 24" style="position:absolute;right:-14px;bottom:-22px"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10l.5-.1V4.5a1.5 1.5 0 0 1 3 0v5.6l.4-.1V6.5a1.5 1.5 0 0 1 3 0V14c0 3.6-2.4 7-6.3 7-2.6 0-4-1-5.6-3.3L4.3 13.5a1.5 1.5 0 0 1 2.4-1.8L9 14z" fill="#fff" stroke="#2b2427" stroke-width="1.3" stroke-linejoin="round"/></svg>'
    return f'<div style="position:absolute;z-index:9;left:{left}px;top:{top}px;transform:rotate(-4deg);background:#fff;border:2px solid {c};border-radius:12px;padding:10px 16px;font-size:17px;font-weight:600;box-shadow:0 18px 34px rgba(60,30,40,.28);white-space:nowrap">{text}{cur}</div>'
def pop(img,l,t,w,z=6): return f'<img src="shots/{img}.png" style="position:absolute;z-index:{z};left:{l}px;top:{t}px;width:{w}px;border-radius:14px;box-shadow:0 18px 36px rgba(70,40,50,.2),0 0 0 5px #fff">'
def label(t,l,top,c='#9b74d2'): return f'<p style="position:absolute;left:{l}px;top:{top}px;font-size:15px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:{c}">{t}</p>'
def co(l,t,w,title,body,c): return f'<div style="position:absolute;z-index:9;left:{l}px;top:{t}px;width:{w}px;background:#fff;border-radius:18px;padding:14px 16px;box-shadow:0 16px 32px rgba(70,40,50,.18);border-top:7px solid {c}"><b style="display:block;font-size:19px;line-height:1.2">{title}</b>{f"<span style=\'display:block;font-size:15px;line-height:1.35;color:#6b5d62;margin-top:4px\'>{body}</span>" if body else ""}</div>'
def plain(name,l1,l2,sub,art,h1css='',subcss='',emcss=''):
    html=f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}h1{{{h1css}}}.sub{{{subcss}}}h1 em{{{emcss}}}</style></head><body><div class="wash"></div><h1>{l1}<em>{l2}</em></h1><p class="sub">{sub}</p>{art}</body></html>'
    open(name+'.html','w').write(html)
