const fs = require('fs'); const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://'+require('path').resolve(__dirname,'../index.html')); await pg.waitForTimeout(300);
  await pg.evaluate(() => {
    window.LEAF = Object.keys(CLASSES).filter(k => !NEXT[k]);
    window.duel = function(A, B, swap){
      setMode('infinito'); startGame(); shapes.length = 0; enemies.length = 0; enemyRespawns.length = 0; bosses.length = 0; bullets.length = 0; drones.length = 0; pickups.length = 0; arcs.length = 0;
      player.dead = true; crashTimer = 1e9;
      const mk = (cls, x) => { spawnEnemy(); const e = enemies[enemies.length-1]; e.x = x; e.y = WORLD/2; e.vx = e.vy = 0; e.ai = 'veterano';
        e.up = {regen:0,maxHp:0,bdmg:0,bspd:0,reload:0,move:0}; e.level = 1; e.xp = 0; e.points = 0; e.score = 0; e.r = 26;
        for (let i = 1; i < 20; i++) gainXp(e, xpNeed(e.level)); e.cls = cls; e.hp = e.maxHp = derived(e).maxHp; e.points = 0; const ks = Object.keys(UP_W); let n = 19; const order = ['bdmg','reload','maxHp','regen','bspd','move']; for (let i = 0; i < 19; i++){ const k = order[i % 6]; if (e.up[k] < 7) e.up[k]++; else e.up[order[(i+1)%6]]++; }
        e.hp = e.maxHp = derived(e).maxHp; return e; };
      const e1 = mk(swap ? B : A, 1200), e2 = mk(swap ? A : B, 1800);
      const eA = swap ? e2 : e1, eB = swap ? e1 : e2;
      for (let t = 0; t < 3600; t++){ update(); enemyRespawns.length = 0; if (enemies.length < 2) break; }
      const alive = [e1, e2].filter(e => enemies.includes(e));
      if (alive.length === 1) return alive[0] === eA ? 1 : 0;
      if (alive.length === 0) return .5;
      const fa = eA.hp/eA.maxHp, fb = eB.hp/eB.maxHp; return Math.abs(fa - fb) < .05 ? .5 : fa > fb ? 1 : 0;
    };
  });
  const L = await pg.evaluate(() => LEAF); const mult = {}; L.forEach(k => mult[k] = 1); const hist = []; 
  const rates = async () => { const W = {}; L.forEach(k => W[k] = [0, 0]);
    for (let i = 0; i < L.length; i++) for (let j = i+1; j < L.length; j++) {
      let r = 0; for (const sw of [false, true]) r += await pg.evaluate(([a,b,s]) => duel(a,b,s), [L[i], L[j], sw]);
      W[L[i]][0] += r; W[L[i]][1] += 2; W[L[j]][0] += 2 - r; W[L[j]][1] += 2; }
    const rate = {}; L.forEach(k => rate[k] = W[k][0]/W[k][1]*100); return rate; };
  const sdOf = (rate) => Math.sqrt(L.reduce((a, k) => a + (rate[k]-50)**2, 0)/L.length);
  const show = (tag, rate) => console.log(tag, 'sd', sdOf(rate).toFixed(1), Object.entries(rate).sort((a,b)=>b[1]-a[1]).map(([k,v]) => k+':'+v.toFixed(0)).join(' '));
  const M = {}; L.forEach(k => M[k] = 1);
  const applyM = async (k, f) => pg.evaluate(([k, f]) => { const c = CLASSES[k]; c.dm *= f; if (c.drone && c.drone.kind !== 'guard'){ c.drone.dmg *= f; c.drone.hp *= f; c.drone.max = Math.max(2, c.drone.max*Math.pow(f, .6)); } else if (c.drone){ c.drone.dmg *= f; } if (c.turrets) c.turrets.forEach(q => q.dm *= f); if (c.bolt) c.bolt.dm *= f; }, [k, f]);
  const it = +process.env.ITERS || 4;
  for (let n = 0; n < it; n++){
    const rate = await rates(); show('ITER' + n, rate); fs.writeFileSync('./bal_M.json', JSON.stringify(M));
    if (sdOf(rate) < 7) break;
    for (const k of L){ const r = Math.max(12, Math.min(88, rate[k])); const f = Math.pow(50 / r, .4); M[k] *= f; await applyM(k, f); }
  }
  const rate = await rates(); show('FINAL', rate); fs.writeFileSync('./bal_M.json', JSON.stringify(M)); console.log('M', JSON.stringify(M)); console.log(errs.slice(0,3)); await b.close();
})();
