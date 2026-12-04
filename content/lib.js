const {chromium}=require('playwright'),fs=require('fs');
module.exports=async function(htmlPath,outDir,url){
const html=fs.readFileSync(htmlPath,'utf8');const W=1440,H=900;
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:W,height:H},recordVideo:{dir:outDir,size:{width:W,height:H}}});
await ctx.addInitScript(()=>{
  const D=Date, fix=new D('2026-12-04T10:15:00').getTime(), off=fix-D.now();
  window.Date=class extends D{constructor(...a){super(...(a.length?a:[D.now()+off]))} static now(){return D.now()+off}};
  setInterval(()=>{ document.querySelectorAll('body *').forEach(e=>{ if(e.children.length<3&&/^\s*Preview: nothing is saved/.test(e.textContent||'')) e.style.visibility='hidden'; }); },200);
  addEventListener('DOMContentLoaded',()=>{ const c=document.createElement('div'); c.id='fakecur'; c.style.cssText='position:fixed;z-index:2147483647;left:-40px;top:-40px;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:rgba(224,120,154,.35);border:2px solid #e0789a;pointer-events:none;transition:transform .12s'; document.body.appendChild(c);
    addEventListener('mousemove',e=>{c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';},true);
    addEventListener('mousedown',()=>c.style.transform='scale(.7)',true); addEventListener('mouseup',()=>c.style.transform='',true); });
});
const p=await ctx.newPage(); const T0=Date.now(); p.on('pageerror',e=>console.log('ERR',e.message));
await p.route(/jsdelivr|supabase|trial_events|googleapis|gstatic/,r=>r.fulfill({status:200,body:''}));
await p.route('https://app.liveloveplanners.com/**',r=>{const u=new URL(r.request().url());if(u.pathname.startsWith('/sample/')||u.pathname.startsWith('/stickers/'))return r.fulfill({status:200,contentType:u.pathname.endsWith('.webp')?'image/webp':u.pathname.endsWith('.png')?'image/png':'image/jpeg',body:fs.readFileSync('/home/claude/llp-planner/app'+u.pathname)});r.fulfill({status:200,contentType:'text/html',body:html})});
const w=ms=>p.waitForTimeout(ms);
const move=async(x,y,steps=14)=>{await p.mouse.move(x,y,{steps});};
const at=async(sel,i=0)=>{const all=await p.$$(sel);const els=[];for(const x of all) if(await x.isVisible()) els.push(x);const e=els[i];if(!e)throw new Error('missing '+sel);await e.scrollIntoViewIfNeeded();return e.boundingBox();};
const clickEl=async(sel,i=0,dx=.5,dy=.5)=>{const bb=await at(sel,i);await move(bb.x+bb.width*dx,bb.y+bb.height*dy);await w(80);await p.mouse.down();await p.mouse.up();await w(180);};
const typeIn=async(sel,txt,i=0,delay=30)=>{await clickEl(sel,i,.15);await p.keyboard.type(txt,{delay});await w(150);};
const set=async v=>{await p.evaluate(v=>{const x=document.createElement('button');x.dataset.set=v;x.hidden=true;document.getElementById('sheet').appendChild(x);x.click();x.remove();},v);};
const go=async(h,ms=500)=>{await p.evaluate(x=>location.hash=x,h);await w(ms);};
const marks=[];const t=()=>(Date.now()-T0)/1000;
const keep={a:null,start(n){this.a=[t(),n]},end(){if(this.a){marks.push({s:this.a[0],e:t(),n:this.a[1]});this.a=null;}}};
const finish=async()=>{keep.end();fs.writeFileSync(outDir+'/marks.json',JSON.stringify(marks));await ctx.close();await b.close();};
await p.goto(url);await w(800);
return {p,w,move,at,clickEl,typeIn,set,go,keep,finish,t,W,H};
};
