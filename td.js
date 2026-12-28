// =====================================================================
// WebTD — Tower Defense
//   td  = «Tower Defense»: pilotas tu nave Y mandas la defensa.
//   tdc = «TD Comandante»: no pilotas; solo construyes y envías naves.
// Se carga DESPUÉS de game.js (usa sus globales: run, enemies, bullets, CLASSES, ...).
// =====================================================================
const structs = [];                       // bases y torretas (blancos para balas, rayos y explosiones)
const TD_UNITS = [
  {id: 'caza',    nm: 'CAZA',    cls: 'base',    cost: 40,  r: 24, hpx: 1.3, up: {}},
  {id: 'duo',     nm: 'DÚO',     cls: 'duo',     cost: 75,  r: 26, hpx: 1.5, up: {bspd: 1}},
  {id: 'franco',  nm: 'FRANCO',  cls: 'sniper',  cost: 90,  r: 26, hpx: 1.3, up: {bdmg: 1}},
  {id: 'bastion', nm: 'BASTIÓN', cls: 'bastion', cost: 130, r: 30, hpx: 2.6, up: {maxHp: 2}},
  {id: 'colmena', nm: 'COLMENA', cls: 'colmena', cost: 150, r: 28, hpx: 1.7, up: {}},
  {id: 'titan',   nm: 'TITÁN',   cls: 'titan',   cost: 320, r: 36, hpx: 3.6, up: {maxHp: 2, bdmg: 1}},
];
const TD_TURRETS = [
  {id: 'ligera', nm: 'TORRETA', cost: 60,  range: 450, dmg: 12, cd: 13, spd: 13, br: 6, hp: 460},
  {id: 'ratafa', nm: 'RÁFAGA',  cost: 120, range: 360, dmg: 6, cd: 4, spd: 14, br: 5, hp: 400},
  {id: 'canon',  nm: 'CAÑÓN',   cost: 150, range: 600, dmg: 48, cd: 62, spd: 11, br: 10, hp: 560},
];
const TD_BASE_GUN = {range: 500, dmg: 18, cd: 10, spd: 13, br: 7};
const TD_UNLOCK = {caza: 1, duo: 1, franco: 3, bastion: 3, colmena: 5, titan: 8};
const TD_MAX_UNITS = 22;

const tdOn = () => !!run.td && (run.mode === 'td' || run.mode === 'tdc');
const tdDir = tm => { const a = teamBase('a'), b = teamBase('b'), L = Math.hypot(b.x - a.x, b.y - a.y) || 1, ux = (b.x - a.x)/L, uy = (b.y - a.y)/L; return tm === 'a' ? {ux, uy} : {ux: -ux, uy: -uy}; };
const tdClampW = v => Math.max(110, Math.min(WORLD - 110, v));
function tdMakePads(tm){
  const B = teamBase(tm), D = tdDir(tm), k = Math.max(.85, Math.min(1.8, WORLD/3000)), out = [];
  [[240, -175], [240, 175], [440, -205], [440, 205], [650, -220], [650, 220], [880, -195], [880, 195]].forEach(([d, p], i) => {
    out.push({x: tdClampW(B.x + (D.ux*d - D.uy*p)*k), y: tdClampW(B.y + (D.uy*d + D.ux*p)*k), tm, i, s: null}); });
  return out;
}
function tdInit(mode){
  structs.length = 0;
  for (const tm of ['a', 'b']){            // despeja el terreno alrededor de las bases
    const B = teamBase(tm);
    for (let i = rocks.length - 1; i >= 0; i--) if (Math.hypot(rocks[i].x - B.x, rocks[i].y - B.y) < rocks[i].r + 520) rocks.splice(i, 1);
    for (let i = lavas.length - 1; i >= 0; i--) if (Math.hypot(lavas[i].x - B.x, lavas[i].y - B.y) < lavas[i].r + 520) lavas.splice(i, 1);
    for (let i = walls.length - 1; i >= 0; i--){ const w = walls[i]; if (w.x < B.x + 520 && w.x + w.w > B.x - 520 && w.y < B.y + 520 && w.y + w.h > B.y - 520) walls.splice(i, 1); }
  }
  buildNav();
  const D = DIFFS[diffId], A = teamBase('a'), Bb = teamBase('b');
  const T = run.td = {en: 200, wave: 0, wcd: 60*32, q: [], qt: 0, fleet: 0, baseLv: 0, sel: 'ligera', stance: 'def', build: mode === 'tdc', kills: 0, lost: 0, rez: 0,
    pads: {a: tdMakePads('a'), b: tdMakePads('b')}, cam: {x: A.x + 300, y: A.y - 300}, msg: null, msgT: 0, built: 0, spent: 0, hover: null};
  const mk = (tm, B, hp) => { const s = {kind: 'base', struct: true, sides: 6, tm, x: B.x, y: B.y, r: 66, hp, maxHp: hp, vx: 0, vy: 0, level: 1, cd: 30, hit: 0, ang: tm === 'a' ? -.8 : 2.3, lv: 1, name: tm === 'a' ? 'NODO DE MANDO' : 'NODRIZA'}; structs.push(s); return s; };
  { const L = Math.hypot(Bb.x - A.x, Bb.y - A.y), u = tdDir('a'); T.rally = {x: A.x + u.ux*L*.3, y: A.y + u.uy*L*.3}; }
  T.baseA = mk('a', A, 3000); T.baseB = mk('b', Bb, Math.round(3200 * D.eHp));
  tdBuildTurret(T.pads.b[0], 'ligera', true); tdBuildTurret(T.pads.b[1], 'ligera', true);
  player.tm = 'a'; player.cls = 'base';
  if (mode === 'td'){ boostPlayer(3); const p = freeNear(A.x + 140, A.y - 140, 40); player.x = p.x; player.y = p.y; player.shield = 200; }
  else { player.dead = true; player.hp = 0; player.x = A.x; player.y = A.y; }
  zoom = mode === 'tdc' ? .62 : zoom;
  run.adapted = true;
}
function tdFlash(msg){ const T = run.td; T.msg = msg; T.msgT = performance.now(); }
const tdTurretOf = id => TD_TURRETS.find(t => t.id === id) || TD_TURRETS[0];
const tdFleetCost = () => 120*(run.td.fleet + 1);
const tdBaseCost = () => 200*(run.td.baseLv + 1);
const tdIncome = () => 7 + run.td.baseLv*2;
function tdBuildTurret(pad, id, free){
  const T = run.td, def = tdTurretOf(id);
  if (!pad || pad.s) return false;
  if (!free){ if (T.en < def.cost){ tdFlash('Energía insuficiente'); return false; } T.en -= def.cost; T.spent += def.cost; T.built++; }
  const s = {kind: 'turret', struct: true, sides: 6, tm: pad.tm, x: pad.x, y: pad.y, r: 24, hp: def.hp, maxHp: def.hp, vx: 0, vy: 0, level: 1, cd: 20, hit: 0, ang: pad.tm === 'a' ? -.8 : 2.3, lv: 1, T: def, pad};
  pad.s = s; structs.push(s); ring(s.x, s.y, TEAM_COL[pad.tm], 80, 4); if (!free) sfx('upgrade', .8);
  return true;
}
function tdUpgradeTurret(s){
  const T = run.td; if (s.lv >= 3){ tdFlash('Torreta al máximo'); return; }
  const c = Math.round(s.T.cost*.75*s.lv); if (T.en < c){ tdFlash('Energía insuficiente (' + c + ')'); return; }
  T.en -= c; T.spent += c; s.lv++; s.maxHp = Math.round(s.T.hp*(1 + .3*(s.lv - 1))); s.hp = Math.min(s.maxHp, s.hp + s.T.hp*.3); ring(s.x, s.y, '#ffd84a', 100, 5); sfx('level', .6);
}
function tdUnitsAlive(tm){ let n = 0; for (const e of enemies) if (e.fixed && e.tm === tm && !e.dead) n++; return n; }
function tdSetUp(e, f, o){
  const up = {regen: 0, maxHp: 0, bdmg: 0, bspd: 0, reload: 0, move: 0, mast: 0}, u = e.tdDef;
  for (const k in u.up) up[k] = u.up[k];
  up.maxHp = Math.min(7, up.maxHp + f); up.bdmg = Math.min(7, up.bdmg + f); up.reload = Math.min(7, Math.floor(f*.7)); up.move = Math.min(7, Math.floor(f*.5));
  if (o && o.up) for (const k in o.up) up[k] = o.up[k];
  e.up = up;
}
function tdSpawn(tm, u, f, o = {}){
  const B = teamBase(tm), D = tdDir(tm), p = freeNear(B.x + D.ux*170, B.y + D.uy*170, 30), T2 = teamBase(tm === 'a' ? 'b' : 'a');
  const e = {x: p.x, y: p.y, vx: 0, vy: 0, r: o.r || u.r, angle: Math.atan2(D.uy, D.ux), hp: 100, maxHp: 100, cd: 0, score: 0, recoil: 0, level: 1, xp: 0, points: 0,
    up: null, color: TEAM_COL[tm], name: o.nm || u.nm, cls: u.cls, slow: 0, frenzy: 0, aim: {x: 0, y: 0, active: false}, team: 'td' + tm, tm, target: null,
    wander: Math.atan2(T2.y - p.y, T2.x - p.x), think: 0, fixed: true, hpx: o.hpx || u.hpx, tdDef: u, shield: 90};
  tdSetUp(e, f, o); e.maxHp = derived(e).maxHp; e.hp = e.maxHp; enemies.push(e); ring(p.x, p.y, TEAM_COL[tm], 60, 3);
  return e;
}
function tdRefit(){ const T = run.td; for (const e of enemies) if (e.fixed && e.tm === 'a'){ const old = e.maxHp; tdSetUp(e, T.fleet); e.maxHp = derived(e).maxHp; e.hp += Math.max(0, e.maxHp - old); } }
function tdBuy(k){
  const T = run.td; if (!T || run.over || state !== 'play') return;
  if (k.startsWith('u:')){
    const u = TD_UNITS.find(x => x.id === k.slice(2)); if (!u) return;
    if (tdUnitsAlive('a') >= TD_MAX_UNITS){ tdFlash('Flota completa (' + TD_MAX_UNITS + ')'); return; }
    if (T.en < u.cost){ tdFlash('Energía insuficiente'); return; }
    T.en -= u.cost; T.spent += u.cost; tdSpawn('a', u, T.fleet); sfx('drone', .5);
  } else if (k.startsWith('t:')){
    const id = k.slice(2);
    if (run.mode === 'td' && T.build && T.sel === id){ T.build = false; return; }
    T.sel = id; T.build = true; tdFlash('Elige una plataforma libre (o toca una torreta para mejorarla)');
  } else if (k === 'fleet'){
    if (T.fleet >= 5){ tdFlash('Flota al máximo'); return; } const c = tdFleetCost();
    if (T.en < c){ tdFlash('Energía insuficiente (' + c + ')'); return; } T.en -= c; T.spent += c; T.fleet++; tdRefit(); sfx('level', .7); ring(teamBase('a').x, teamBase('a').y, '#ffd84a', 180, 6);
  } else if (k === 'base'){
    if (T.baseLv >= 4){ tdFlash('Base al máximo'); return; } const c = tdBaseCost();
    if (T.en < c){ tdFlash('Energía insuficiente (' + c + ')'); return; } T.en -= c; T.spent += c; T.baseLv++; T.baseA.maxHp += 600; T.baseA.hp += 600; sfx('level', .7); ring(T.baseA.x, T.baseA.y, '#7dff9a', 200, 6);
  } else if (k === 'stance'){
    T.stance = T.stance === 'def' ? 'atk' : 'def'; tdFlash(T.stance === 'atk' ? '¡Tu flota avanza hacia la Nodriza!' : 'Tu flota defiende la línea'); sfx('upgrade', .6);
  } else if (k === 'repair'){
    const c = 90; if (T.baseA.hp >= T.baseA.maxHp - 1){ tdFlash('La base está intacta'); return; }
    if (T.en < c){ tdFlash('Energía insuficiente (' + c + ')'); return; } T.en -= c; T.spent += c; T.baseA.hp = Math.min(T.baseA.maxHp, T.baseA.hp + T.baseA.maxHp*.3);
    for (const s of structs) if (s.tm === 'a' && s.kind === 'turret') s.hp = s.maxHp; sfx('upgrade', .8); ring(T.baseA.x, T.baseA.y, '#7dff9a', 160, 5);
  }
}
function tdUnitDown(t, killer){           // llamada desde killTank para naves de TD
  const T = run.td; if (!T) return;
  if (t.tm === 'b'){
    const g = Math.floor(t.tdDef.cost*.4) + 4; T.en += g; T.kills++; player.score += Math.round(10 + t.tdDef.cost/4);
    floatText(t.x, t.y - 40, '+' + g + ' ⚡', '#ffe27a', 15);
  } else T.lost++;
}
function tdWave(){
  const T = run.td, n = ++T.wave; let budget = 70 + 26*n + Math.max(0, n - 10)*14;
  const f = Math.min(5, Math.floor((n - 1)/3)), pool = TD_UNITS.filter(u => TD_UNLOCK[u.id] <= n), list = [];
  if (n % 5 === 0){ list.push({u: TD_UNITS[5], f, o: {nm: 'DREADNOUGHT', r: 46, hpx: 9, up: {maxHp: 7, bdmg: Math.min(7, 2 + f)}}}); budget -= 260; }
  let guard = 0;
  while (budget >= 40 && list.length < 16 && guard++ < 60){
    const opts = pool.filter(u => u.cost <= budget && !(u.id === 'titan' && (n < 12 ? list.filter(l => l.u.id === 'titan' && !l.o.nm).length >= 1 : false)));
    if (!opts.length) break; let tot = 0; for (const u of opts) tot += 1/Math.sqrt(u.cost); let r = Math.random()*tot, pick = opts[0];
    for (const u of opts){ r -= 1/Math.sqrt(u.cost); if (r <= 0){ pick = u; break; } }
    list.push({u: pick, f}); budget -= pick.cost;
  }
  for (const it of list) T.q.push(it);
  T.wcd = Math.round(60*Math.max(19, 36 - n*.8)); T.qt = 10;
  bossWarn = 140; bossWarnName = 'OLEADA ' + n; bossWarnSub = (n % 5 === 0 ? '¡Llega un DREADNOUGHT! · ' : '') + list.length + ' naves enemigas'; sfx('boss', .6);
  if (n % 2 === 0){ const free = T.pads.b.find(p => !p.s); if (free) tdBuildTurret(free, ['ligera', 'canon', 'ratafa'][(n/2) % 3 | 0], true); }
  for (const s of structs) if (s.tm === 'b' && s.kind === 'turret' && s.lv < 3 && n >= 4*s.lv){ s.lv++; s.maxHp = Math.round(s.T.hp*(1 + .3*(s.lv - 1))); s.hp = s.maxHp; }
  player.score += 25;
}
function tdFire(s, G, mul){
  let best = null, bd = G.range;
  for (const o of [player, ...enemies]){ if (o.dead || o.hp <= 0 || friend(s, o)) continue; const d = Math.hypot(o.x - s.x, o.y - s.y); if (d < bd){ bd = d; best = o; } }
  if (!best){ s.ang += .006; return; }
  const tt = bd/G.spd*.8, ax = best.x + (best.vx || 0)*tt, ay = best.y + (best.vy || 0)*tt; s.ang = Math.atan2(ay - s.y, ax - s.x);
  const fx = Math.cos(s.ang), fy = Math.sin(s.ang); s.cd = G.cd; s.recoil = 5;
  bullets.push({x: s.x + fx*(s.r + 8), y: s.y + fy*(s.r + 8), vx: fx*G.spd, vy: fy*G.spd, life: Math.ceil(G.range/G.spd) + 10, r: G.br, dmg: G.dmg*mul, owner: s, col: TEAM_COL[s.tm], pierce: 0, age: 0});
  if (G.cd > 20 && Math.random() < .6) sfx('shoot', .25);
}

// ---- guía rápida (aparece sola la primera vez y desde PAUSA > AYUDA) ----
const TD_HELP = {
  title: 'CÓMO SE JUEGA',
  common: ['Objetivo: destruye la NODRIZA enemiga antes de que destruyan la tuya.',
    'La energía sube sola. Gástala en naves (se suman a tu flota y atacan solas) y en torretas.',
    'Toca una plataforma libre para construir una torreta; toca una torreta para mejorarla.',
    'Cada cierto tiempo llega una oleada enemiga cada vez más grande. Con ⚔ ATAQUE tu flota avanza hacia la Nodriza; con 🛡 DEFENSA aguanta cerca de tu base.'],
  td: 'Tú pilotas una nave: muévete y dispara para ayudar a tu flota. Si caes, reapareces.',
  tdc: 'No pilotas: arrastra para mover la cámara (o WASD) y usa la rueda o los botones +/− para el zoom.',
  ok: 'ENTENDIDO'
};
function tdHelpSeen(){ try { return localStorage.getItem('ns_tdhelp') === '1'; } catch(e){ return false; } }
function tdHelpClose(){ if (run.td) run.td.help = false; try { localStorage.setItem('ns_tdhelp', '1'); } catch(e){} if (state === 'paused') state = 'play'; }
function tdHelpDraw(){
  uiButtons = [];
  ctx.fillStyle = 'rgba(4,6,18,.78)'; ctx.fillRect(0, 0, W, H);
  const lines = TD_HELP.common.concat([TD_HELP[run.mode] || '']).filter(Boolean), fs = H < 420 ? 12 : 14, lh = fs + 5;
  const pw = Math.min(560, W - 24), tw = pw - 44, ph0 = 56;
  const wr = lines.map(s => wrapText(s, tw - 18, fs + 'px system-ui'));
  const nl = wr.reduce((a, w) => a + w.length, 0), ph = Math.min(H - 16, ph0 + nl*lh + lines.length*9 + 74), px = W/2 - pw/2, py = Math.max(8, H/2 - ph/2);
  panel(px, py, pw, ph, 18, 'rgba(150,172,214,.45)');
  label(TD_HELP.title, W/2, py + 36, 'bold ' + (H < 420 ? 20 : 26) + 'px system-ui', '#fff', 'center', 0);
  let y = py + ph0 + 8;
  wr.forEach((w, i) => { ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.arc(px + 26, y - fs*.35, 3.5, 0, 7); ctx.fill();
    w.forEach((l, j) => { label(l, px + 38, y + j*lh, fs + 'px system-ui', '#e6ebff', 'left', 0); }); y += w.length*lh + 9; });
  btn(W/2 - 100, py + ph - 58, 200, 44, TD_HELP.ok, tdHelpClose, {pulse: true, font: 16});
}

function tdStep(){
  const T = run.td; if (!T || run.over) return;
  if (!T.helpShown){ T.helpShown = 1; if (!tdHelpSeen()){ T.help = true; state = 'paused'; return; } }
  T.en += tdIncome()/60;
  if (--T.wcd <= 0) tdWave();
  if (T.q.length && --T.qt <= 0){ const it = T.q.shift(); tdSpawn('b', it.u, it.f, it.o); T.qt = 22; }
  for (const s of structs){
    if (s.hit > 0) s.hit--; if (s.recoil > 0) s.recoil *= .8; if (--s.cd > 0) continue;
    if (s.kind === 'base') tdFire(s, TD_BASE_GUN, s.tm === 'a' ? 1 + .22*T.baseLv : 1 + .06*T.wave);
    else tdFire(s, s.T, 1 + .45*(s.lv - 1));
  }
  for (let i = structs.length - 1; i >= 0; i--){
    const s = structs[i]; if (s.hp > 0) continue;
    boom(s.x, s.y, TEAM_COL[s.tm], s.kind === 'base' ? 60 : 24); ring(s.x, s.y, TEAM_COL[s.tm], s.kind === 'base' ? 360 : 130, 8); sfx('boom', 1); addShake(s.kind === 'base' ? 24 : 8);
    if (s.kind === 'base'){ finishRun(s.tm === 'b'); return; }
    if (s.pad) s.pad.s = null; structs.splice(i, 1);
  }
  if (run.mode === 'td'){
    if (player.dead){ if (!T.rez) T.rez = 420; else if (--T.rez <= 0){ const A = teamBase('a'), p = freeNear(A.x + 140, A.y - 140, 40);
      Object.assign(player, {dead: false, hp: player.maxHp, es: undefined, esT: 0, shield: 260, x: p.x, y: p.y, vx: 0, vy: 0, abilCd: 0}); T.rez = 0; ring(p.x, p.y, TEAM_COL.a, 200, 8); sfx('level', .8); } }
    else if (Math.hypot(player.x - T.baseA.x, player.y - T.baseA.y) < 260 && player.hp < player.maxHp) player.hp = Math.min(player.maxHp, player.hp + player.maxHp*.004);
  } else {
    const kx = (keys['d'] || keys['arrowright'] ? 1 : 0) - (keys['a'] || keys['arrowleft'] ? 1 : 0), ky = (keys['s'] || keys['arrowdown'] ? 1 : 0) - (keys['w'] || keys['arrowup'] ? 1 : 0);
    if (kx || ky){ T.cam.x += kx*16/zoom; T.cam.y += ky*16/zoom; }
    T.cam.x = Math.max(0, Math.min(WORLD, T.cam.x)); T.cam.y = Math.max(0, Math.min(WORLD, T.cam.y));
  }
}
// ---------- impacto de balas contra estructuras (llamado desde stepBullets) ----------
function tdBulletHit(b){
  for (const s of structs){
    if (s.hp <= 0 || friend(b.owner, s) || b.noHit) continue; if (b.hits && b.hits.has(s)) continue;
    if (Math.hypot(b.x - s.x, b.y - s.y) < s.r + b.r){
      s.hp -= b.dmg; s.hit = 6; if (b.kind !== 'flame' || Math.random() < .2) floatText(b.x, b.y - 10, Math.round(b.dmg), '#fff', 12);
      if (b.pierce > 0){ b.pierce--; (b.hits = b.hits || new Set()).add(s); } else b.life = 0;
      if (s.kind === 'base' && s.tm === 'a' && player.hp > 0){ hurtFlash = Math.max(hurtFlash, .25); }
      return;
    }
  }
}
// ---------- resultado ----------
function tdResult(win){
  const T = run.td, pl = player, secs = run.t/60; let stars = 0, isNew = false;
  if (run.mode === 'tdc') pl.kills = T.kills;
  pl.score += T.wave*30 + (win ? 600 : 0);
  if (win) stars = 1 + (secs < 480 ? 1 : 0) + (T.baseA.hp > T.baseA.maxHp*.6 ? 1 : 0);
  const key = run.mode;
  if (win && (!records[key] || run.t < records[key])){ records[key] = run.t; isNew = true; }
  if (win) unlock('torre');
  return {stars, isNew, title: win ? '¡NODRIZA DESTRUIDA!' : 'TU BASE HA CAÍDO', sub: (win ? 'Victoria' : 'Derrota') + ' · oleada ' + T.wave + ' · bajas enemigas ' + T.kills + ' · naves perdidas ' + T.lost};
}
// ---------- entrada ----------
const tdPtr = {down: false, id: null, x: 0, y: 0, sx: 0, sy: 0, moved: false};
let tdMiniR = null;
function tdWorld(sx, sy){ const c = CAMV; return {x: c.x + sx/c.z, y: c.y + sy/c.z}; }
function tdPtrDown(x, y, id){
  if (!run.td || state !== 'play' || run.over || !tdOn()) return false;
  const T = run.td, cmd = run.mode === 'tdc'; if (!cmd && !T.build) return false;
  if (cmd && tdMiniR && x >= tdMiniR.x && x <= tdMiniR.x + tdMiniR.s && y >= tdMiniR.y && y <= tdMiniR.y + tdMiniR.s){
    T.cam.x = (x - tdMiniR.x)/tdMiniR.s*WORLD; T.cam.y = (y - tdMiniR.y)/tdMiniR.s*WORLD; return true; }
  Object.assign(tdPtr, {down: true, id: id === undefined ? null : id, x, y, sx: x, sy: y, moved: false}); return true;
}
function tdPtrMove(x, y, id){
  const T = run.td; if (!T) return;
  if (tdPtr.down && (id === undefined || id === tdPtr.id)){
    if (!tdPtr.moved && Math.hypot(x - tdPtr.sx, y - tdPtr.sy) > 9) tdPtr.moved = true;
    if (tdPtr.moved && run.mode === 'tdc'){ T.cam.x -= (x - tdPtr.x)/zoom; T.cam.y -= (y - tdPtr.y)/zoom; T.cam.x = Math.max(0, Math.min(WORLD, T.cam.x)); T.cam.y = Math.max(0, Math.min(WORLD, T.cam.y)); }
    tdPtr.x = x; tdPtr.y = y;
  }
  if (!tdPtr.down || id === undefined){ const w = tdWorld(x, y); T.hover = {x: w.x, y: w.y}; }
}
function tdPtrUp(x, y, id){
  if (!tdPtr.down || (id !== undefined && id !== tdPtr.id)) return; tdPtr.down = false;
  if (!tdPtr.moved && run.td && state === 'play') tdClick(x, y);
}
function tdClick(sx, sy){
  const T = run.td, w = tdWorld(sx, sy), tol = 34/CAMV.z;
  for (const s of structs) if (s.tm === 'a' && s.kind === 'turret' && Math.hypot(w.x - s.x, w.y - s.y) < s.r + tol){ tdUpgradeTurret(s); return; }
  let best = null, bd = 60 + tol;
  for (const p of T.pads.a){ if (p.s) continue; const d = Math.hypot(w.x - p.x, w.y - p.y); if (d < bd){ bd = d; best = p; } }
  if (best) tdBuildTurret(best, T.sel); else if (run.mode === 'td') T.build = false;
}
const TD_KEYS = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9'];
function tdKey(e){
  if (!tdOn() || state !== 'play') return false;
  if (run.mode === 'td' && e.key === 'Escape'){ run.td.build = false; return false; }
  const cmd = run.mode === 'tdc'; if (cmd === !!e.shiftKey) return false;
  const i = TD_KEYS.indexOf(e.code);
  if (i >= 0){ tdBuy(i < 6 ? 'u:' + TD_UNITS[i].id : 't:' + TD_TURRETS[i - 6].id); return true; }
  if (e.code === 'KeyQ'){ tdBuy('fleet'); return true; } if (e.code === 'KeyR'){ tdBuy('base'); return true; } if (e.code === 'KeyH'){ tdBuy('repair'); return true; } if (e.code === 'KeyV'){ tdBuy('stance'); return true; }
  return false;
}
addEventListener('wheel', e => { if (state === 'play' && run.td && run.mode === 'tdc'){ zoom = Math.max(.32, Math.min(1.1, zoom*(e.deltaY > 0 ? .92 : 1.09))); } }, {passive: true});
addEventListener('contextmenu', () => { if (run.td && run.mode === 'td') run.td.build = false; });
// ---------- dibujo en el mundo ----------
function tdDrawWorld(vis){
  const T = run.td, now = performance.now(); if (!T) return;
  const sel = tdTurretOf(T.sel);
  for (const p of T.pads.a){
    if (p.s || !vis(p.x, p.y, 60)) continue;
    const near = T.hover && Math.hypot(T.hover.x - p.x, T.hover.y - p.y) < 70, can = T.build;
    ctx.save(); ctx.translate(p.x, p.y); ctx.strokeStyle = near && can ? '#7dff9a' : 'rgba(120,200,255,.55)'; ctx.lineWidth = near && can ? 4 : 2.5; ctx.setLineDash([9, 7]); ctx.lineDashOffset = -now/60;
    ctx.fillStyle = can ? 'rgba(80,200,255,.12)' : 'rgba(80,200,255,.05)'; ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(180,230,255,.8)'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center'; ctx.fillText('+', 0, 5);
    if (near && can){ ctx.strokeStyle = 'rgba(125,255,154,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, sel.range, 0, 7); ctx.stroke(); }
    ctx.restore();
  }
  for (const s of structs){
    if (!vis(s.x, s.y, s.r + 90)) continue;
    const col = TEAM_COL[s.tm], big = s.kind === 'base', hf = Math.max(0, s.hp/s.maxHp);
    ctx.save(); ctx.translate(s.x, s.y);
    if (big){
      ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.fillStyle = 'rgba(6,10,26,.92)'; ctx.strokeStyle = col; ctx.lineWidth = 5;
      ctx.beginPath(); for (let i = 0; i < 6; i++){ const a = i*Math.PI/3 + now/9000, r = s.r; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a)*r, Math.sin(a)*r); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
      ctx.strokeStyle = col; ctx.globalAlpha = .55; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, s.r*.62, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.fillStyle = s.hit > 0 ? '#fff' : col; ctx.beginPath(); ctx.arc(0, 0, s.r*.28 + Math.sin(now/300)*2, 0, 7); ctx.fill();
      ctx.rotate(s.ang); ctx.fillStyle = '#c9d3ea'; ctx.fillRect(s.r*.2 - (s.recoil || 0), -5, s.r*.7, 10);
    } else {
      ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.arc(3, 5, s.r, 0, 7); ctx.fill();
      ctx.fillStyle = s.hit > 0 ? '#fff' : '#12182e'; ctx.strokeStyle = col; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(0, 0, s.r, 0, 7); ctx.fill(); ctx.stroke();
      ctx.rotate(s.ang); ctx.fillStyle = col; const bl = s.r + 10 - (s.recoil || 0), bw = s.T.id === 'canon' ? 11 : s.T.id === 'ratafa' ? 5 : 7;
      ctx.fillRect(2, -bw, bl, bw*2); ctx.fillStyle = '#e8eefc'; ctx.beginPath(); ctx.arc(0, 0, s.r*.4, 0, 7); ctx.fill(); ctx.rotate(-s.ang);
      ctx.fillStyle = '#ffd84a'; for (let i = 0; i < s.lv; i++){ ctx.beginPath(); ctx.arc(-6 + i*6, s.r + 9, 2.4, 0, 7); ctx.fill(); }
    }
    ctx.restore();
    if (hf < .999 || big){ const bw = big ? 120 : 46, by = s.y - s.r - (big ? 22 : 14);
      rr(s.x - bw/2, by, bw, big ? 9 : 5, 3); ctx.fillStyle = 'rgba(0,0,10,.65)'; ctx.fill();
      if (hf > .01){ rr(s.x - bw/2, by, Math.max(4, bw*hf), big ? 9 : 5, 3); ctx.fillStyle = s.tm === 'a' ? (hf > .4 ? '#3fb6ff' : '#ff5f6d') : '#ff6b5f'; ctx.fill(); }
      if (big){ ctx.fillStyle = '#e6ecff'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center'; ctx.fillText(s.name + '  ' + Math.ceil(s.hp), s.x, by - 5); } }
  }
}
// ---------- HUD ----------
function tdItems(){
  const T = run.td, cmd = run.mode === 'tdc', out = [];
  TD_UNITS.forEach((u, i) => out.push({k: 'u:' + u.id, nm: u.nm, cost: u.cost, key: String(i + 1), col: '#6fd0ff', lock: T.wave && false}));
  TD_TURRETS.forEach((t, i) => out.push({k: 't:' + t.id, nm: t.nm, cost: t.cost, key: String(i + 7), col: '#ffb86b', on: T.build && T.sel === t.id}));
  out.push({k: 'fleet', nm: 'FLOTA ▲', cost: T.fleet >= 5 ? '—' : tdFleetCost(), key: 'Q', col: '#ffd84a', sub: 'Nv ' + T.fleet + '/5'});
  out.push({k: 'base', nm: 'BASE ▲', cost: T.baseLv >= 4 ? '—' : tdBaseCost(), key: 'R', col: '#7dff9a', sub: 'Nv ' + T.baseLv + '/4'});
  out.push({k: 'repair', nm: 'REPARAR', cost: 90, key: 'H', col: '#b58bff'});
  out.push({k: 'stance', nm: T.stance === 'atk' ? '⚔ ATAQUE' : '🛡 DEFENSA', cost: 'FLOTA', key: 'V', col: T.stance === 'atk' ? '#ff8f6b' : '#6fd0ff', free: 1});
  return out;
}
function tdDock(bottomY, maxW){
  const T = run.td, items = tdItems(), touch = touchMode, bh = touch ? 54 : 52, gap = 4;
  const per = Math.max(4, Math.min(items.length, Math.floor((maxW + gap)/(62 + gap)))), bw = Math.min(78, (maxW - gap*(per - 1))/per);
  const rows = Math.ceil(items.length/per), now = performance.now();
  items.forEach((it, i) => {
    const r = Math.floor(i/per), c = i % per, n = Math.min(per, items.length - r*per), rw = n*bw + (n - 1)*gap;
    const x = W/2 - rw/2 + c*(bw + gap), y = bottomY - (rows - r)*(bh + gap) + gap, can = it.free ? true : typeof it.cost !== 'number' ? false : T.en >= it.cost, h0 = hov(x, y, bw, bh);
    panel(x, y, bw, bh, 9, it.on ? '#7dff9a' : h0 ? it.col : 'rgba(150,172,214,.35)');
    ctx.save(); if (!can) ctx.globalAlpha = .5;
    ctx.fillStyle = it.col; ctx.fillRect(x + 6, y + 4, bw - 12, 3);
    label(it.nm, x + bw/2, y + 21, 'bold ' + (bw < 66 ? 10 : 11) + 'px system-ui', '#fff', 'center', 0);
    label((typeof it.cost === 'number' ? '⚡' : '') + (it.free ? 'cambiar' : it.cost), x + bw/2, y + 37, 'bold 12px system-ui', can ? '#ffe27a' : '#ff8f9a', 'center', 0);
    if (it.sub) label(it.sub, x + bw/2, y + 49, '9px system-ui', '#9fb0d0', 'center', 0);
    ctx.restore();
    if (!touch) label(run.mode === 'td' ? '⇧' + it.key : it.key, x + 6, y + 17, 'bold 9px system-ui', 'rgba(190,210,240,.6)', 'left', 0);
    uiButtons.push({x, y, w: bw, h: bh, fn: () => tdBuy(it.k)});
  });
  return rows*(bh + gap);
}
function tdDockCol(x0, y0, maxH){
  const T = run.td, items = tdItems(), bw = touchMode ? 72 : 76, bh = 46, gap = 4, per = Math.max(4, Math.floor((maxH + gap)/(bh + gap)));
  items.forEach((it, i) => {
    const c = Math.floor(i/per), r = i % per, x = x0 + c*(bw + gap), y = y0 + r*(bh + gap), can = it.free ? true : typeof it.cost !== 'number' ? false : T.en >= it.cost, h0 = hov(x, y, bw, bh);
    panel(x, y, bw, bh, 9, it.on ? '#7dff9a' : h0 ? it.col : 'rgba(150,172,214,.35)');
    ctx.save(); if (!can) ctx.globalAlpha = .5;
    ctx.fillStyle = it.col; ctx.fillRect(x + 6, y + 4, bw - 12, 3);
    label(it.nm, x + bw/2, y + 20, 'bold 11px system-ui', '#fff', 'center', 0);
    label((typeof it.cost === 'number' ? '⚡' : '') + (it.free ? 'cambiar' : it.cost), x + bw/2, y + 35, 'bold 12px system-ui', can ? '#ffe27a' : '#ff8f9a', 'center', 0);
    if (it.sub) label(it.sub, x + bw - 6, y + 43, '8px system-ui', '#9fb0d0', 'right', 0);
    ctx.restore();
    if (!touchMode) label('⇧' + it.key, x + 6, y + 17, 'bold 9px system-ui', 'rgba(190,210,240,.6)', 'left', 0);
    uiButtons.push({x, y, w: bw, h: bh, fn: () => tdBuy(it.k)});
  });
}
function tdTopBar(y){
  const T = run.td, w = Math.min(W - 16, 520), x = W/2 - w/2, h = 46;
  panel(x, y, w, h, 12, 'rgba(255,184,107,.5)');
  label('⚡ ' + Math.floor(T.en), x + 14, y + 22, 'bold 18px system-ui', '#ffe27a', 'left', 0); label('+' + tdIncome().toFixed(1) + '/s', x + 14, y + 38, '11px system-ui', '#b9a56a', 'left', 0);
  const left = Math.ceil(T.wcd/60), alive = enemies.filter(e => e.fixed && e.tm === 'b').length + T.q.length;
  label('OLEADA ' + T.wave, x + w/2, y + 20, 'bold 14px system-ui', '#fff', 'center', 0); label('próxima en ' + left + 's · enemigos ' + alive, x + w/2, y + 37, '11px system-ui', '#b4bfd6', 'center', 0);
  const bw = Math.max(54, w*.2), by = y + 12;
  label('TU BASE', x + w - 14, y + 11, 'bold 9px system-ui', '#6fd0ff', 'right', 0); bar(x + w - 14 - bw, y + 14, bw, 8, T.baseA.hp/T.baseA.maxHp, '#3fb6ff', '#9fe0ff');
  label('NODRIZA', x + w - 14, y + 34, 'bold 9px system-ui', '#ff8f9a', 'right', 0); bar(x + w - 14 - bw, y + 36, bw, 6, T.baseB.hp/T.baseB.maxHp, '#ff5f6d', '#ffa0a8');
}
function tdMsgs(yBase){
  const T = run.td, now = performance.now(); let y = yBase;
  if (run.mode === 'td' && T.build){ label('MODO CONSTRUCCIÓN · toca una plataforma · clic derecho / Esc para salir', W/2, y, 'bold 12px system-ui', '#7dff9a', 'center'); y -= 20; }
  if (T.msg && now - T.msgT < 2200){ ctx.globalAlpha = Math.min(1, (2200 - (now - T.msgT))/500); label(T.msg, W/2, y, 'bold 14px system-ui', '#ffd2a0', 'center'); ctx.globalAlpha = 1; }
}
function tdMini(mx, my, m){ for (const s of structs){ ctx.fillStyle = TEAM_COL[s.tm]; const r = s.kind === 'base' ? 5 : 2.2; ctx.fillRect(mx + s.x/WORLD*m - r, my + s.y/WORLD*m - r, r*2, r*2); } }
function tdHud(){
  const T = run.td; if (!T) return;
  if (run.mode === 'td'){
    const narrow = W < 520 || (W < 700 && H >= 500); tdTopBar(narrow ? 140 : 46);
    tdDockCol(8, narrow ? 196 : 108, Math.max(200, H - 255 - 8 - (narrow ? 196 : 108))); tdMsgs(H - (touchMode ? 66 : 76) - 40);
  } else {
    // comandante: sin HUD de piloto
    uiButtons.length = 0;
    const pw = 44, ph = 38; panel(10, 10, pw, ph, 9); ctx.fillStyle = '#fff'; rr(10 + pw/2 - 8, 10 + ph/2 - 7, 5, 14, 2); ctx.fill(); rr(10 + pw/2 + 3, 10 + ph/2 - 7, 5, 14, 2); ctx.fill(); uiButtons.push({x: 10, y: 10, w: pw, h: ph, fn: togglePause});
    panel(10, 54, pw, ph, 9); label('+', 10 + pw/2, 54 + 27, 'bold 22px system-ui', '#fff', 'center', 0); uiButtons.push({x: 10, y: 54, w: pw, h: ph, fn: () => { zoom = Math.min(1.1, zoom*1.2); }});
    panel(10, 98, pw, ph, 9); label('−', 10 + pw/2, 98 + 27, 'bold 22px system-ui', '#fff', 'center', 0); uiButtons.push({x: 10, y: 98, w: pw, h: ph, fn: () => { zoom = Math.max(.32, zoom/1.2); }});
    tdTopBar(10);
    const ms = Math.min(150, Math.min(W, H)*.28), mx = W - ms - 12, my = 12; tdMiniR = {x: mx, y: my, s: ms};
    ctx.save(); panel(mx - 4, my - 4, ms + 8, ms + 8, 8); ctx.beginPath(); ctx.rect(mx, my, ms, ms); ctx.clip(); ctx.fillStyle = 'rgba(8,12,30,.85)'; ctx.fillRect(mx, my, ms, ms);
    const m = ms; ctx.fillStyle = 'rgba(110,231,255,.5)'; for (const r of rocks){ ctx.beginPath(); ctx.arc(mx + r.x/WORLD*m, my + r.y/WORLD*m, Math.max(1.5, r.r/WORLD*m), 0, 7); ctx.fill(); }
    for (const w of walls) ctx.fillRect(mx + w.x/WORLD*m, my + w.y/WORLD*m, Math.max(1.5, w.w/WORLD*m), Math.max(1.5, w.h/WORLD*m));
    for (const e of enemies){ ctx.fillStyle = TEAM_COL[e.tm] || '#fff'; ctx.fillRect(mx + e.x/WORLD*m - 1.5, my + e.y/WORLD*m - 1.5, 3, 3); }
    tdMini(mx, my, m);
    const vw = W/zoom/WORLD*m, vh = H/zoom/WORLD*m; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1; ctx.strokeRect(mx + T.cam.x/WORLD*m - vw/2, my + T.cam.y/WORLD*m - vh/2, vw, vh); ctx.restore();
    const dh = tdDock(H - 10, Math.min(W - 16, 760)); tdMsgs(H - 10 - dh - 26);
    label(touchMode ? 'Arrastra para mover la cámara · toca una plataforma para construir' : 'WASD / arrastrar: cámara · rueda: zoom · clic en plataforma: construir · clic en torreta: mejorar', W/2, H - 10 - dh - 8, '11px system-ui', 'rgba(190,210,240,.7)', 'center', 0);
  }
}
// ---------- textos en inglés y registros ----------
if (typeof EN_EXACT !== 'undefined') Object.assign(EN_EXACT, {
  'Tower Defense': 'Tower Defense', 'TD Comandante': 'TD Commander',
  'Pilota y construye torretas y flotas. Destruye la Nodriza.': 'Fly and build turrets and fleets. Destroy the Mothership.',
  'Sin pilotar: construye y envía flotas. Destruye la Nodriza.': 'No piloting: build and send fleets. Destroy the Mothership.',
  'CAZA': 'FIGHTER', 'DÚO': 'DUO', 'FRANCO': 'SNIPER', 'BASTIÓN': 'BASTION', 'COLMENA': 'HIVE', 'TITÁN': 'TITAN', 'TORRETA': 'TURRET', 'RÁFAGA': 'BURST', 'CAÑÓN': 'CANNON',
  'FLOTA ▲': 'FLEET ▲', '⚔ ATAQUE': '⚔ ATTACK', '🛡 DEFENSA': '🛡 DEFENSE', 'cambiar': 'toggle', '¡Tu flota avanza hacia la Nodriza!': 'Your fleet advances on the Mothership!', 'Tu flota defiende la línea': 'Your fleet holds the line', 'BASE ▲': 'BASE ▲', 'REPARAR': 'REPAIR', 'TU BASE': 'YOUR BASE', 'NODRIZA': 'MOTHERSHIP', 'NODO DE MANDO': 'COMMAND NODE', 'DREADNOUGHT': 'DREADNOUGHT',
  'Energía insuficiente': 'Not enough energy', 'Flota completa': 'Fleet full', 'Torreta al máximo': 'Turret maxed', 'Flota al máximo': 'Fleet maxed', 'Base al máximo': 'Base maxed', 'La base está intacta': 'Base is intact',
  '¡NODRIZA DESTRUIDA!': 'MOTHERSHIP DESTROYED!', 'TU BASE HA CAÍDO': 'YOUR BASE HAS FALLEN',
  'Elige una plataforma libre (o toca una torreta para mejorarla)': 'Pick a free pad (or tap a turret to upgrade it)',
  'MODO CONSTRUCCIÓN · toca una plataforma · clic derecho / Esc para salir': 'BUILD MODE · tap a pad · right-click / Esc to exit',
  'Arrastra para mover la cámara · toca una plataforma para construir': 'Drag to move the camera · tap a pad to build',
  'WASD / arrastrar: cámara · rueda: zoom · clic en plataforma: construir · clic en torreta: mejorar': 'WASD / drag: camera · wheel: zoom · click pad: build · click turret: upgrade',
  'Gana una partida de Tower Defense.': 'Win a Tower Defense game.', 'Comandante': 'Commander',
  'CÓMO SE JUEGA': 'HOW TO PLAY', 'ENTENDIDO': 'GOT IT', 'AYUDA': 'HELP',
  'Objetivo: destruye la NODRIZA enemiga antes de que destruyan la tuya.': 'Goal: destroy the enemy MOTHERSHIP before they destroy yours.',
  'La energía sube sola. Gástala en naves (se suman a tu flota y atacan solas) y en torretas.': 'Energy grows on its own. Spend it on ships (they join your fleet and fight by themselves) and on turrets.',
  'Toca una plataforma libre para construir una torreta; toca una torreta para mejorarla.': 'Tap a free pad to build a turret; tap a turret to upgrade it.',
  'Cada cierto tiempo llega una oleada enemiga cada vez más grande. Con ⚔ ATAQUE tu flota avanza hacia la Nodriza; con 🛡 DEFENSA aguanta cerca de tu base.': 'Every so often a bigger enemy wave arrives. On ⚔ ATTACK your fleet advances on the Mothership; on 🛡 DEFENSE it holds near your base.',
  'Tú pilotas una nave: muévete y dispara para ayudar a tu flota. Si caes, reapareces.': 'You fly a ship: move and shoot to help your fleet. If you fall, you respawn.',
  'No pilotas: arrastra para mover la cámara (o WASD) y usa la rueda o los botones +/− para el zoom.': 'No piloting: drag to move the camera (or WASD) and use the wheel or the +/− buttons to zoom.',
});
if (typeof EN_FRAG !== 'undefined') EN_FRAG.push(['NODO DE MANDO', 'COMMAND NODE'], ['OLEADA ', 'WAVE '], ['próxima en ', 'next in '], [' · enemigos ', ' · enemies '], ['Energía insuficiente (', 'Not enough energy ('], ['Flota completa (', 'Fleet full ('],
  ['¡Llega un DREADNOUGHT! · ', 'A DREADNOUGHT is coming! · '], [' naves enemigas', ' enemy ships'], ['Victoria · oleada ', 'Victory · wave '], ['Derrota · oleada ', 'Defeat · wave '], [' · bajas enemigas ', ' · enemy kills '], [' · naves perdidas ', ' · ships lost ']);
if (typeof _fragS !== 'undefined'){ _fragS = null; _trc.clear(); }
if (typeof ACH !== 'undefined') ACH.push({id: 'torre', name: 'Comandante', desc: 'Gana una partida de Tower Defense.', rew: 120});
if (typeof MUS !== 'undefined'){ MUS.td = MUS.oleadas; MUS.tdc = MUS.oleadas; }
