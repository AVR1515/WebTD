// WebTD - servidor de salas (Fase 7). Uso:  npm install && node server.js   (PORT=8080 por defecto)
// Sirve los archivos del juego y retransmite mensajes entre el anfitrión (que ejecuta la simulación) y los jugadores de su sala.
const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');
const PORT = +process.env.PORT || 8080, ROOT = __dirname, MAX_PLAYERS = 8;
const TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.md': 'text/plain; charset=utf-8'};
const PUBLIC = new Set(['index.html', 'game.js', 'td.js', 'net.js', 'i18n_en.js', 'manifest.webmanifest', 'sw.js']);
const server = http.createServer((req, res) => {
  let p = decodeURIComponent((req.url || '/').split('?')[0]); if (p === '/') p = '/index.html';
  if (p === '/health'){ res.writeHead(200, {'content-type': 'application/json'}); res.end(JSON.stringify({ok: true, rooms: rooms.size, version: require('./package.json').version})); return; }
  const rel = path.normalize(p).replace(/^[\\/]+/, '');
  if (!(PUBLIC.has(rel) || /^(icons\/[\w.-]+\.png|fonts\/[\w.-]+\.woff2)$/.test(rel))){ res.writeHead(404); res.end('no'); return; }
  fs.readFile(path.join(ROOT, rel), (err, buf) => { if (err){ res.writeHead(404); res.end('no'); return; } res.writeHead(200, {'content-type': TYPES[path.extname(rel)] || 'application/octet-stream', 'cache-control': 'no-cache'}); res.end(buf); });
});
const ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean); // ej. https://avr1515.github.io
const wss = new WebSocketServer({server, maxPayload: 1 << 20, verifyClient: info => !ORIGINS.length || !info.origin || ORIGINS.includes(info.origin) || info.origin.endsWith(info.req.headers.host)});
const rooms = new Map();
const mkCode = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c; do { c = ''; for (let i = 0; i < 4; i++) c += A[(Math.random() * A.length) | 0]; } while (rooms.has(c)); return c; };
const send = (ws, o) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); };
let nid = 0;
wss.on('connection', ws => {
  ws.alive = true; ws.on('pong', () => { ws.alive = true; });
  ws.n = 0; const rl = setInterval(() => { ws.n = 0; }, 1000); ws.on('close', () => clearInterval(rl));
  ws.on('message', raw => {
    if (++ws.n > 200) return;
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m.t !== 'string') return;
    if (m.t === 'host' && !ws.room){
      const code = mkCode(), room = {code, host: ws, peers: new Map()}; rooms.set(code, room); ws.room = room; ws.role = 'host';
      send(ws, {t: 'hosted', code, max: MAX_PLAYERS});
    } else if (m.t === 'join' && !ws.room){
      const room = rooms.get(String(m.code || '').toUpperCase().trim());
      if (!room){ send(ws, {t: 'err', msg: 'Sala no encontrada'}); return; }
      if (room.peers.size + 1 >= MAX_PLAYERS){ send(ws, {t: 'err', msg: 'Sala llena'}); return; }
      const id = 'p' + (++nid); ws.id = id; ws.room = room; ws.role = 'peer'; room.peers.set(id, ws);
      send(ws, {t: 'joined', id, code: room.code}); send(room.host, {t: 'peer+', id, name: String(m.name || 'Piloto').slice(0, 14)});
    } else if (m.t === 'in' && ws.role === 'peer'){ send(ws.room.host, {t: 'in', id: ws.id, d: m.d });
    } else if (m.t === 'to' && ws.role === 'host'){ send(ws.room.peers.get(m.id), {t: 'm', d: m.d});
    } else if (m.t === 'bc' && ws.role === 'host'){ for (const p of ws.room.peers.values()) send(p, {t: 'm', d: m.d}); }
  });
  ws.on('close', () => {
    const room = ws.room; if (!room) return;
    if (ws.role === 'host'){ for (const p of room.peers.values()){ send(p, {t: 'closed'}); try { p.close(); } catch (e) {} } rooms.delete(room.code); }
    else { room.peers.delete(ws.id); send(room.host, {t: 'peer-', id: ws.id}); }
  });
});
process.on('SIGTERM', () => { for (const ws of wss.clients) try { ws.close(); } catch (e) {} server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 2000); });
setInterval(() => { for (const ws of wss.clients){ if (!ws.alive){ ws.terminate(); continue; } ws.alive = false; try { ws.ping(); } catch (e) {} } }, 20000);
server.listen(PORT, () => console.log('WebTD en http://localhost:' + PORT + '  (WebSocket en el mismo puerto)'));
