# Builds app/dream.html = live planner (app/index.html) + dream layer. Run from repo root: python3 dream/build.py
import sys
s=open('app/index.html').read()
css=open('dream/layer.css').read(); js=open('dream/layer.js').read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)>=1, 'missing: '+a[:80]
    s=s.replace(a,b,cnt)
rep("<title>Live Love Planner 2027</title>","<title>Live Love Planner 2027 \u00b7 Dream edition</title>")
rep("['year','setup','recipes','meals','money','habits','workout','wellness','vision','templates','dashboard','organise','recurring','brain','focus'].includes(h)","['year','setup','recipes','meals','money','habits','workout','wellness','vision','templates','dashboard','organise','recurring','brain','focus','dreams'].includes(h)")
rep("case 'brain': h=vBrain(); break;","case 'brain': h=vBrain(); break; case 'dreams': h=vDreams(); break;")
rep("requestAnimationFrame(()=>{ rbTpl(); fitAll();","requestAnimationFrame(()=>{ try{ dmAfter(); }catch(e){ console.error(e); } rbTpl(); fitAll();")
rep("${collage}</div>`","${dmSpot()||collage}</div>`")
rep("try{ seedSample(); }","try{ seedSample(); dmSeed(); }")
rep("<script>\n(() => {\nconst YEAR = 2027;","<script>\n(() => {\nconst YEAR = 2027;\n"+js+"\n")
rep("</body></html>","<style>\n"+css+"\n</style>\n</body></html>")
open('app/dream.html','w').write(s); print('built app/dream.html', len(s))
