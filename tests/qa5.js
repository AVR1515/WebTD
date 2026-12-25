const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const res={};
 for(const [n,o] of [['desk',{viewport:{width:1280,height:720}}],['phoneL',{viewport:{width:844,height:390},hasTouch:true,isMobile:true}]]){
  const c=await b.newContext(o);const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push('c:'+m.text())});
  await pg.addInitScript(()=>{localStorage.setItem('ns_tut','1');localStorage.setItem('ns_lang','es')});await pg.goto('file://'+require('path').resolve(__dirname,'../index.html'));await pg.waitForTimeout(400);await pg.evaluate(()=>{SPLASH.done=true});
  const shot=async(k)=>{await pg.waitForTimeout(500);await pg.screenshot({path:`qa/x_${n}_${k}.png`});};
  await pg.evaluate(()=>{setMode('lab');startGame();});await pg.waitForTimeout(800);await shot('lab');
  await pg.evaluate(()=>{state='labpick'});await shot('labpick');
  await pg.evaluate(()=>{startGame('tutorial')});await pg.waitForTimeout(900);await shot('tut');
  await pg.evaluate(()=>{setMode('jefes');startGame();boostPlayer(10);spawnBoss(JEFES_ORDER[0]);bosses[0].x=player.x+380;bosses[0].y=player.y});await pg.waitForTimeout(1500);await shot('boss');
  await pg.evaluate(()=>{setMode('oleadas');startGame();});await pg.waitForTimeout(3500);await shot('wave');
  await pg.evaluate(()=>{setMode('reloj');startGame();});await pg.waitForTimeout(800);await shot('reloj');
  await pg.evaluate(()=>{setMode('equipos');startGame();});await pg.waitForTimeout(800);await shot('equipos');
  await pg.evaluate(()=>{setMode('infinito');startGame();finishRun(true)});await pg.waitForTimeout(2500);await shot('win');
  await pg.evaluate(()=>{setMode('infinito');startGame();finishRun(false)});await pg.waitForTimeout(2500);await shot('lose');
  res[n]=errs;await c.close();}
 console.log(JSON.stringify(res));await b.close();})();
