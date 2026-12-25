const { chromium } = require('playwright');
const out = './v20/';
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({viewport:{width:1280,height:720}});
  const errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
  await pg.goto('file://'+require('path').resolve(__dirname,'../index.html')); await pg.waitForTimeout(500);
  await pg.mouse.move(700, 300); await pg.waitForTimeout(200);
  await pg.screenshot({path: out+'main.png'});
  for (const p of ['setup','ajustes','logros']) { await pg.evaluate(p => { menuPage = p; }, p); await pg.waitForTimeout(150); await pg.screenshot({path: out+p+'.png'}); }
  await pg.evaluate(() => { menuPage = 'main'; setMode('jefes'); startGame(); boostPlayer(6); for (let i=0;i<500;i++) update(); feed('Volt eliminó a Rex'); feed('Piloto eliminó a Nova', true); });
  await pg.waitForTimeout(200); await pg.screenshot({path: out+'hud.png'});
  await pg.evaluate(() => { togglePause(); }); await pg.waitForTimeout(150); await pg.screenshot({path: out+'pause.png'});
  await pg.evaluate(() => { togglePause(); finishRun(true); }); await pg.waitForTimeout(1500); await pg.screenshot({path: out+'end.png'});
  await pg.evaluate(() => { goMenu(); setMode('infinito'); startGame(); killTank(player, null); }); await pg.waitForTimeout(300); await pg.screenshot({path: out+'dead.png'});
  const m = await b.newContext({viewport:{width:390,height:800}, hasTouch:true, isMobile:true, deviceScaleFactor:2}); const mp = await m.newPage(); mp.on('pageerror', e => errs.push(e.message));
  await mp.goto('file://'+require('path').resolve(__dirname,'../index.html')); await mp.waitForTimeout(400); await mp.screenshot({path: out+'mob_main.png'});
  await mp.evaluate(() => { menuPage = 'ajustes'; }); await mp.waitForTimeout(150); await mp.screenshot({path: out+'mob_ajustes.png'});
  const l = await b.newContext({viewport:{width:740,height:360}, hasTouch:true, isMobile:true, deviceScaleFactor:2}); const lp = await l.newPage(); lp.on('pageerror', e => errs.push(e.message));
  await lp.goto('file://'+require('path').resolve(__dirname,'../index.html')); await lp.waitForTimeout(400); await lp.screenshot({path: out+'land_main.png'});
  console.log('errors', errs); await b.close();
})();
