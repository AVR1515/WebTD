const { chromium } = require('playwright');
const out = './v19/'; require('fs').mkdirSync(out, {recursive:true});
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({viewport:{width:1280,height:720}});
  const errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
  await pg.goto('file://'+require('path').resolve(__dirname,'../index.html')); await pg.waitForTimeout(500);
  await pg.screenshot({path: out+'menu.png'});
  await pg.evaluate(() => { startTutorial(); });
  const log = [];
  const shot = async (n) => { await pg.waitForTimeout(150); await pg.screenshot({path: out+n}); };
  // step 0: move
  await pg.keyboard.down('d'); 
  for (let i=0;i<14;i++){ await pg.evaluate(() => { for (let k=0;k<30;k++) update(); }); if (i===2) await shot('tut1.png'); }
  await pg.keyboard.up('d');
  log.push(await pg.evaluate(() => [run.tutStep, Math.round(run.moved)]));
  // shoot
  await pg.mouse.move(900, 300); await pg.mouse.down();
  await pg.evaluate(() => { for (let k=0;k<200;k++) update(); }); await pg.mouse.up();
  log.push(await pg.evaluate(() => [run.tutStep, run.shots]));
  // kill shapes: teleport shapes in front & shoot
  await pg.evaluate(() => { for (let n=0;n<3;n++){ const sh = shapes[n]; sh.x = player.x + 120 + n*10; sh.y = player.y; sh.hp = 0; sh.last = player; } for (let k=0;k<5;k++) update(); });
  log.push(await pg.evaluate(() => [run.tutStep, run.shapesKilled]));
  await pg.evaluate(() => { for (let k=0;k<3;k++) update(); }); await shot('tut_upgrade.png');
  await pg.keyboard.press('1'); await pg.evaluate(() => { for (let k=0;k<3;k++) update(); });
  log.push(await pg.evaluate(() => [run.tutStep, player.level]));
  await shot('tut_class.png');
  await pg.keyboard.press('z'); await pg.evaluate(() => { for (let k=0;k<3;k++) update(); });
  log.push(await pg.evaluate(() => [run.tutStep, player.cls]));
  await pg.keyboard.press('e'); await pg.evaluate(() => { for (let k=0;k<3;k++) update(); });
  log.push(await pg.evaluate(() => [run.tutStep, run.abil]));
  await pg.keyboard.press('t'); await pg.waitForTimeout(100); await pg.keyboard.press('t'); await pg.evaluate(() => { for (let k=0;k<5;k++) update(); });
  log.push(await pg.evaluate(() => [run.tutStep, state, run.over]));
  await pg.evaluate(() => { for (let k=0;k<5;k++) update(); });
  await pg.waitForTimeout(1500); await shot('tut_end.png');
  log.push(await pg.evaluate(() => [state, tutDone, JSON.stringify(achDone), achQueue.length]));
  console.log(JSON.stringify(log));
  // toast + achievements page
  await pg.evaluate(() => { goMenu(); startGame('infinito'); unlock('nivel10'); unlock('primera'); });
  await pg.waitForTimeout(900); await shot('toast.png');
  await pg.evaluate(() => { goMenu(); menuPage = 'logros'; }); await shot('logros.png');
  await pg.evaluate(() => { achPage = 1; }); await shot('logros2.png');
  const m = await b.newContext({viewport:{width:390,height:800}, hasTouch:true, isMobile:true, deviceScaleFactor:2}); const mp = await m.newPage(); mp.on('pageerror', e => errs.push(e.message));
  await mp.goto('file://'+require('path').resolve(__dirname,'../index.html')); await mp.waitForTimeout(400); await mp.screenshot({path: out+'mob_menu.png'});
  await mp.evaluate(() => { menuPage = 'logros'; }); await mp.waitForTimeout(150); await mp.screenshot({path: out+'mob_logros.png'});
  const l = await b.newContext({viewport:{width:740,height:360}, hasTouch:true, isMobile:true, deviceScaleFactor:2}); const lp = await l.newPage(); lp.on('pageerror', e => errs.push(e.message));
  await lp.goto('file://'+require('path').resolve(__dirname,'../index.html')); await lp.waitForTimeout(400); await lp.screenshot({path: out+'land_menu.png'});
  await lp.evaluate(() => { menuPage = 'logros'; }); await lp.waitForTimeout(150); await lp.screenshot({path: out+'land_logros.png'});
  await lp.evaluate(() => { menuPage='main'; startTutorial(); }); await lp.waitForTimeout(300); await lp.screenshot({path: out+'land_tut.png'});
  console.log('errors', errs); await b.close();
})();
