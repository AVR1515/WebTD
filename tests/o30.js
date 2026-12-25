const { chromium } = require('playwright');
const out = './v30/';
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({viewport:{width:1280,height:720}, deviceScaleFactor:1});
  const errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
  await pg.goto('file://'+require('path').resolve(__dirname,'../index.html')); await pg.waitForTimeout(500);
  await pg.evaluate(() => {
    window.AP = function(){
      if (player.dead) return;
      for (let i = 0; i < 6 && player.points > 0; i++) doUpgrade(i);
      for (let i = 0; i < 6; i++) pickClass(i % 2);
      const near = (arr, rng) => { let best = null, bd = rng; for (const o of arr){ const d = Math.hypot(o.x-player.x, o.y-player.y); if (d < bd){ bd = d; best = o; } } return best; };
      const tg = bosses[0] || near(enemies, 650) || near(shapes, 900) || near(enemies, 1e9);
      if (!tg) return;
      const dx = tg.x - player.x, dy = tg.y - player.y, d = Math.hypot(dx, dy) || 1;
      mouse.x = W/2 + dx/d*200; mouse.y = H/2 + dy/d*200; mouse.down = true;
      keys.w = keys.a = keys.s = keys.d = false;
      const want = d > 380 ? 1 : d < 260 ? -1 : 0;
      if (want){ if (dx*want > 40) keys.d = true; if (dx*want < -40) keys.a = true; if (dy*want > 40) keys.s = true; if (dy*want < -40) keys.w = true; }
      else { if (dy > 0) keys.a = true; else keys.d = true; }
      if (player.abilCd <= 0 && Math.random() < .02) useAbility();
    };
    window.RUN = function(n){ for (let i = 0; i < n && state === "play"; i++){ if (window.GOD){ player.hp = player.maxHp; player.shield = 100; } AP(); update(); } return [state, run.t, player.score, player.level, player.kills, enemies.length, bosses.length, run.bossesDone, player.dead]; };
  });
  for (const mode of ['oleadas']) {
    await pg.evaluate(() => { window.GOD = false; }); await pg.evaluate(m => { setMode(m); setDiff('normal'); setSize('medio'); startGame(); }, mode);
    let st, t0 = Date.now();
    for (let k = 0; k < 60; k++) {
      st = await pg.evaluate(() => RUN(1500));
      if (k === 1 || k === 6) { await pg.waitForTimeout(150); await pg.screenshot({path: out + 'play_'+mode+k+'.png'}); }
      if (st[0] !== 'play') break;
    }
    console.log(mode, JSON.stringify(await pg.evaluate(()=>[run.wave,run.wstate,waveLeft(),player.dead])), JSON.stringify(st), 'ms', Date.now()-t0);
    await pg.waitForTimeout(1600); await pg.screenshot({path: out + 'end_'+mode+'.png'});
    console.log(JSON.stringify(await pg.evaluate(() => run.result)));
    await pg.evaluate(() => goMenu());
  }
  console.log('errors', errs);
  await b.close();
})();
