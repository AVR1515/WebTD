const { chromium } = require('playwright');
const VP=[['desk',{viewport:{width:1280,height:720}}],['ipadP',{viewport:{width:820,height:1180},hasTouch:true,isMobile:true}],['phoneL',{viewport:{width:844,height:390},hasTouch:true,isMobile:true}],['phoneP',{viewport:{width:390,height:844},hasTouch:true,isMobile:true}]];
(async()=>{const b=await chromium.launch();const res={};
 for(const [n,o] of VP){const c=await b.newContext(o);const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push('c:'+m.text())});
  await pg.addInitScript(()=>{localStorage.setItem('ns_tut','1');localStorage.setItem('ns_lang','es')});await pg.goto('file://'+require('path').resolve(__dirname,'../index.html'));await pg.waitForTimeout(500);
  await pg.evaluate(()=>{for(const k in CLASSES)shipsOwn[k]=1;setMode('infinito');startGame();boostPlayer(8);});await pg.waitForTimeout(1500);
  await pg.screenshot({path:`qa/g_${n}_play.png`});
  await pg.evaluate(()=>{boostPlayer(6)});await pg.waitForTimeout(300);await pg.screenshot({path:`qa/g_${n}_evo.png`});
  await pg.evaluate(()=>{state='tree';treeCenter=true});await pg.waitForTimeout(300);await pg.screenshot({path:`qa/g_${n}_tree.png`});
  await pg.evaluate(()=>{state='paused'});await pg.waitForTimeout(300);await pg.screenshot({path:`qa/g_${n}_pause.png`});
  await pg.evaluate(()=>{state='play';player.hp=0;killTank(player,enemies[0])});await pg.waitForTimeout(500);await pg.screenshot({path:`qa/g_${n}_dead.png`});
  res[n]=errs;await c.close();}
 console.log(JSON.stringify(res));await b.close();})();
