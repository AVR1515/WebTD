const { chromium } = require('playwright');
const out = './v34/';
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({viewport:{width:1280,height:720}});
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://'+require('path').resolve(__dirname,'../index.html')); await pg.waitForTimeout(400);
  await pg.evaluate(() => { window.AP = function(){
      if (player.dead) return;
      for (let i = 0; i < 6 && player.points > 0; i++) doUpgrade(i);
      for (let i = 0; i < 6; i++) pickClass(i % 2);
      const near = (arr, rng) => { let best = null, bd = rng; for (const o of arr){ if (friend(player, o)) continue; const d = Math.hypot(o.x-player.x, o.y-player.y); if (d < bd){ bd = d; best = o; } } return best; };
      const tg = near(enemies, 700) || near(shapes, 900) || near(enemies, 1e9); if (!tg) return;
      const dx = tg.x - player.x, dy = tg.y - player.y, d = Math.hypot(dx, dy) || 1;
      mouse.x = W/2 + dx/d*200; mouse.y = H/2 + dy/d*200; mouse.down = true; keys.w = keys.a = keys.s = keys.d = false;
      const want = d > 380 ? 1 : d < 260 ? -1 : 0;
      if (want){ if (dx*want > 40) keys.d = true; if (dx*want < -40) keys.a = true; if (dy*want > 40) keys.s = true; if (dy*want < -40) keys.w = true; }
      if (player.abilCd <= 0 && Math.random() < .02) useAbility(); };
    window.RUN = n => { for (let i = 0; i < n && state === 'play'; i++){ AP(); update(); } return [state, run.t, run.tk && JSON.stringify(run.tk)]; }; });
  await pg.evaluate(() => { setMode('equipos'); setSize('medio'); startGame(); });
  console.log(await pg.evaluate(() => [enemies.filter(e => e.tm==='a').length, enemies.filter(e => e.tm==='b').length, run.tkTarget, player.tm]));
  await pg.evaluate(() => RUN(600)); await pg.waitForTimeout(100); await pg.screenshot({path: out+'juego.png'});
  // player death/revive
  console.log(await pg.evaluate(() => { killTank(player, enemies.find(e => e.tm==='b')); const a = [player.dead, run.rez]; for (let i = 0; i < 250; i++) update(); a.push(player.dead, state); return a; }));
  await pg.evaluate(() => { killTank(player, enemies.find(e => e.tm==='b')); for (let i = 0; i < 20; i++) update(); }); await pg.waitForTimeout(100); await pg.screenshot({path: out+'muerto.png'});
  let st; for (let k = 0; k < 60; k++){ st = await pg.evaluate(() => RUN(1000)); if (st[0] !== 'play') break; }
  console.log(JSON.stringify(st), await pg.evaluate(() => run.result && [run.result.title, run.result.sub, run.result.stars]));
  await pg.waitForTimeout(1600); await pg.screenshot({path: out+'fin.png'});
  // friendly fire check
  console.log(await pg.evaluate(() => { goMenu(); setMode('equipos'); startGame(); const al = enemies.find(e => e.tm==='a'); const hp0 = al.hp; bullets.push({x: al.x, y: al.y, vx: 0, vy: 0, life: 20, owner: player, dmg: 50, r: 10, hp: 1, age: 0}); update(); return [hp0, al.hp]; }));
  console.log(errs); await b.close();
})();
