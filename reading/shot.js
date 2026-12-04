// Screenshot the reading app locally. Usage: node shot.js <outdir> <hash...>
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const APP=path.resolve(__dirname,'../llp-planner/reading/index.html'), FS=path.resolve(__dirname,'node_modules/@fontsource');
const fontCss=()=>{ let css=''; for(const [fam,dir,ws] of [['Forum','forum',[400]],['Figtree','figtree',[400,500,600]],['Dancing Script','dancing-script',[500,600]]]) for(const w of ws) css+=`@font-face{font-family:'${fam}';font-weight:${w};src:url(https://fonts.local/${dir}/files/${dir}-latin-${w}-normal.woff2) format('woff2')}`; return css; };
(async()=>{ const [out,...hashes]=process.argv.slice(2); fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch(); const errs=[];
 const sizes=(process.env.SIZES||'desk,phone').split(',');
 const VP={desk:{width:1440,height:900,deviceScaleFactor:1.5},phone:{width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true},se:{width:375,height:667,deviceScaleFactor:2,isMobile:true,hasTouch:true},ipad:{width:820,height:1180,deviceScaleFactor:2,hasTouch:true}};
 for(const sz of sizes){ const ctx=await b.newContext({viewport:{width:VP[sz].width,height:VP[sz].height},deviceScaleFactor:VP[sz].deviceScaleFactor,isMobile:!!VP[sz].isMobile,locale:'en-GB',hasTouch:!!VP[sz].hasTouch});
  await ctx.route('**/*',r=>{ const u=r.request().url();
   if(u.startsWith('https://reading.liveloveplanners.com/')&&!u.includes('favicon')) return r.fulfill({path:APP,contentType:'text/html'});
   if(u.startsWith('https://fonts.googleapis.com')) return r.fulfill({body:fontCss(),contentType:'text/css'});
   if(u.startsWith('https://fonts.local/')) return r.fulfill({path:FS+'/'+u.slice(19),contentType:'font/woff2'});
   if(u.includes('openlibrary.org/search.json')) return r.fulfill({contentType:'application/json',body:JSON.stringify({docs:[{title:'The Midnight Orchard',author_name:['Ava Hart'],number_of_pages_median:412,first_publish_year:2025,subject:['Fantasy','Romance']},{title:'The Midnight Orchard: Special Edition',author_name:['Ava Hart'],number_of_pages_median:440,first_publish_year:2026}]})});
   return r.fulfill({status:404,body:''}); });
  const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(sz+': '+e.message));
  for(const h of hashes){ const [hash,act]=h.split('@'); const q=hash.startsWith('?')?hash.split('#')[0]:'?demo&sample', hs=hash.includes('#')?hash.split('#')[1]:hash;
   await p.goto('about:blank'); await p.goto('https://reading.liveloveplanners.com/'+q+'#'+hs); await p.waitForTimeout(500);
   if(act){ for(const a of act.split('+')){ if(a.startsWith('click:')) await p.click(a.slice(6)); else if(a.startsWith('fill:')){const [s,v]=a.slice(5).split('=');await p.fill(s,v);} else if(a.startsWith('press:')) await p.keyboard.press(a.slice(6)); await p.waitForTimeout(350);} }
   const name=(hs+(act?'_'+act.replace(/[^a-z0-9]+/gi,'').slice(0,20):'')).replace(/[^a-z0-9_-]/gi,'_');
   await p.screenshot({path:`${out}/${sz}-${name}.png`,fullPage:sz!=='desk'||!!process.env.FULL}); }
  await ctx.close(); }
 console.log('errors:',errs.length?errs:'none'); await b.close(); })();
