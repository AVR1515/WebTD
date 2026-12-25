// Neon Siege - multijugador online (v47). El ANFITRIÓN ejecuta la simulación; el servidor (server.js) solo retransmite.
// Los invitados envían sus entradas y reciben instantáneas (~20 Hz) que se dibujan con el motor normal.
// Se carga ANTES de game.js; solo usa variables del juego al ejecutarse (nunca al cargar).
const NET = {
  mode: null,            // null | 'host' | 'client'
  ws: null, code: '', myId: null, peers: new Map(), msg: '', status: '', srv: '', codeIn: '', focus: 'srv',
  frame: 0, ev: [], seen: 0, lastSnap: 0, ping: 0, sendT: 0, nidC: 0, ownerMap: null, shotT: 0,
  DROP: new Set(['target', 'threat', 'seek', 'np', 'unD', 'dg', 'path', 'hits', 'hitSet', 'prey', 'lock', 'ref', 'parent']),
};
NET.COLORS = ['#ff5f6d', '#ffa94d', '#b58bff', '#7dff9a', '#ff8fe0', '#ffe14a', '#6df0ff'];
NET.defaultUrl = () => {
  try { const s = localStorage.getItem('ns_srv'); if (s) return s; } catch (e) {}
  if (/^https?:$/.test(location.protocol) && !/github\.io|claude\.ai|usercontent|artifact/i.test(location.host)) return location.host;
  return 'neon-siege-wgwp.onrender.com';
};
NET.wsUrl = s => {
  s = (s || '').trim(); if (!s) return '';
  if (/^wss?:\/\//i.test(s)) return s;
  s = s.replace(/^https?:\/\//i, '');
  const local = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(s);
  return (location.protocol === 'https:' && !local ? 'wss://' : 'ws://') + s;
};
NET.nid = o => o.nid || (o.nid = 'n' + (++NET.nidC));
NET.tries = 0;
NET.open = (onOpen, keep) => {
  if (keep){ NET.ws = null; NET.peers.clear(); } else { NET.close(true); NET.tries = 0; } if (!NET.srv){ NET.srv = NET.defaultUrl(); NET._i = 1; } const url = NET.wsUrl(NET.srv); if (!url){ NET.msg = 'Escribe la dirección del servidor'; return; }
  try { localStorage.setItem('ns_srv', NET.srv.trim()); } catch (e) {}
  NET.status = 'Conectando…'; NET.msg = '';
  let ws; try { ws = new WebSocket(url); } catch (e) { NET.msg = 'Dirección no válida'; NET.status = ''; return; }
  NET.ws = ws; const to = setTimeout(() => { if (ws.readyState !== 1){ try { ws.close(); } catch (e) {} NET.msg = 'No se pudo conectar'; NET.status = ''; } }, 7000);
  ws.onopen = () => { clearTimeout(to); onOpen(); };
  ws.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } NET.onMsg(m); };
  ws.onclose = () => { clearTimeout(to); if (NET.ws === ws){ const was = NET.mode; NET.ws = null; if (was === 'client' && NET.tries < 3 && NET.code){ NET.tries++; NET.status = 'Reconectando (' + NET.tries + '/3)…'; const code = NET.code; setTimeout(() => NET.open(() => NET.send({t: 'join', code, name: (playerName || 'Piloto').trim().slice(0, 14)}), true), 1500); } else if (was) NET.leave('Conexión perdida'); else if (NET.status){ NET.status = ''; if (!NET.msg) NET.msg = 'No se pudo conectar'; } } };
  ws.onerror = () => {};
};
NET.send = o => { if (NET.ws && NET.ws.readyState === 1) NET.ws.send(JSON.stringify(o)); };
NET.close = quiet => { const w = NET.ws; NET.ws = null; if (w){ try { w.close(); } catch (e) {} } NET.mode = null; NET.peers.clear(); NET.myId = null; NET.status = ''; if (!quiet) NET.msg = ''; };
NET.leave = msg => { const was = NET.mode; NET.close(); if (msg) NET.msg = msg; if (was && (state === 'play' || state === 'paused' || state === 'end' || state === 'tree')){ state = 'menu'; menuPage = 'online'; } };
// ---------- acciones de menú ----------
NET.createRoom = () => NET.open(() => NET.send({t: 'host'}));
NET.joinRoom = () => { if (NET.codeIn.trim().length < 4){ NET.msg = 'Escribe el código de 4 letras'; return; } NET.open(() => NET.send({t: 'join', code: NET.codeIn.trim().toUpperCase(), name: (playerName || 'Piloto').trim().slice(0, 14)})); };
NET.onMsg = m => {
  if (m.t === 'hosted'){ NET.code = m.code; NET.mode = 'host'; NET.status = ''; NET.myId = 'h'; player.nid = 'h'; NET.hostStart(); }
  else if (m.t === 'joined'){ NET.tries = 0; NET.myId = m.id; NET.code = m.code; NET.status = 'Esperando al anfitrión…'; }
  else if (m.t === 'err'){ NET.msg = m.msg; NET.status = ''; NET.close(true); }
  else if (m.t === 'closed'){ NET.leave('El anfitrión cerró la sala'); }
  else if (m.t === 'peer+'){ NET.addRemote(m.id, m.name); }
  else if (m.t === 'peer-'){ NET.dropRemote(m.id); }
  else if (m.t === 'in'){ NET.onInput(m.id, m.d); }
  else if (m.t === 'm'){ NET.onHostMsg(m.d); }
};
// ---------- ANFITRIÓN ----------
NET.hostStart = () => {
  modeId = NET.teams ? 'equipos' : 'infinito'; startGame(modeId); run.online = true; NET.frame = 0; NET.ev = []; NET.mode = 'host'; player.nid = 'h';
};
NET.addRemote = (id, name) => {
  if (NET.mode !== 'host') return;
  const TM = run.mode === 'equipos';
  let tmSel = 'b'; if (TM){ const ca = 1 + enemies.filter(o => o.tm === 'a').length, cb = enemies.filter(o => o.tm === 'b').length; tmSel = ca < cb ? 'a' : 'b'; }
  spawnEnemy(); const e = enemies[enemies.length - 1];
  Object.assign(e, {remote: true, rid: id, nid: id, name: name || 'Piloto', level: 1, xp: 0, points: 0, score: 0, kills: 0, cls: 'base', hp: 100, maxHp: 100, r: 26, shield: 120, dead: false, respT: 0, slow: 0, frenzy: 0, abilCd: 0,
    up: {regen: 0, maxHp: 0, bdmg: 0, bspd: 0, reload: 0, move: 0, mast: 0}, team: 'r' + id, color: NET.COLORS[(+id.slice(1) || 0) % NET.COLORS.length], inp: {ax: 0, ay: 0, ang: 0, fire: false}, ai: undefined});
  let p = freeSpot(40);
  if (TM){ e.tm = tmSel; e.color = TEAM_COL[tmSel]; for (let i = 0; i < 4; i++) gainXp(e, xpNeed(e.level)); e.hp = e.maxHp = derived(e).maxHp; p = freeNear(teamBase(tmSel).x, teamBase(tmSel).y, 40);
    const bot = enemies.find(o => o !== e && !o.remote && !o.dummy && o.tm === tmSel); if (bot){ enemies.splice(enemies.indexOf(bot), 1); for (let j = drones.length - 1; j >= 0; j--) if (drones[j].owner === bot) drones.splice(j, 1); } }
  e.x = p.x; e.y = p.y; e.vx = e.vy = 0; e.target = null;
  NET.peers.set(id, {e, last: performance.now(), init: false});
  NET.sendTo(id, {k: 'init', world: WORLD, mapId, rocks, walls, lavas, id, teams: TM, tg: run.tkTarget});
  feed(e.name + ' se unió', false);
};
NET.dropRemote = id => { const p = NET.peers.get(id); if (!p) return; const i = enemies.indexOf(p.e); if (i >= 0) enemies.splice(i, 1); for (let j = drones.length - 1; j >= 0; j--) if (drones[j].owner === p.e) drones.splice(j, 1); NET.peers.delete(id); if (run.mode === 'equipos') enemyRespawns.push(90); feed(p.e.name + ' salió', false); };
NET.sendTo = (id, d) => NET.send({t: 'to', id, d});
NET.onInput = (id, d) => {
  const p = NET.peers.get(id); if (!p || !d) return; const e = p.e; p.last = performance.now();
  if (d.k === 'i'){ const i = e.inp; i.ax = +d.ax || 0; i.ay = +d.ay || 0; i.pw = Math.min(1, +d.pw || 0); i.ang = +d.ang || 0; i.fire = !!d.fire; }
  else if (d.k === 'up'){ if (!e.dead && e.points > 0 && STATS[d.i]){ const S = STATS[d.i]; if (S.gold && !goldReady(e)) return; if (e.up[S.k] < (S.max || 7)){ e.up[S.k]++; e.points--; } } }
  else if (d.k === 'cls'){ const o = e.dead ? null : nextOptions(e.cls, e.level); if (o && o[d.i]){ const before = derived(e).maxHp; e.cls = o[d.i]; e.hp += Math.max(0, derived(e).maxHp - before); ring(e.x, e.y, '#ffd84a', 160, 7); } }
  else if (d.k === 'ab'){ useAbility(e); }
  else if (d.k === 'resp'){ if (e.dead && e.respT <= 100 && run.mode !== 'equipos') NET.respawnRemote(e); }
};
NET.respawnRemote = e => {
  if (run.mode === 'equipos' && e.tm){ const B = teamBase(e.tm), p = freeNear(B.x, B.y, 40); Object.assign(e, {x: p.x, y: p.y, vx: 0, vy: 0, hp: derived(e).maxHp, shield: 260, dead: false, slow: 0, frenzy: 0, rapid: 0, abilCd: 0}); for (let j = drones.length - 1; j >= 0; j--) if (drones[j].owner === e) drones.splice(j, 1); ring(p.x, p.y, TEAM_COL[e.tm], 200, 8); return; }
  const p = freeSpot(40); Object.assign(e, {x: p.x, y: p.y, vx: 0, vy: 0, hp: 100, maxHp: 100, level: 1, xp: 0, points: 0, score: 0, kills: 0, cls: 'base', r: 26, shield: 120, dead: false, slow: 0, frenzy: 0, rapid: 0, abilCd: 0, up: {regen: 0, maxHp: 0, bdmg: 0, bspd: 0, reload: 0, move: 0, mast: 0}});
  for (let j = drones.length - 1; j >= 0; j--) if (drones[j].owner === e) drones.splice(j, 1);
};
// paso de un tanque remoto (sustituye a aiStep)
NET.remoteStep = e => {
  if (e.dead){ if (run.mode === 'equipos'){ if (--e.respT <= 0) NET.respawnRemote(e); return; } if (e.respT > 0) e.respT--; else if (e.respT < -600) NET.respawnRemote(e); else e.respT--; return; }
  const d = derived(e), i = e.inp;
  e.maxHp = d.maxHp; e.hp = Math.min(e.maxHp, e.hp + d.regen);
  e.cd--; e.recoil *= .85;
  for (const k of ['shield', 'rapid', 'xpBoost', 'abilCd', 'slow', 'frenzy']) if (e[k] > 0) e[k]--;
  const len = Math.hypot(i.ax, i.ay) || 1, pw = i.pw || (len > 0 && (i.ax || i.ay) ? 1 : 0), slowM = e.frozen > 0 ? .06 : e.slow > 0 ? .45 : 1, accM = (1 - MAP.friction) / .08;
  e.vx += i.ax / len * d.acc * slowM * accM * pw; e.vy += i.ay / len * d.acc * slowM * accM * pw; e.vx *= MAP.friction; e.vy *= MAP.friction;
  e.x = Math.max(e.r, Math.min(WORLD - e.r, e.x + e.vx)); e.y = Math.max(e.r, Math.min(WORLD - e.r, e.y + e.vy)); resolveObstacles(e);
  e.angle = i.ang; e.aim = {x: e.x + Math.cos(i.ang) * 420, y: e.y + Math.sin(i.ang) * 420, active: i.fire};
  if (i.fire) shoot(e);
  if (NET.peers.get(e.rid) && performance.now() - NET.peers.get(e.rid).last > 15000) NET.dropRemote(e.rid);
};
NET.ser = (arr, cull) => {
  const out = []; for (const o of arr){ if (cull && Math.hypot(o.x - cull.x, o.y - cull.y) > 1900) continue; out.push(o); } return out;
};
NET.json = (o) => JSON.stringify(o, (k, v) => { if (NET.DROP.has(k)) return undefined; if (k === 'owner' || k === 'ownerRef') return v && v.nid ? v.nid : (v ? NET.nid(v) : undefined); return v; });
NET.frameHost = () => {
  NET.frame++; if (NET.frame % 3) return;
  if (state !== 'play' && state !== 'end') return;
  const tanks = [player, ...enemies.filter(e => !e.dummy)]; for (const t of tanks) NET.nid(t); for (const b of bosses) NET.nid(b);
  const evs = NET.ev; NET.ev = []; NET.shots = 0;
  for (const [id, p] of NET.peers){
    const me = p.e, c = {x: me.x, y: me.y};
    const near = a => NET.ser(a, c);
    const msg = {k: 's', f: NET.frame, me: id, t: tanks.filter(t => Math.hypot(t.x - c.x, t.y - c.y) < 2400 || t === me), sh: near(shapes), b: near(bullets), d: near(drones), bo: bosses, pk: near(pickups), rn: run.t, ev: evs,
      rank: tanks.filter(t => !t.dead).sort((a, b) => b.score - a.score).slice(0, 6).map(t => [t.name, t.score, t.nid]),
      ev2: activeEvent ? {kind: activeEvent.kind} : null, tk: run.tk || null, tg: run.tkTarget, ov: run.result ? (run.win ? 'a' : 'b') : null};
    if (NET.ws && NET.ws.readyState === 1) NET.ws.send('{"t":"to","id":"' + id + '","d":' + NET.json(msg) + '}');
  }
};
NET.shotEv = (t, c) => { if (NET.shots < 10){ NET.shots++; NET.ev.push({k: 'sh', x: t.x | 0, y: t.y | 0, w: weaponSfx(c)}); } };
NET.shots = 0;
NET.pushEv = e => { if (NET.mode === 'host') NET.ev.push(e); };
// ---------- INVITADO ----------
NET.onHostMsg = d => {
  if (d.k === 'init'){
    NET.mode = 'client'; NET.status = ''; WORLD = d.world; mapId = d.mapId; MAP = MAPS[mapId];
    for (const [a, b] of [[rocks, d.rocks], [walls, d.walls], [lavas, d.lavas]]){ a.length = 0; a.push(...b); }
    for (const a of [bullets, bosses, drones, pickups, arcs, shapes, enemies, texts, rings, flashes, particles, debris]) a.length = 0;
    killFeed.length = 0; run = {mode: d.teams ? 'equipos' : 'infinito', tk: d.teams ? {a: 0, b: 0} : undefined, tkTarget: d.tg, rez: 0, online: true, t: 0, over: false, bossesDone: 0, tutStep: 0, moved: 0}; state = 'play'; menuPage = 'main'; initAudio();
    Object.assign(player, {x: WORLD / 2, y: WORLD / 2, vx: 0, vy: 0, dead: false, nid: NET.myId, name: (playerName || 'Piloto').trim()}); NET.lastSnap = performance.now(); NET.ownerMap = null;
    activeEvent = null; try { buildNav && 0; } catch (e) {}
  } else if (d.k === 's'){ NET.applySnap(d); }
};
NET.applySnap = s => {
  NET.ping = performance.now() - NET.lastSnap; NET.lastSnap = performance.now(); NET.seen++;
  const mine = s.t.find(t => t.nid === NET.myId), map = {};
  if (mine){
    const keep = {angle: player.angle, aim: player.aim, nid: player.nid, name: player.name}; const px = player.x, py = player.y, pvx = player.vx, pvy = player.vy, wasDead = player.dead;
    Object.assign(player, mine); Object.assign(player, keep); player.aim = keep.aim;
    const dx = mine.x - px, dy = mine.y - py, far = Math.hypot(dx, dy);
    if (far > 140 || mine.dead || wasDead !== mine.dead){ player.vx = mine.vx; player.vy = mine.vy; } else { player.x = px + dx * .3; player.y = py + dy * .3; player.vx = pvx; player.vy = pvy; }
    if (mine.dead && !wasDead){ player.deadScore = mine.score; player.deadTime = 0; player.newBest = false; }
    player.team = 'p'; map[NET.myId] = player;
  }
  enemies.length = 0; for (const t of s.t){ if (t.nid === NET.myId) continue; t.team = t.team || 'x'; if (t.team === 'p') t.team = 'h'; enemies.push(t); map[t.nid] = t; }
  const fill = (arr, src) => { arr.length = 0; for (const o of src) arr.push(o); };
  fill(shapes, s.sh); fill(bosses, s.bo); fill(pickups, s.pk);
  for (const b of bosses) map[b.nid] = b;
  fill(bullets, s.b); fill(drones, s.d);
  for (const a of [bullets, drones]) for (const o of a) if (typeof o.owner === 'string') o.owner = map[o.owner] || null;
  run.t = s.rn; NET.rank = s.rank;
  if (s.tk){ run.mode = 'equipos'; run.tk = s.tk; run.tkTarget = s.tg; run.rez = player.dead ? Math.max(0, player.respT || 0) : 0; }
  if (s.ov && state === 'play'){ const w = s.ov === player.tm; run.over = true; run.win = w; run.result = {win: w, title: w ? '¡VICTORIA DE TU EQUIPO!' : 'DERROTA', sub: 'Azul ' + s.tk.a + ' · Rojo ' + s.tk.b + ' · tus bajas ' + player.kills, stars: 0, isNew: false, score: player.score, kills: player.kills, level: player.level, time: run.t}; state = 'end'; run.endT = performance.now(); try { sfx(w ? 'level' : 'boom'); } catch (e) {} }
  for (const e of s.ev) NET.playEv(e);
};
NET.playEv = e => {
  if (e.k === 'boom'){ boom(e.x, e.y, e.c, 30); ring(e.x, e.y, e.c, 130, 6); const d = Math.hypot(e.x - player.x, e.y - player.y); sfx('boom', Math.max(.1, 1 - d / 1200)); }
  else if (e.k === 'sh'){ const d = Math.hypot(e.x - player.x, e.y - player.y); if (d < 1000) sfx(e.w, Math.max(0, 1 - d / 1000) * .5); }
  else if (e.k === 'feed'){ feed(e.s, !!e.m && e.m === NET.myId); }
  else if (e.k === 'pick'){ if (e.id === NET.myId) sfx('pickup'); }
};
NET.clientUpdate = () => {
  player.color = paintCol();
  if (state !== 'play') return;
  stepFx();
  const ax = (kd('right') || keys['arrowright'] ? 1 : 0) - (kd('left') || keys['arrowleft'] ? 1 : 0), ay = (kd('down') || keys['arrowdown'] ? 1 : 0) - (kd('up') || keys['arrowup'] ? 1 : 0);
  let mx = ax, my = ay, power = 1;
  if (pad.on && (pad.lx || pad.ly) && !mx && !my){ mx = pad.lx; my = pad.ly; power = Math.min(1, Math.hypot(mx, my)); }
  if (moveStick.id !== null){ const v = stickVec(moveStick); if (v.m > .12){ mx = v.x; my = v.y; power = v.m; } }
  const len = Math.hypot(mx, my) || 1, cx = W / 2, cy = H / 2; let fire = false;
  if (!player.dead){
    const _a = derived(player).acc * (player.frozen > 0 ? .06 : player.slow > 0 ? .45 : 1) * ((1 - MAP.friction) / .08); player.vx += mx / len * _a * power; player.vy += my / len * _a * power;
    player.vx *= MAP.friction; player.vy *= MAP.friction;
    player.x = Math.max(player.r, Math.min(WORLD - player.r, player.x + player.vx)); player.y = Math.max(player.r, Math.min(WORLD - player.r, player.y + player.vy)); resolveObstacles(player);
    if (aimStick.id !== null){ const v = stickVec(aimStick); if (v.m > .15){ player.angle = Math.atan2(v.y, v.x); fire = true; } }
    else if (usePad()){ if (Math.hypot(pad.rx, pad.ry) > .3){ player.angle = Math.atan2(pad.ry, pad.rx); fire = true; } if (pad.fire) fire = true; }
    else if (!touchMode || mouse.down) player.angle = Math.atan2(mouse.y - cy, mouse.x - cx);
    if (mouse.down || kd('fire')) fire = true;
    player.aim.x = player.x + Math.cos(player.angle) * 420; player.aim.y = player.y + Math.sin(player.angle) * 420; player.aim.active = fire;
    player.recoil *= .85; if (fire && --NET.shotT <= 0){ NET.shotT = Math.max(6, derived(player).reload * (CLASSES[player.cls || 'base'].rl || 1)); sfx(weaponSfx(CLASSES[player.cls || 'base']), .5); }
  }
  // avance entre instantáneas
  for (const t of enemies){ t.x += t.vx || 0; t.y += t.vy || 0; t.vx = (t.vx || 0) * MAP.friction; t.vy = (t.vy || 0) * MAP.friction; }
  for (const b of bullets){ b.x += b.vx || 0; b.y += b.vy || 0; }
  if (performance.now() - NET.sendT > 33){ NET.sendT = performance.now(); NET.send({t: 'in', d: {k: 'i', ax: mx, ay: my, pw: Math.min(1, power), ang: +player.angle.toFixed(3), fire}}); }
  if (performance.now() - NET.lastSnap > 8000) NET.leave('Sin respuesta del anfitrión');
};
NET.csend = d => NET.send({t: 'in', d});
// ---------- bucle / HUD ----------
NET.tick = () => {
  if (NET.mode === 'host') NET.frameHost();
  if (NET.mode && (state === 'menu')){ NET.leave(''); }
};
NET.hud = () => {
  if (NET.mode === 'client' && !NET.ws && NET.status) label(NET.status, W / 2, 60, 'bold 14px system-ui', '#ffd84a', 'center');
  if (!NET.mode) return;
  const txt = 'ONLINE · SALA ' + NET.code + (NET.mode === 'host' ? ' · ' + (NET.peers.size + 1) + ' jugadores' : ' · ' + (NET.ping | 0) + ' ms');
  ctx.save(); ctx.font = 'bold 12px system-ui'; const tw = ctx.measureText(txt).width + 20; ctx.restore();
  const eq = run.mode === 'equipos', x = eq ? 12 : W / 2 - tw / 2, y = eq ? 104 : 8;
  ctx.fillStyle = 'rgba(10,16,32,.72)'; ctx.strokeStyle = 'rgba(25,198,255,.6)'; ctx.lineWidth = 1.5; rr(x, y, tw, 24, 12); ctx.fill(); ctx.stroke();
  label(txt, x + tw / 2, y + 16, 'bold 12px system-ui', '#8fe9ff', 'center', 0);
};
// ---------- pantalla de menú ----------
NET.page = (cx, y, small) => {
  if (!NET.srv && !NET._i){ NET._i = 1; NET.srv = NET.defaultUrl(); }
  label('MULTIJUGADOR ONLINE', cx, y + (small ? 8 : 16), 'bold ' + (small ? 14 : 20) + 'px system-ui', UI.text, 'center', 0); y += small ? 22 : 36;
  const w = Math.min(W - 24, 460), x0 = cx - w / 2, ph = small ? 366 : 382;
  panel(x0, y, w, ph, 16); let yy = y + 16;
  const field = (name, val, f, ph2) => {
    label(name, x0 + 18, yy + 4, 'bold 11px system-ui', UI.dimmer, 'left', 0);
    const fx = x0 + 18, fw = w - 36, fh = 38, on = NET.focus === f;
    uiButtons.push({x: fx, y: yy + 10, w: fw, h: fh, fn: () => { NET.focus = f; if (touchMode){ const v = prompt(name, val); if (v !== null){ if (f === 'srv') NET.srv = v; else NET.codeIn = v.toUpperCase().slice(0, 4); } } }});
    ctx.fillStyle = 'rgba(5,10,24,.8)'; ctx.strokeStyle = on ? '#19c6ff' : 'rgba(255,255,255,.18)'; ctx.lineWidth = on ? 2 : 1; rr(fx, yy + 10, fw, fh, 10); ctx.fill(); ctx.stroke();
    label((val || ph2) + (on && Math.floor(performance.now() / 500) % 2 ? '|' : ''), fx + 12, yy + 35, 'bold 15px ui-monospace, monospace', val ? UI.text : UI.dimmer, 'left', 0); yy += 60;
  };
  field('SERVIDOR', NET.srv, 'srv', 'ej. localhost:8080  o  mi-servidor.com');
  btn(x0 + 18, yy, w - 36, 36, NET.teams ? 'MODO: EQUIPOS (azul contra rojo)' : 'MODO: TODOS CONTRA TODOS', () => { NET.teams = !NET.teams; }, {col: NET.teams ? '#ff8f6b' : '#35435f', font: 12, r: 12}); yy += 44;
  btn(x0 + 18, yy, w - 36, 42, 'CREAR SALA (SERÉ EL ANFITRIÓN)', NET.createRoom, {col: UI.green, font: 13, r: 12}); yy += 56;
  field('CÓDIGO DE SALA', NET.codeIn, 'code', 'ABCD');
  btn(x0 + 18, yy, w - 36, 42, 'UNIRSE A LA SALA', NET.joinRoom, {col: '#3b82f6', font: 13, r: 12}); yy += 54;
  const st = NET.status || NET.msg; if (st) label(st, cx, yy + 8, 'bold 12px system-ui', NET.msg ? '#ff8f9a' : '#8fe9ff', 'center', 0);
  label('El anfitrión ejecuta la partida: si cierra, termina la sala.', cx, y + ph - 22, '11px system-ui', UI.dimmer, 'center', 0);
  btn(cx - 90, y + ph + 14, 180, 40, '‹ VOLVER', () => { menuPage = 'main'; }, {primary: false, font: 13, r: 12});
};
NET.key = e => {
  if (NET.focus !== 'srv' && NET.focus !== 'code') return false;
  if (e.key === 'Escape') return false;
  if (e.key === 'Tab'){ e.preventDefault(); NET.focus = NET.focus === 'srv' ? 'code' : 'srv'; return true; }
  if (e.key === 'Enter'){ if (NET.focus === 'code') NET.joinRoom(); else NET.focus = 'code'; return true; }
  if (e.key === 'Backspace'){ if (NET.focus === 'srv') NET.srv = NET.srv.slice(0, -1); else NET.codeIn = NET.codeIn.slice(0, -1); return true; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v'){ navigator.clipboard && navigator.clipboard.readText().then(t => { if (NET.focus === 'srv') NET.srv = t.trim(); else NET.codeIn = t.trim().toUpperCase().slice(0, 4); }).catch(() => {}); return true; }
  if (e.key.length === 1 && !e.ctrlKey && !e.metaKey){ if (NET.focus === 'srv'){ if (NET.srv.length < 80) NET.srv += e.key; } else if (NET.codeIn.length < 4 && /[A-Za-z0-9]/.test(e.key)) NET.codeIn += e.key.toUpperCase(); return true; }
  return false;
};
