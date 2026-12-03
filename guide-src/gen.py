import html, sys
sys.path.insert(0,'.')
from content import GROUPS
base=open('base.css').read()
E_=lambda t: t  # content already HTML-safe (uses &amp; where needed)
side=''.join(f'<a href="#{g[0]}">{g[1].replace(" templates","")}</a>' for g in GROUPS)
toc=side
secs=[]
for gid,gname,gintro,pages in GROUPS:
  cards=[]
  from PIL import Image
  for slug,img,title,what,feats,tip in pages:
    sl=slug.replace('-open','')
    w,h=Image.open('/home/claude/llp-planner/app/guide/pages/img/'+sl+'.jpg').size
    fl=''.join(f'<li><i>{n}</i><div><b>{l}</b><span>{d}</span></div></li>' for n,(l,d) in enumerate(feats,1))
    short=gname.replace(' templates','').replace('Your ','')
    tiph=f'<div class="tip">{tip}</div>' if tip else ''
    from content import WHERE, STAYS
    wh=WHERE.get(sl,STAYS)
    whh=f'<div class="where"><b>Where it shows up</b><span>{wh}</span></div>'
    cards.append(f'<article class="pg" id="p-{sl}"><h3>{title}</h3><p class="what">{what}</p><figure class="shot"><img src="/guide/pages/img/{sl}.jpg" alt="{html.escape(title)} page with numbered labels" width="{w//2}" height="{h//2}" loading="lazy"></figure><ol class="feat">{fl}</ol>{whh}{tiph}<div class="pgnav"><a href="#{gid}">&uarr; Back to {short}</a><a href="#top">Back to the top</a></div></article>')
  jump=''.join(f'<a href="#p-{p[0].replace("-open","")}">{p[2]}</a>' for p in pages)
  secs.append(f'''<section class="part" id="{gid}"><div class="wrap"><h2>{gname}</h2>{f'<p class="intro">{gintro}</p>' if gintro else ''}<nav class="jump" aria-label="{gname}">{jump}</nav>{''.join(cards)}</div></section>''')
extra='''
.pg{padding:34px 0 26px;border-top:1px solid var(--line)}
.pg h3{font-family:'Cormorant Garamond',Georgia,serif;font-size:32px;font-weight:600;margin:0 0 4px;color:var(--ink)}
.pg .what{color:var(--soft);margin:0 0 16px;font-size:16.5px}
.shot{margin:0 0 18px;border-radius:14px;overflow:hidden;border:1px solid #e9dfe3;box-shadow:0 18px 40px rgba(120,60,80,.12);background:#fff}
.shot img{display:block;width:100%;height:auto}.shot a{display:block}.shot figcaption{display:none}
.feat{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.feat li{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;background:#fff;border:1px solid var(--line);border-radius:14px;font-size:14.5px;color:var(--soft);line-height:1.45}
.feat li i{flex:none;width:28px;height:28px;border-radius:50%;background:var(--pink);color:#fff;font-style:normal;font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.18)}
.feat b{display:block;color:var(--ink);font-weight:600;font-size:15px;margin-bottom:1px}
.pg .tip{margin-top:12px}
.where{margin-top:12px;display:flex;gap:12px;align-items:flex-start;background:#fff7e9;border:1px solid #f3dcb3;border-radius:14px;padding:12px 16px;font-size:14.5px;color:var(--soft);line-height:1.5}
.where b{flex:none;color:#a8742a;font-weight:600}
.where span b{color:var(--ink)}
@media (max-width:720px){.where{flex-direction:column;gap:2px}}
.pgnav{display:flex;flex-wrap:wrap;gap:10px 18px;margin-top:16px;font-size:14px}
.pgnav a{color:var(--pinkd);font-weight:600;text-decoration:none}
.pgnav a:hover{text-decoration:underline}
.jump{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px}
.jump a{font-size:13.5px;text-decoration:none;color:var(--pinkd);background:var(--blush2);border:1px solid var(--line);padding:6px 12px;border-radius:999px}
.jump a:hover{background:var(--blush)}
.back{display:inline-block;margin-top:14px;color:var(--pinkd);font-weight:600;text-decoration:none}
[id]{scroll-margin-top:24px}
@media (max-width:1099px){[id],.pg{scroll-margin-top:70px}}
@media (max-width:720px){.shot figcaption{display:block;text-align:center;font-size:12.5px;color:var(--muted);padding:7px 0 8px;border-top:1px solid var(--line)}.feat{grid-template-columns:1fr}.pg h3{font-size:27px}}
.hero{padding-bottom:40px}
'''
fix='''<script>(function(){var off=function(){return innerWidth<1100?70:24};function go(el,b){scrollTo({top:el.getBoundingClientRect().top+scrollY-off(),behavior:b})}
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href');if(id.length<2)return;var el=document.querySelector(id);if(!el)return;e.preventDefault();
var imgs=[].slice.call(document.images).filter(function(i){return i.loading==='lazy'&&(i.compareDocumentPosition(el)&4)});imgs.forEach(function(i){i.loading='eager'});go(el,'smooth');
var t0=Date.now();imgs.forEach(function(i){if(!i.complete)i.addEventListener('load',function(){if(Date.now()-t0<4000)go(el,'auto')},{once:true})});setTimeout(function(){go(el,'auto')},900);history.replaceState(null,'',id)});
if(location.hash){var el=document.querySelector(location.hash);if(el){[].slice.call(document.images).forEach(function(i){if(i.compareDocumentPosition(el)&4)i.loading='eager'});addEventListener('load',function(){go(el,'auto')})}}})();</script>'''
page=f'''<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Every Page Explained · Your 2027 Planner</title>
<meta name="description" content="Every bonus template, notes page and extra page in your Live Love Planners 2027 online planner, with what each part does.">
<link rel="icon" href="/icon-192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>{base}{extra}</style></head>
<body>
<nav class="side" aria-label="Contents"><a class="sbrand" href="#top">Every page explained</a><a href="/guide/"><b>‹</b>Back to the main guide</a>{side}<a class="sopen" href="/">Open my planner</a></nav>
<header class="hero" id="top"><div class="wrap"><div class="brand">Live Love Planners</div><h1>Every page, <em>explained</em></h1>
<p class="lead">Every bonus template, notes page and extra page in your planner, with what each part does. Every screenshot is numbered, and the numbers match the notes underneath. Tap a page name to jump straight to it.</p>
<div class="btns"><a class="btn" href="/">Open my planner</a><a class="btn ghost" href="/guide/">Back to the main guide</a></div></div></header>
<nav class="toc" aria-label="Sections"><div class="wrap">{toc}</div></nav>
<section class="part" id="how"><div class="wrap"><h2>How bonus templates work</h2>
<div class="step c2"><div class="txt"><div class="howto"><div><b>1</b><span>Tap the <b>+</b> at the top of your planner, then <b>Bonus templates</b>.</span></div><div><b>2</b><span>Tap any template to open it. You can start using it straight away.</span></div><div><b>3</b><span>Want one in a particular month? Tap <b>+ Add a copy to my planner</b> and choose where it goes. Add as many copies as you like.</span></div><div><b>4</b><span><b>Back to templates</b> takes you to the full list. <b>Organise my pages</b> lets you move pages around.</span></div></div>
<div class="tip">Everything saves as you type, on every page.</div></div></div>
</div></section>
{''.join(secs)}
<section class="part" id="help"><div class="wrap"><h2>Still stuck?</h2><p class="intro">Just reply to any of my emails, or email <a href="mailto:hello@liveloveplanners.com">hello@liveloveplanners.com</a>. It comes straight to me. Christina x</p><a class="btn" href="/guide/">Back to the main guide</a></div></section>
<a href="#top" class="totop" id="totop" aria-label="Back to the top">&uarr;<span>Top</span></a>
<script>(function(){{var b=document.getElementById('totop');function f(){{b.classList.toggle('show',scrollY>700)}}addEventListener('scroll',f,{{passive:true}});f()}})();</script>
{fix}
</body></html>'''
open('/home/claude/llp-planner/app/guide/pages/index.html','w').write(page)
print(len(page))
