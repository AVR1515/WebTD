// Neon Siege - v1: movimiento, disparo, formas
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
let W, H;
function resize(){ W = cv.width = innerWidth; H = cv.height = innerHeight; }
addEventListener('resize', resize); resize();

const WORLD = 3000;
const keys = {};
addEventListener('keydown', e => keys[e.key.toLowerCase()] = true);
addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);
const mouse = {x: 0, y: 0, down: false};
addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
addEventListener('mousedown', () => mouse.down = true);
addEventListener('mouseup', () => mouse.down = false);

const rand = (a, b) => a + Math.random() * (b - a);

const player = {x: WORLD/2, y: WORLD/2, vx: 0, vy: 0, r: 26, angle: 0, hp: 100, maxHp: 100, cd: 0, score: 0, recoil: 0};
const bullets = [];
const shapes = [];
const particles = [];

const SHAPE_TYPES = [
  {sides: 4, color: '#ffd84a', hp: 20, score: 10, r: 20},
  {sides: 3, color: '#ff5f6d', hp: 35, score: 25, r: 22},
  {sides: 5, color: '#6d8dff', hp: 120, score: 130, r: 38},
];
function spawnShape(){
  const t = Math.random() < 0.6 ? SHAPE_TYPES[0] : Math.random() < 0.7 ? SHAPE_TYPES[1] : SHAPE_TYPES[2];
  shapes.push({...t, maxHp: t.hp, x: rand(60, WORLD-60), y: rand(60, WORLD-60), rot: rand(0, 6.28), vr: rand(-.01, .01), vx: rand(-.2,.2), vy: rand(-.2,.2)});
}
for (let i = 0; i < 90; i++) spawnShape();

function boom(x, y, color, n = 8){
  for (let i = 0; i < n; i++){
    const a = rand(0, 6.28), s = rand(1, 4);
    particles.push({x, y, vx: Math.cos(a)*s, vy: Math.sin(a)*s, life: 1, color});
  }
}

function update(){
  const ax = (keys['d']||keys['arrowright']?1:0) - (keys['a']||keys['arrowleft']?1:0);
  const ay = (keys['s']||keys['arrowdown']?1:0) - (keys['w']||keys['arrowup']?1:0);
  const len = Math.hypot(ax, ay) || 1;
  player.vx += ax/len * 0.45; player.vy += ay/len * 0.45;
  player.vx *= 0.92; player.vy *= 0.92;
  player.x = Math.max(player.r, Math.min(WORLD-player.r, player.x + player.vx));
  player.y = Math.max(player.r, Math.min(WORLD-player.r, player.y + player.vy));
  const cx = W/2, cy = H/2;
  player.angle = Math.atan2(mouse.y - cy, mouse.x - cx);
  player.cd--; player.recoil *= 0.85;
  if ((mouse.down || keys[' ']) && player.cd <= 0){
    player.cd = 14;
    player.recoil = 8;
    const bx = player.x + Math.cos(player.angle) * 60, by = player.y + Math.sin(player.angle) * 60;
    bullets.push({x: bx, y: by, vx: Math.cos(player.angle)*11 + player.vx*.5, vy: Math.sin(player.angle)*11 + player.vy*.5, life: 80, r: 9, dmg: 10});
    player.vx -= Math.cos(player.angle) * 0.6; player.vy -= Math.sin(player.angle) * 0.6;
  }
  for (const b of bullets){ b.x += b.vx; b.y += b.vy; b.life--; }
  for (const s of shapes){
    s.x += s.vx; s.y += s.vy; s.rot += s.vr;
    if (s.x < 30 || s.x > WORLD-30) s.vx *= -1;
    if (s.y < 30 || s.y > WORLD-30) s.vy *= -1;
    for (const b of bullets){
      if (b.life > 0 && Math.hypot(b.x - s.x, b.y - s.y) < s.r + b.r){
        s.hp -= b.dmg; b.life = 0; s.hit = 6;
        s.vx += b.vx * 0.04; s.vy += b.vy * 0.04;
      }
    }
    if (s.hit) s.hit--;
    if (Math.hypot(player.x - s.x, player.y - s.y) < s.r + player.r){
      const a = Math.atan2(s.y - player.y, s.x - player.x);
      s.vx += Math.cos(a)*.6; s.vy += Math.sin(a)*.6;
      player.vx -= Math.cos(a)*.6; player.vy -= Math.sin(a)*.6;
      s.hp -= 0.4;
    }
  }
  for (let i = shapes.length-1; i >= 0; i--){
    if (shapes[i].hp <= 0){ player.score += shapes[i].score; boom(shapes[i].x, shapes[i].y, shapes[i].color, 12); shapes.splice(i,1); spawnShape(); }
  }
  for (let i = bullets.length-1; i >= 0; i--) if (bullets[i].life <= 0) bullets.splice(i,1);
  for (const p of particles){ p.x += p.vx; p.y += p.vy; p.life -= 0.03; }
  for (let i = particles.length-1; i >= 0; i--) if (particles[i].life <= 0) particles.splice(i,1);
}

function poly(x, y, r, n, rot){
  ctx.beginPath();
  for (let i = 0; i < n; i++){
    const a = rot + i/n * Math.PI*2;
    ctx[i?'lineTo':'moveTo'](x + Math.cos(a)*r, y + Math.sin(a)*r);
  }
  ctx.closePath();
}

function draw(){
  ctx.fillStyle = '#10142a'; ctx.fillRect(0, 0, W, H);
  const camX = player.x - W/2, camY = player.y - H/2;
  ctx.save(); ctx.translate(-camX, -camY);
  // grid
  ctx.strokeStyle = 'rgba(120,150,255,.09)'; ctx.lineWidth = 1;
  const g = 50;
  ctx.beginPath();
  for (let x = Math.floor(camX/g)*g; x < camX + W + g; x += g){ ctx.moveTo(x, camY); ctx.lineTo(x, camY+H); }
  for (let y = Math.floor(camY/g)*g; y < camY + H + g; y += g){ ctx.moveTo(camX, y); ctx.lineTo(camX+W, y); }
  ctx.stroke();
  // world border
  ctx.strokeStyle = '#ff3b6b'; ctx.lineWidth = 4; ctx.strokeRect(0, 0, WORLD, WORLD);

  for (const s of shapes){
    ctx.fillStyle = s.hit ? '#fff' : s.color; ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 4;
    poly(s.x, s.y, s.r, s.sides, s.rot); ctx.fill(); ctx.stroke();
    if (s.hp < s.maxHp){
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(s.x - 20, s.y + s.r + 8, 40, 5);
      ctx.fillStyle = '#7dff9a'; ctx.fillRect(s.x - 20, s.y + s.r + 8, 40 * s.hp / s.maxHp, 5);
    }
  }
  for (const b of bullets){
    ctx.fillStyle = '#4fd8ff'; ctx.strokeStyle = '#1b7fa3'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill(); ctx.stroke();
  }
  for (const p of particles){
    ctx.globalAlpha = p.life; ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // player tank
  ctx.save(); ctx.translate(player.x, player.y); ctx.rotate(player.angle);
  ctx.fillStyle = '#8a93a8'; ctx.strokeStyle = '#4a5166'; ctx.lineWidth = 4;
  const bl = 60 - player.recoil;
  ctx.fillRect(0, -11, bl, 22); ctx.strokeRect(0, -11, bl, 22);
  ctx.fillStyle = '#19c6ff'; ctx.strokeStyle = '#0a7fa8';
  ctx.beginPath(); ctx.arc(0, 0, player.r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.restore();
  ctx.restore();

  // HUD
  ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(W/2-150, H-50, 300, 18);
  ctx.fillStyle = '#ffd84a'; ctx.fillRect(W/2-150, H-50, Math.min(300, player.score/10*3 % 300), 18);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('Puntos: ' + player.score, W/2, H-36);
  ctx.textAlign = 'left'; ctx.font = 'bold 28px system-ui'; ctx.fillText('NEON SIEGE', 20, 40);
  ctx.font = '13px system-ui'; ctx.fillStyle = '#9fb0ff'; ctx.fillText('WASD mover · ratón apuntar · clic disparar', 20, 62);
  // minimap
  const m = 130, mx = W - m - 16, my = H - m - 16;
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(mx, my, m, m);
  ctx.fillStyle = '#19c6ff'; ctx.fillRect(mx + player.x/WORLD*m - 3, my + player.y/WORLD*m - 3, 6, 6);
}

function loop(){ update(); draw(); requestAnimationFrame(loop); }
loop();
