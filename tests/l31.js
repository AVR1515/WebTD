const { chromium } = require('playwright');
const out = './v31/';
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({viewport:{width:1280,height:720}});
  const errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
  await pg.goto('file://'+require('path').resolve(__dirname,'../index.html')); await pg.waitForTimeout(500);
  await pg.evaluate(() => { setMode('lab'); }); await pg.waitForTimeout(200); await pg.screenshot({path: out+'menu.png'});
  await pg.evaluate(() => startGame()); await pg.waitForTimeout(300);
  console.log(await pg.evaluate(() => [state, run.mode, player.level, WORLD, enemies.length]));
  await pg.screenshot({path: out+'pick.png'});
  // click card by position: use uiButtons
  await pg.evaluate(() => { const b = uiButtons.find(b => b.lab); window._n = uiButtons.filter(b => b.lab).length; });
  await pg.evaluate(() => setLabShip('arsenal')); await pg.waitForTimeout(100);
  await pg.evaluate(() => { for (let i = 0; i < 30; i++) update(); useAbility(); for (let i = 0; i < 25; i++) update(); mouse.x = W/2 + 200; mouse.y = H/2; mouse.down = true; });
  await pg.waitForTimeout(500); await pg.screenshot({path: out+'arsenal.png'});
  // test every ship: set, shoot, ability, run updates, no errors
  const r = await pg.evaluate(() => { const bad = []; for (const k of labList()){ setLabShip(k); mouse.down = true; for (let i = 0; i < 120; i++){ if (i % 30 === 0) useAbility(); update(); } if (player.dead || player.hp < player.maxHp*.99) bad.push(k); } return [labList().length, bad, enemies.length]; });
  console.log(JSON.stringify(r));
  await pg.evaluate(() => { labBoss(); labRival(); labShapes(); labDummies(3); for (let i = 0; i < 60; i++) update(); labClear(); });
  await pg.evaluate(() => goMenu()); console.log(await pg.evaluate(() => [state, WORLD, SIZES[sizeId].w]));
  console.log('errors', errs); await b.close();
})();
