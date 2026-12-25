const { chromium, devices } = require('playwright');
const VP=[['desk',{viewport:{width:1280,height:720}}],['ipadP',{viewport:{width:820,height:1180},hasTouch:true,isMobile:true}],['phoneL',{viewport:{width:844,height:390},hasTouch:true,isMobile:true}],['phoneP',{viewport:{width:390,height:844},hasTouch:true,isMobile:true}]];
const PAGES=['main','setup','logros','ajustes','hangar','naves','desafios','modos','controles','acces','records','datos','online'];
(async()=>{const b=await chromium.launch();const all={};
 for(const [n,o] of VP){const c=await b.newContext(o);const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push('c:'+m.text())});
  await pg.addInitScript(()=>{localStorage.setItem('ns_tut','1');localStorage.setItem('ns_lang','es')});await pg.goto('file://'+require('path').resolve(__dirname,'../index.html'));await pg.waitForTimeout(500);await pg.evaluate(()=>{SPLASH.done=true});
  for(const p of PAGES){await pg.evaluate(p=>{state='menu';menuPage=p},p);await pg.waitForTimeout(250);await pg.screenshot({path:`qa/${n}_${p}.png`});}
  all[n]=errs;await c.close();}
 console.log(JSON.stringify(all));await b.close();})();
