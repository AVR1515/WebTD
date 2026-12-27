// WebTD - service worker: funciona sin conexión; se actualiza solo en segundo plano.
const CACHE = 'webtd-2.2.1';
const FILES = ['./', './index.html', './game.js', './td.js', './i18n_en.js', './net.js', './manifest.webmanifest', './fonts/rajdhani-500.woff2', './fonts/rajdhani-700.woff2', './fonts/orbitron.woff2', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    // red primero (con 4 s de margen) para que las versiones nuevas lleguen enseguida; caché si no hay conexión
    const hit = await c.match(r, {ignoreSearch: true});
    const net = fetch(r, {cache: 'no-cache'}).then(res => { if (res && res.ok) c.put(r, res.clone()); return res; }).catch(() => null);
    const res = await Promise.race([net, new Promise(ok => setTimeout(() => ok(null), 4000))]);
    return res || hit || (await net) || (r.mode === 'navigate' ? c.match('./index.html') : Response.error());
  }));
});
