// WebTD v2.3.0 (build 70): todos empiezan con la nave base, reaparición parcial, barra superior sin solapes y botón Actualizar.
// build 61: uniformidad de interfaz (barra superior WebTD y fondo espacial en todas las páginas y en el laboratorio).
// v60: nueva identidad (nombre WebTD, logotipo, paleta, iconos, pantalla de inicio).
// v59: rediseño total de la interfaz (estilo HUD futurista, tipografías Rajdhani/Orbitron, fondo espacial animado, botones y paneles angulares con neón, sonidos de interfaz).
// v58: revisión general (menús en móvil, evolución en vertical, borrar progreso incluye naves).
// v57: 4 poderes nuevos (Glacial, Espinas, Marcador, Impacto) y reequilibrio.
// v56: equipos online (azul contra rojo, aparición en base, fin de partida compartido).
// v55: candado sobre rivales cuya nave aún no tienes.
// v54: naves bloqueadas (se desbloquean derrotándolas), nave elegida en el lobby, color propio por nave.
// v53: cascos propios para los 6 poderes nuevos, equilibrio (BAL aplicado de verdad), IA con distancia preferida.
// v52: 6 poderes nuevos (vampiro, búmeran, sombra, lanzallamas, minas, láser).
// v51: árbol reducido a 18 clases (ver ANALISIS_NAVES.md).
// v48: online pulido (sonidos ajenos, reconexión, límites).
// v47: multijugador online (net.js + server.js; anfitrión autoritativo).
// v46: idioma inglés (i18n_en.js) con selector Español/English.
// v45: pantalla Datos y rendimiento (calidad gráfica auto/alta/baja, exportar e importar progreso).
// v44: música por modo y por jefe, sonidos por tipo de arma, avisos con sonido (jefe cerca, vida baja, zona, habilidad lista).
// v43: historial de partidas y récords por modo (pantalla Récords), título del árbol ajustado a móviles.
// v42: accesibilidad (modo daltónico, tamaño de texto, sin temblor, sin destellos).
// v41: teclas configurables (pantalla Controles) y soporte de mando (gamepad) en menús y partida.
// v40: iPad/tablet (controles y botones grandes, áreas seguras), PWA instalable (manifest, service worker, iconos), todo con táctil.
// v39: menú principal rediseñado tipo lobby de juego profesional (barra superior, héroe con plataforma, tarjeta de modo, desafío diario).
// v38: las naves eléctricas (Arco Voltaico, Fulgor, Nexo, Tesla) lanzan rayos automáticos que saltan entre enemigos.
// v37: naves con torretas automáticas que apuntan y disparan solas (Torreta, Fortín, Artillera).
// v36: mejora final dorada 'Maestría' (tecla 7), tope de puntos útiles.
// v35: dificultad adaptativa (rivales se ajustan a tu rendimiento) y pasada de equilibrio.
// v34: modo Equipos (Azul vs Rojo, aliados IA, reaparición, primero en llegar a N bajas).
// v33: escudo de energía regenerable y daño por partes (motor/armas dañados, humo y chispas).
// v32: eventos nuevos (minas en cadena, agujero negro, mercader estelar) y botín de jefes.
// v31: modo Laboratorio (sandbox: elige cualquier nave, muñecos de práctica, habilidad sin límite).
// v30: modo Oleadas (olas crecientes, descanso entre olas, jefe cada 5).
// v29: IA con navegación (A* alrededor de paredes y rocas) y cascos únicos por clase.
// v28: desafíos diarios con racha, 45 logros con recompensa en créditos.
// v27: hangar (pinturas, estelas, explosiones e insignias que se compran con créditos).
// v26: créditos, nivel de piloto y perfil guardado.
// v21: naves espaciales (5 cascos: dardo, ala ancha, pesada, lanza, portanaves) y objetos nuevos (orbes, minas, asteroides, nodos).
// v20: interfaz renovada (estilo videojuego moderno), ajustes con volumen, menú en 2 columnas con showcase, historial de bajas, pausa con reinicio.
// v19: logros (16) con estadísticas y avisos, y tutorial interactivo de 7 pasos.
// v18: modos de juego (Infinito, Contrarreloj, Cacería de jefes, Último en pie), tamaño de mapa, menú en 2 páginas y diseños nuevos de tanques/formas.
// v17: IA rival con 4 perfiles (Novato, Estándar, Veterano, Maestro).
// v16: gráficos (fondo con capas, tanques con volumen, formas biseladas, chispas aditivas, estelas).
// v15: menú y pausa renovados.
// v14: HUD estilo videojuego.
// v13: dificultad (Fácil/Normal/Difícil) y ajustes de equilibrio.
// v12: pulido y optimización (paso fijo, culling, límites de efectos, pantalla nítida, calidad adaptativa)
// Versionado semántico MAYOR.MENOR.PARCHE (ver CHANGELOG.md). BUILD = número de compilación interna histórica.
const VERSION = '2.3.0', VERSION_TAG = 'v' + VERSION, BUILD = 70;
window.WEBTD_VERSION = VERSION;
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
// v59: tipografía futurista (Rajdhani para la interfaz, Orbitron para títulos) sin tocar el resto del código
const _fc = new Map();
function uiFont(v){ let r = _fc.get(v); if (r) return r; r = v; if (v.indexOf('system-ui') >= 0 && v.indexOf('Orbitron') < 0){ r = v.replace(/(\d+(?:\.\d+)?)px/, (m, n) => (Math.round(n*1.1*10)/10) + 'px').replace('system-ui', "Rajdhani, system-ui"); if (r.indexOf('bold') < 0) r = '500 ' + r; } if (_fc.size > 400) _fc.clear(); _fc.set(v, r); return r; }
try { const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'font'); Object.defineProperty(ctx, 'font', {get(){ return d.get.call(ctx); }, set(v){ d.set.call(ctx, uiFont(v)); }, configurable: true}); } catch(e){}
try { if (document.fonts && document.fonts.load){ document.fonts.load('700 16px Rajdhani'); document.fonts.load('500 16px Rajdhani'); document.fonts.load('900 16px Orbitron'); } } catch(e){}
// ---------- Idioma ----------
let lang = (() => { try { const l = localStorage.getItem('ns_lang'); if (l === 'es' || l === 'en') return l; } catch(e){} return ((navigator.language || 'es') + '').toLowerCase().startsWith('en') ? 'en' : 'es'; })();
const _trc = new Map(), trMissing = new Set(); let _fragS = null, _nameMap = null, _nameRe = null;
function setLang(l){ lang = l; _trc.clear(); try { localStorage.setItem('ns_lang', l); } catch(e){} try { document.documentElement.lang = l; } catch(e){} }
function tr(s){
  if (lang !== 'en' || typeof s !== 'string' || s.length < 2 || typeof EN_EXACT === 'undefined') return s;
  let r = _trc.get(s); if (r !== undefined) return r;
  r = EN_EXACT[s];
  if (r === undefined){ r = s; if (!_fragS){ _fragS = EN_FRAG.slice().sort((a, b) => b[0].length - a[0].length); const nm = Object.keys(EN_EXACT).filter(k => k.length >= 4 && k.length <= 26 && /^[\p{L} ]+$/u.test(k)).sort((a, b) => b.length - a.length); _nameMap = new Map(); for (const k of nm.slice().sort((a, b) => (a === a.toUpperCase()) - (b === b.toUpperCase()))) if (!_nameMap.has(k.toLowerCase())) _nameMap.set(k.toLowerCase(), EN_EXACT[k]); _nameRe = nm.length ? new RegExp('(?<![\\p{L}])(' + nm.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}])', 'giu') : null; }
    for (const [a, b] of _fragS) if (r.includes(a)) r = r.split(a).join(b); if (_nameRe) r = r.replace(_nameRe, m => { const e = _nameMap.get(m.toLowerCase()) || m; return m.length > 1 && m === m.toUpperCase() ? e.toUpperCase() : e; }); for (const [re, rp] of EN_RE) r = r.replace(re, rp); if (r === s && /[a-záéíóúñ]{3,}/i.test(s)) trMissing.add(s); }
  _trc.set(s, r); return r;
}
{ const _ft = ctx.fillText.bind(ctx), _st = ctx.strokeText.bind(ctx), _mt = ctx.measureText.bind(ctx);
  ctx.fillText = (t, ...a) => _ft(tr(t), ...a); ctx.strokeText = (t, ...a) => _st(tr(t), ...a); ctx.measureText = t => _mt(tr(t)); }
let W, H;
let qSet = (() => { try { return localStorage.getItem('ns_q') || 'auto'; } catch(e){ return 'auto'; } })();
let quality = qSet === 'low' ? 1 : (qSet === 'auto' && (navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2)) ? 1 : 2, dpr = 1, showStats = false, BIG = false;
function setQuality(q){ qSet = q; try { localStorage.setItem('ns_q', q); } catch(e){} quality = q === 'low' ? 1 : 2; slowFrames = 0; resize(); }
const coarse = (() => { try { return navigator.maxTouchPoints > 0 && matchMedia('(pointer:coarse)').matches; } catch(e){ return false; } })();
let touchMode = coarse, STICK_R = 60;
function resize(){
  W = innerWidth; H = innerHeight;
  dpr = quality >= 2 ? Math.min(window.devicePixelRatio || 1, 2) : 1;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  BIG = Math.min(W, H) >= 600 && (touchMode || coarse); STICK_R = BIG ? 84 : 60;
}
addEventListener('resize', resize); resize();

let WORLD = 3000;
let state = 'menu';           // menu | play | paused
let playerName = (() => { try { return localStorage.getItem('ns_name') || 'Piloto'; } catch(e){ return 'Piloto'; } })();
let bestScore = (() => { try { return +localStorage.getItem('ns_best') || 0; } catch(e){ return 0; } })();
let zoom = 1, CAMV = {x: 0, y: 0, z: 1};
const camFocus = () => run.mode === 'tdc' && run.td ? run.td.cam : player;
// ---------- Mapas ----------
const MAPS = {
  llanura:    {name:'Llanura Neón', desc:'El campo clásico: espacio abierto y sin obstáculos', bg:'#10142a', grid:'rgba(120,150,255,.09)', border:'#ff3b6b', friction:.92},
  asteroides: {name:'Campo de Asteroides', desc:'Rocas que bloquean el paso y los disparos', bg:'#0c0f20', grid:'rgba(150,160,220,.07)', border:'#9aa4d6', friction:.92},
  cristal:    {name:'Laberinto de Cristal', desc:'Muros de cristal: usa las esquinas; los rebotes los reflejan', bg:'#0b1822', grid:'rgba(110,220,255,.08)', border:'#6ee7ff', friction:.92},
  volcan:     {name:'Arena Volcánica', desc:'Charcos de lava que queman a las naves', bg:'#1d0f12', grid:'rgba(255,140,90,.07)', border:'#ff7a45', friction:.92},
  hielo:      {name:'Cuenca Gélida', desc:'Todo resbala: la inercia manda', bg:'#0f1d2e', grid:'rgba(170,225,255,.10)', border:'#bfe9ff', friction:.972},
};
const MAP_IDS = Object.keys(MAPS);
const DIFFS = {
  facil:   {name:'Fácil',   desc:'Rivales más débiles y menos numerosos · ganas XP más rápido', eDmg:.7,  eHp:.85, bots:5, lv:-1, boss:.7,  bossDmg:.75, xp:1.3,  crash:.6},
  normal:  {name:'Normal',  desc:'La experiencia equilibrada',                                   eDmg:1,   eHp:1,   bots:7, lv:0,  boss:1,   bossDmg:1,   xp:1,    crash:1},
  dificil: {name:'Difícil', desc:'Rivales más fuertes y numerosos · jefes más duros',            eDmg:1.4, eHp:1.25, bots:9, lv:1,  boss:1.4, bossDmg:1.3, xp:.85,  crash:1.5}
};
const DIFF_IDS = Object.keys(DIFFS);
// ---- v18: tamaños de mapa y modos de juego ----
const SIZES = {
  pequeno: {name: 'Pequeño', w: 2200, bots: .75, desc: 'Acción rápida y constante'},
  medio:   {name: 'Mediano', w: 3000, bots: 1,   desc: 'El tamaño clásico'},
  grande:  {name: 'Grande',  w: 4400, bots: 1.5, desc: 'Más espacio y más rivales'},
  enorme:  {name: 'Enorme',  w: 6000, bots: 2,   desc: 'Un mundo inmenso: usa el minimapa'},
};
const SIZE_IDS = Object.keys(SIZES);
let sizeId = (() => { try { const z = localStorage.getItem('ns_size'); return SIZES[z] ? z : 'medio'; } catch(e){ return 'medio'; } })();
WORLD = SIZES[sizeId].w;
let adaptOn = (() => { try { return localStorage.getItem('ns_adapt_on') !== '0'; } catch(e){ return true; } })();
let adapt = (() => { try { return Math.max(-3, Math.min(4, parseInt(localStorage.getItem('ns_adapt')) || 0)); } catch(e){ return 0; } })();
const adaptK = () => adaptOn ? adapt : 0;
function setAdaptOn(v){ adaptOn = v; try { localStorage.setItem('ns_adapt_on', v ? '1' : '0'); } catch(e){} }
function adaptRun(){
  if (!adaptOn || run.mode === 'tutorial' || run.mode === 'lab') return;
  const secs = player.time/60, died = player.dead, before = adapt;
  if (died && secs < 120 && player.kills < 6) adapt = Math.max(-3, adapt - 1);
  else if ((!died || run.win || secs > 360) && player.kills >= 8) adapt = Math.min(4, adapt + 1);
  if (adapt !== before){ try { localStorage.setItem('ns_adapt', adapt); } catch(e){} toastQ.push({title: 'DIFICULTAD ADAPTATIVA', name: adapt > before ? 'Los rivales serán más fuertes' : 'Los rivales serán más suaves', desc: 'Nivel de ajuste: ' + (adapt > 0 ? '+' : '') + adapt}); }
}
const MODES = {
  infinito: {name: 'Infinito', col: '#19c6ff', desc: 'Sin final. Sobrevive, sube de nivel y bate tu récord.'},
  reloj:    {name: 'Contrarreloj', col: '#ffd84a', desc: '5 minutos para conseguir la máxima puntuación.', dur: 60*60*5},
  jefes:    {name: 'Cacería de jefes', col: '#ff5f6d', desc: 'Derrota a los 5 jefes, uno tras otro.'},
  ultimo:   {name: 'Último en pie', col: '#b58bff', desc: 'La zona se cierra. Elimina a todos los rivales.'},
  equipos:  {name: 'Equipos', col: '#35b7ff', desc: 'Azul vs Rojo con aliados IA. Gana quien llegue antes.'},
  lab:      {name: 'Laboratorio', col: '#ff9d4a', desc: 'Prueba cualquier nave y su poder en un campo de pruebas.'},
  oleadas:  {name: 'Oleadas', col: '#4ff0a8', desc: 'Resiste olas cada vez más duras. Jefe cada 5 olas.'},
  td:       {name: 'Tower Defense', col: '#ff7ad9', desc: 'Pilota y construye torretas y flotas. Destruye la Nodriza.'},
  tdc:      {name: 'TD Comandante', col: '#c2ff5a', desc: 'Sin pilotar: construye y envía flotas. Destruye la Nodriza.'},
};
MODES.tutorial = {name: 'Tutorial', col: '#7dff9a', desc: ''};
const MODE_IDS = ['infinito', 'reloj', 'jefes', 'ultimo', 'oleadas', 'equipos', 'td', 'tdc', 'lab'];
// ---- v19: estadísticas y logros ----
const loadJ = (k) => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch(e){ return {}; } };
const saveJ = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };
let lstats = loadJ('ns_stats'), achDone = loadJ('ns_ach'), tutDone = (() => { try { return localStorage.getItem('ns_tut') === '1'; } catch(e){ return false; } })();
const achQueue = []; let achCur = null;
const ACH = [
  {id: 'primera', name: 'Primera sangre', desc: 'Elimina a un rival.'},
  {id: 'cazaformas', name: 'Cazaformas', desc: 'Destruye 100 objetos.', prog: () => [lstats.shapes || 0, 100]},
  {id: 'oro', name: 'Fiebre del oro', desc: 'Destruye 10 orbes dorados.', prog: () => [lstats.gold || 0, 10]},
  {id: 'nivel10', name: 'Veterano', desc: 'Alcanza el nivel 10.'},
  {id: 'nivel25', name: 'Leyenda', desc: 'Alcanza el nivel 25.'},
  {id: 'evo', name: 'Evolución', desc: 'Elige tu primera clase.'},
  {id: 'tier3', name: 'Forma final', desc: 'Llega a una clase de 4.º nivel.'},
  {id: 'habilidad', name: 'Explosivo', desc: 'Usa una habilidad.'},
  {id: 'evento', name: 'Superviviente', desc: 'Supera un evento.'},
  {id: 'jefe', name: 'Matajefes', desc: 'Derrota a un jefe.'},
  {id: 'jefes', name: 'Cazador de jefes', desc: 'Gana el modo Cacería de jefes.'},
  {id: 'reloj', name: 'A tiempo', desc: 'Aguanta los 5 minutos de Contrarreloj.'},
  {id: 'ultimo', name: 'Último en pie', desc: 'Gana el modo Último en pie.'},
  {id: 'equipos', name: 'Trabajo en equipo', desc: 'Gana una partida del modo Equipos.', rew: 120},
  {id: 'oleada10', name: 'Superviviente', desc: 'Llega a la oleada 10 en el modo Oleadas.', rew: 150},
  {id: 'tres', name: 'Perfecto', desc: 'Consigue 3 estrellas en un modo.'},
  {id: 'maestro', name: 'Domador de IA', desc: 'Elimina a 5 rivales Maestro.', prog: () => [lstats.kmaestro || 0, 5]},
  {id: 'mapas', name: 'Explorador', desc: 'Juega en los 5 mapas.', prog: () => [Object.keys(lstats.maps || {}).length, 5]},
  {id: 'tutorial', name: 'Aprendiz', desc: 'Completa el tutorial.'},
];
{ const C = (id, name, desc, get, tg, rew) => ACH.push({id, name, desc, prog: () => [Math.min(get(), tg), tg], rew});
  C('kills50', 'Cazador', 'Elimina a 50 rivales.', () => lstats.kills || 0, 50, 40); C('kills250', 'Depredador', 'Elimina a 250 rivales.', () => lstats.kills || 0, 250, 90); C('kills1000', 'Azote del cosmos', 'Elimina a 1000 rivales.', () => lstats.kills || 0, 1000, 250);
  C('shapes500', 'Minero', 'Destruye 500 objetos.', () => lstats.shapes || 0, 500, 70); C('bosses5', 'Aplastajefes', 'Derrota a 5 jefes.', () => lstats.bosses || 0, 5, 80); C('bosses25', 'Terror de capitales', 'Derrota a 25 jefes.', () => lstats.bosses || 0, 25, 250);
  C('games10', 'Piloto de guardia', 'Completa 10 partidas.', () => lstats.games || 0, 10, 40); C('games50', 'Curtido', 'Completa 50 partidas.', () => lstats.games || 0, 50, 150); C('wins5', 'Ganador', 'Gana 5 partidas de modos con final.', () => lstats.wins || 0, 5, 90);
  C('level20', 'Elite', 'Alcanza el nivel 20 en una partida.', () => lstats.maxlevel || 0, 20, 50); C('level30', 'Maestría total', 'Alcanza el nivel 30 en una partida.', () => lstats.maxlevel || 0, 30, 150);
  C('score10k', 'Diez mil', 'Consigue 10000 puntos en una partida.', () => lstats.maxscore || 0, 10000, 70); C('score25k', 'Cuarto de millón', 'Consigue 25000 puntos en una partida.', () => lstats.maxscore || 0, 25000, 180);
  C('play30', 'Aficionado', 'Juega 30 minutos en total.', () => Math.floor((lstats.playsec || 0)/60), 30, 50); C('play120', 'Adicto', 'Juega 2 horas en total.', () => Math.floor((lstats.playsec || 0)/60), 120, 150);
  C('cred1000', 'Ahorrador', 'Gana 1000 créditos en total.', () => lstats.credits || 0, 1000, 60); C('cred5000', 'Magnate', 'Gana 5000 créditos en total.', () => lstats.credits || 0, 5000, 200);
  C('bought3', 'Coleccionista', 'Compra 3 objetos del hangar.', () => lstats.bought || 0, 3, 50); C('bought10', 'Hangar lleno', 'Compra 10 objetos del hangar.', () => lstats.bought || 0, 10, 200);
  C('pilot5', 'Piloto experto', 'Llega al nivel de piloto 5.', () => pilotLevel().n, 5, 80); C('pilot10', 'Piloto estrella', 'Llega al nivel de piloto 10.', () => pilotLevel().n, 10, 250);
  C('daily1', 'Constante', 'Completa un desafío diario.', () => lstats.dailyDone || 0, 1, 40); C('daily10', 'Disciplinado', 'Completa 10 desafíos diarios.', () => lstats.dailyDone || 0, 10, 150); C('streak3', 'En racha', 'Completa los 3 desafíos 3 días seguidos.', () => lstats.streakMax || 0, 3, 120);
  C('tamanos', 'Cartógrafo', 'Juega en los 4 tamaños de mapa.', () => Object.keys(lstats.sizes || {}).length, 4, 60);
  ACH.push({id: 'completo', name: 'Todoterreno', desc: 'Gana los 3 modos con final.', rew: 150}, {id: 'dificil', name: 'Sin piedad', desc: 'Gana un modo con final en dificultad Difícil.', rew: 120}, {id: 'maestrowin', name: 'Mente maestra', desc: 'Gana un modo con final contra IA Maestro.', rew: 150});
}
function bump(k, n = 1){ if (run.mode === 'lab') return; lstats[k] = (lstats[k] || 0) + n; }
function unlock(id){
  if (achDone[id] || run.mode === 'lab' || (run.mode === 'tutorial' && id !== 'tutorial')) return;
  achDone[id] = Date.now(); saveJ('ns_ach', achDone); achQueue.push(id); { const A = ACH.find(a => a.id === id); addCredits((A && A.rew) || 40); } try { sfx('level', .7); } catch(e){}
}
function achCheck(){
  if ((lstats.shapes || 0) >= 100) unlock('cazaformas'); if ((lstats.gold || 0) >= 10) unlock('oro');
  for (const a of ACH) if (a.prog && !achDone[a.id]){ const p = a.prog(); if (p[0] >= p[1]) unlock(a.id); }
  if (achDone.jefes && achDone.reloj && achDone.ultimo) unlock('completo');
  if ((lstats.kmaestro || 0) >= 5) unlock('maestro'); if (Object.keys(lstats.maps || {}).length >= 5) unlock('mapas');
  saveJ('ns_stats', lstats);
}
// ---- v26: perfil (créditos y nivel de piloto) ----
const prof = Object.assign({cr: 0, xp: 0, owned: {}, eq: {}, daily: null, claimed: {}}, loadJ('ns_prof'));
prof.owned = prof.owned || {}; prof.claimed = prof.claimed || {}; prof.eq = Object.assign({paint: 'cian', trail: 'auto', fx: 'std', badge: 'none'}, prof.eq || {});
function saveProf(){ saveJ('ns_prof', prof); }
const COSM = {
  paint: [{id: 'cian', name: 'Color de la nave', price: 0, col: '#19c6ff'}, {id: 'carbon', name: 'Carbón', price: 100, col: '#7c8bad'}, {id: 'carmesi', name: 'Carmesí', price: 150, col: '#ff4d6d'}, {id: 'esmeralda', name: 'Esmeralda', price: 150, col: '#2fd67b'}, {id: 'violeta', name: 'Violeta', price: 150, col: '#9b6dff'}, {id: 'naranja', name: 'Ámbar', price: 180, col: '#ff8a2b'}, {id: 'magenta', name: 'Magenta', price: 200, col: '#ff5fd0'}, {id: 'hielo', name: 'Hielo', price: 250, col: '#d7f3ff'}, {id: 'oro', name: 'Oro', price: 350, col: '#ffc83d'}],
  trail: [{id: 'auto', name: 'Automática', price: 0, desc: 'Según tu rama', col: '#4fd8ff'}, {id: 'chispa', name: 'Chispas', price: 200, col: '#ffd84a'}, {id: 'hielo', name: 'Escarcha', price: 200, col: '#9fe8ff'}, {id: 'plasma', name: 'Plasma', price: 250, col: '#6dff9a'}, {id: 'fuego', name: 'Fuego', price: 300, col: '#ff7a2b'}, {id: 'nova', name: 'Nova', price: 350, col: '#ff8fe0'}, {id: 'arcoiris', name: 'Arcoíris', price: 600, col: 'rainbow'}],
  fx: [{id: 'std', name: 'Estándar', price: 0, col: '#4fd8ff'}, {id: 'oro', name: 'Lluvia de oro', price: 250, col: '#ffd84a'}, {id: 'fuego', name: 'Inferno', price: 300, col: '#ff6a3d'}, {id: 'cuantico', name: 'Cuántica', price: 350, col: '#b58bff'}, {id: 'nova', name: 'Supernova', price: 450, col: '#fff2a8'}],
  badge: [{id: 'none', name: 'Sin insignia', price: 0, sym: ''}, {id: 'star', name: 'Estrella', price: 100, sym: '★'}, {id: 'spark', name: 'Destello', price: 150, sym: '✦'}, {id: 'bolt', name: 'Rayo', price: 200, sym: '⚡'}, {id: 'skull', name: 'Calavera', price: 200, sym: '☠'}, {id: 'gem', name: 'Gema', price: 300, sym: '❖'}, {id: 'crown', name: 'Corona', price: 400, sym: '♛'}],
};
const COSM_TABS = [['paint', 'PINTURA'], ['trail', 'ESTELA'], ['fx', 'EXPLOSIÓN'], ['badge', 'INSIGNIA']];
const cosmItem = (kind, id) => COSM[kind].find(c => c.id === id) || COSM[kind][0];
const isOwned = (kind, id) => cosmItem(kind, id).price === 0 || !!prof.owned[kind + ':' + id];
// v54: naves bloqueadas (se desbloquean al derrotarlas) y color propio por nave
let shipsOwn = loadJ('ns_ships'); shipsOwn.base = 1;
let selShip = (() => { try { return localStorage.getItem('ns_selship') || 'base'; } catch(e){ return 'base'; } })();
const freeShips = () => !!NET.mode || run.mode === 'lab' || run.mode === 'tutorial' || run.mode === 'td';
const shipOpen = k => !!shipsOwn[k] || freeShips();
const startShip = () => (!freeShips() && CLASSES[selShip] && shipsOwn[selShip]) ? selShip : 'base';
function selectShip(k){ if (!shipsOwn[k] || !CLASSES[k]) return; selShip = k; try { localStorage.setItem('ns_selship', k); } catch(e){} }
function unlockShip(k){
  if (!CLASSES[k] || shipsOwn[k] || freeShips()) return;
  shipsOwn[k] = 1; saveJ('ns_ships', shipsOwn);
  toastQ.push({title: '¡NAVE DESBLOQUEADA!', name: CLASSES[k].name, desc: 'Ya puedes elegirla en NAVES y evolucionar a ella'}); try { sfx('level', .8); } catch(e){}
}
const SHIP_COL = {base:'#19c6ff', duo:'#4fd8ff', octo:'#3b82f6', fulgor:'#b7f0ff', vampiro:'#e11d48', bumeran:'#2dd4bf',
  sniper:'#ffd84a', rail:'#f59e0b', espejo:'#e5e7eb', sombra:'#8b5cf6', burst:'#ff8fe0', tempest:'#f472b6', titan:'#fb7185', horizonte:'#c084fc',
  bastion:'#7dff9a', artillera:'#22c55e', inferno:'#ff6a1a', minador:'#a3e635', colmena:'#ffa94d', rapaces:'#ef8a17', halo:'#fde68a',
  arsenal:'#ff5f6d', cascada:'#dc2626', laser:'#ff3d9a', glacial:'#d6f1ff', espinas:'#0ea5a4', marcador:'#e879f9', impacto:'#94a3b8'};
const shipCol = k => SHIP_COL[k || 'base'] || branchCol(k) || '#19c6ff';
const paintCol = cls => prof.eq.paint === 'cian' ? shipCol(cls || (state === 'menu' ? selShip : player.cls)) : cosmItem('paint', prof.eq.paint).col;
const badgeSym = () => cosmItem('badge', prof.eq.badge).sym || '';
function trailColor(id){ const c = cosmItem('trail', id).col; return c === 'rainbow' ? 'hsl(' + ((performance.now()/6) % 360 | 0) + ',95%,62%)' : c; }
function engineCol(t){ if ((t === player || t.pv) && prof.eq.trail !== 'auto') return trailColor(prof.eq.trail); return branchCol(t.cls); }
let hangarTab = 'paint', hangarPage = 0, hangarMsg = null;
function cosmAct(kind, id){
  const it = cosmItem(kind, id);
  if (!isOwned(kind, id)){
    if (prof.cr < it.price){ hangarMsg = {t: performance.now(), txt: 'Te faltan ' + (it.price - prof.cr) + ' créditos', bad: true}; try { sfx('hurt', .4); } catch(e){} return; }
    prof.cr -= it.price; prof.owned[kind + ':' + id] = 1; bump('bought'); achCheck(); try { sfx('level', .7); } catch(e){}
    hangarMsg = {t: performance.now(), txt: '¡' + it.name + ' desbloqueado!', bad: false};
  }
  prof.eq[kind] = id; saveProf();
}
// explosión del jugador según el efecto equipado
function fxBurst(x, y, col){
  const id = prof.eq.fx;
  if (id === 'oro'){ boom(x, y, '#ffd84a', 44); boom(x, y, '#fff2a8', 24); ring(x, y, '#ffd84a', 180, 5); wreck(x, y, '#ffd84a', 10, 5, 1.2); }
  else if (id === 'fuego'){ boom(x, y, '#ff6a3d', 40); boom(x, y, '#ffd84a', 22); ring(x, y, '#ff6a3d', 200, 7); ring(x, y, '#ffd84a', 120, 4); }
  else if (id === 'cuantico'){ boom(x, y, '#b58bff', 40); boom(x, y, '#6dfcff', 24); ring(x, y, '#b58bff', 150, 5); ring(x, y, '#6dfcff', 230, 3); ring(x, y, '#fff', 90, 3); }
  else if (id === 'nova'){ boom(x, y, '#fff2a8', 50); boom(x, y, '#fff', 26); for (let i = 0; i < 3; i++) ring(x, y, i ? '#ffd84a' : '#fff', 120 + i*90, 8 - i*2); addShake(6); }
}
const pilotNeed = n => 250 + 150*n;
function pilotLevel(){ let xp = prof.xp, n = 1; while (xp >= pilotNeed(n)){ xp -= pilotNeed(n); n++; } return {n, cur: xp, need: pilotNeed(n)}; }
function addCredits(n){ prof.cr += n; saveProf(); }
// paga la partida una sola vez (al morir, terminar o salir)
function settle(){
  if (!run.adapted && (player.time > 60*20 || player.dead)){ run.adapted = true; adaptRun(); }
  if (run.paid || run.mode === 'tutorial' || run.mode === 'lab' || !(player.score > 0)) return;
  run.paid = true;
  try { hist.unshift({m: run.mode, c: player.cls, s: player.score, l: player.level, k: player.kills, t: player.time, w: run.win ? 1 : 0, d: Date.now()}); hist.length = Math.min(hist.length, 40); localStorage.setItem('ns_hist', JSON.stringify(hist)); } catch(e){}
  const st = run.stars || 0, cr = Math.max(3, Math.floor(player.score/60) + player.kills*3 + (run.bossKills || 0)*40 + st*50 + (run.win ? 80 : 0));
  const xp = Math.round(cr*1.4 + player.level*6), before = pilotLevel().n;
  prof.cr += cr; prof.xp += xp; const after = pilotLevel().n;
  run.reward = {cr, xp, lvl: after > before ? after : 0}; bump('credits', cr); saveProf();
  if (run.reward.lvl){ sfx('level'); floatText(player.x, player.y - 70, '¡NIVEL DE PILOTO ' + after + '!', '#ffd84a', 22); }
}
// ---- v28: desafíos diarios ----
const toastQ = [];
const DAILY_POOL = [
  {stat: 'kills', txt: n => 'Elimina a ' + n + ' rivales', n: [6, 12, 20], rew: [50, 90, 150]},
  {stat: 'shapes', txt: n => 'Destruye ' + n + ' objetos', n: [40, 80, 140], rew: [40, 80, 130]},
  {stat: 'bosses', txt: n => 'Derrota a ' + n + (n > 1 ? ' jefes' : ' jefe'), n: [1, 2, 3], rew: [70, 130, 200]},
  {stat: 'score', max: 1, txt: n => 'Alcanza ' + n + ' puntos en una partida', n: [2500, 6000, 12000], rew: [50, 100, 170]},
  {stat: 'time', txt: n => 'Juega ' + n + ' minutos', n: [4, 8, 14], rew: [40, 80, 140]},
  {stat: 'wins', txt: n => 'Gana ' + n + (n > 1 ? ' partidas' : ' partida') + ' con final', n: [1, 2, 3], rew: [80, 140, 220]},
  {stat: 'level', max: 1, txt: n => 'Alcanza el nivel ' + n + ' en una partida', n: [10, 16, 22], rew: [40, 80, 130]},
  {stat: 'evos', txt: n => 'Evoluciona tu nave ' + n + ' veces', n: [2, 3, 5], rew: [40, 70, 120]},
];
const ymd = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function dailyEnsure(){
  const today = ymd(); if (prof.daily && prof.daily.day === today) return prof.daily;
  let a = 0; for (const ch of today) a = (a*31 + ch.charCodeAt(0)) >>> 0; const rnd = () => (a = (a*1664525 + 1013904223) >>> 0) / 4294967296;
  const pool = DAILY_POOL.slice(); for (let i = pool.length - 1; i > 0; i--){ const j = Math.floor(rnd()*(i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const prev = prof.daily || {};
  prof.daily = {day: today, streak: prev.streak || 0, last: prev.last || '', prog: {}, allDone: false, list: pool.slice(0, 3).map((q, i) => ({stat: q.stat, n: q.n[i], tgt: q.stat === 'time' ? q.n[i]*60 : q.n[i], rew: q.rew[i], txt: q.txt(q.n[i]), max: !!q.max, done: false}))};
  saveProf(); return prof.daily;
}
function dstat(stat, n = 1, isMax){
  if (run.mode === 'tutorial' || run.mode === 'lab') return; const d = dailyEnsure();
  d.prog[stat] = isMax ? Math.max(d.prog[stat] || 0, n) : (d.prog[stat] || 0) + n;
  let ch = false;
  for (const q of d.list){ if (q.done || q.stat !== stat || d.prog[stat] < q.tgt) continue; q.done = true; ch = true; addCredits(q.rew); bump('dailyDone'); toastQ.push({title: 'DESAFÍO DIARIO COMPLETADO', name: q.txt, desc: '+' + q.rew + ' créditos'}); try { sfx('level', .7); } catch(e){} }
  if (ch && !d.allDone && d.list.every(q => q.done)){
    d.allDone = true; const y = new Date(); y.setDate(y.getDate() - 1); d.streak = (d.last === ymd(y) ? d.streak : 0) + 1; d.last = d.day;
    const bonus = 50*Math.min(d.streak, 6); addCredits(bonus); lstats.streakMax = Math.max(lstats.streakMax || 0, d.streak);
    toastQ.push({title: '¡TODOS LOS DESAFÍOS! RACHA ' + d.streak, name: '+' + bonus + ' créditos de bonificación', desc: 'Vuelve mañana para mantener la racha'});
  }
  if (ch){ saveProf(); achCheck(); }
}
function secTick(){
  if (run.mode === 'tutorial') return;
  bump('playsec'); dstat('time', 1); dstat('score', player.score, true); dstat('level', player.level, true);
  lstats.maxlevel = Math.max(lstats.maxlevel || 0, player.level); lstats.maxscore = Math.max(lstats.maxscore || 0, player.score);
  if (player.time % 600 === 0) achCheck();
}
const JEFES_ORDER = ['espectro', 'matriarca', 'coloso', 'faro', 'abismo'];
let modeId = (() => { try { const m = localStorage.getItem('ns_mode'); return MODES[m] ? m : 'infinito'; } catch(e){ return 'infinito'; } })();
let hist = (() => { try { const h = JSON.parse(localStorage.getItem('ns_hist') || '[]'); return Array.isArray(h) ? h : []; } catch(e){ return []; } })();
let records = (() => { try { return JSON.parse(localStorage.getItem('ns_rec') || '{}') || {}; } catch(e){ return {}; } })();
function saveRecords(){ try { localStorage.setItem('ns_rec', JSON.stringify(records)); } catch(e){} }
function setMode(id){ modeId = id; try { localStorage.setItem('ns_mode', id); } catch(e){} }
let run = {mode: 'infinito', t: 0, over: false};
const killFeed = [];
function feed(txt, mine){ if (NET.mode === 'host') NET.pushEv({k: 'feed', s: txt}); killFeed.push({txt, mine, t: performance.now()}); if (killFeed.length > 5) killFeed.shift(); }
let achPage = 0;
let menuPage = 'main';
const shapeTarget = () => run.mode === 'td' || run.mode === 'tdc' ? 0 : Math.round(90 * (WORLD/3000) ** 2);
const teamN = () => Math.max(3, Math.round(DIFFS[diffId].bots * SIZES[sizeId].bots / 2));
const teamBase = tm => tm === 'a' ? {x: WORLD*.13, y: WORLD*.87} : {x: WORLD*.87, y: WORLD*.13};
const TEAM_COL = {a: '#35b7ff', b: '#ff5f6d'};
const ACC = Object.assign({cb: false, shake: true, flash: true, text: 1}, (() => { try { return JSON.parse(localStorage.getItem('ns_acc') || '{}'); } catch(e){ return {}; } })());
function setAcc(k, v){ ACC[k] = v; try { localStorage.setItem('ns_acc', JSON.stringify(ACC)); } catch(e){}
  if (k === 'cb'){ TEAM_COL.b = v ? '#ffa31a' : '#ff5f6d'; try { for (const e of enemies) if (e.tm === 'b') e.color = TEAM_COL.b; } catch(e){} } }
TEAM_COL.b = ACC.cb ? '#ffa31a' : '#ff5f6d';
const friend = (a, b) => !!(a && b && a.tm && a.tm === b.tm);
const botTarget = () => {
  const n = Math.round(DIFFS[diffId].bots * SIZES[sizeId].bots);
  return run.mode === 'tutorial' || run.mode === 'lab' || run.mode === 'td' || run.mode === 'tdc' ? 0 : run.mode === 'equipos' ? teamN()*2 - 1 : run.mode === 'jefes' ? Math.max(2, Math.round(n*.4)) : run.mode === 'oleadas' ? 0 : run.mode === 'ultimo' ? Math.max(5, Math.round(7 * SIZES[sizeId].bots)) : n;
};
function setSize(id){ sizeId = id; WORLD = SIZES[id].w; try { localStorage.setItem('ns_size', id); } catch(e){} rebuildWorld(); }
let diffId = (() => { try { const d = localStorage.getItem('ns_diff'); return DIFFS[d] ? d : 'normal'; } catch(e){ return 'normal'; } })();
function setDiff(id){ diffId = id; try { localStorage.setItem('ns_diff', id); } catch(e){} }
let mapId = (() => { try { const m = localStorage.getItem('ns_map'); return MAPS[m] ? m : 'llanura'; } catch(e){ return 'llanura'; } })();
let MAP = MAPS[mapId];
const rocks = [], walls = [], lavas = [];
function buildMap(id){
  mapId = id; MAP = MAPS[id]; rocks.length = 0; walls.length = 0; lavas.length = 0;
  try { localStorage.setItem('ns_map', id); } catch(e){}
  const C = WORLD/2, kA = (WORLD/3000) ** 2, clear = (x, y, r) => Math.hypot(x-C, y-C) > r + 340;
  const tryPlace = (n, fn) => { let k = 0, guard = 0; while (k < n && guard++ < n*30){ if (fn()) k++; } };
  if (id === 'asteroides'){
    tryPlace(Math.round(40*kA), () => { const r = rand(45, 120), x = rand(r+40, WORLD-r-40), y = rand(r+40, WORLD-r-40);
      if (!clear(x, y, r) || rocks.some(o => Math.hypot(o.x-x, o.y-y) < o.r + r + 90)) return false;
      rocks.push({x, y, r, rot: rand(0, 6.28), sides: 7 + (Math.random()*4|0)}); return true; });
  }
  if (id === 'cristal'){
    const T = 44, add = (x, y, w, h) => { if (!(x < C+330 && x+w > C-330 && y < C+330 && y+h > C-330)) walls.push({x, y, w, h}); };
    const ns = Math.max(2, Math.floor(WORLD/600) - 1), gs = []; for (let i = 1; i <= ns; i++) gs.push(i*WORLD/(ns + 1));
    for (const gx of gs) for (const gy of gs){
      if (Math.random() < .5) add(gx - 240, gy - T/2, 480, T); else add(gx - T/2, gy - 240, T, 480);
      if (Math.random() < .35) add(gx - T/2 + (Math.random()<.5?-300:300), gy - 150, T, 300);
    }
    add(0, C-T/2, 380, T); add(WORLD-380, C-T/2, 380, T); add(C-T/2, 0, T, 380); add(C-T/2, WORLD-380, T, 380);
  }
  if (id === 'volcan'){
    tryPlace(Math.round(14*kA), () => { const r = rand(95, 175), x = rand(r+60, WORLD-r-60), y = rand(r+60, WORLD-r-60);
      if (!clear(x, y, r) || lavas.some(o => Math.hypot(o.x-x, o.y-y) < o.r + r + 120)) return false; lavas.push({x, y, r, ph: rand(0, 6)}); return true; });
    tryPlace(Math.round(16*kA), () => { const r = rand(40, 80), x = rand(r+40, WORLD-r-40), y = rand(r+40, WORLD-r-40);
      if (!clear(x, y, r) || lavas.some(o => Math.hypot(o.x-x, o.y-y) < o.r + r + 20) || rocks.some(o => Math.hypot(o.x-x, o.y-y) < o.r + r + 80)) return false; rocks.push({x, y, r, rot: rand(0,6.28), sides: 8, dark: 1}); return true; });
  }
  // recolocar entidades que hayan quedado dentro de obstáculos
  for (const sh of shapes){ if (blockedAt(sh.x, sh.y, sh.r + 10)){ const p = freeSpot(sh.r + 10); sh.x = p.x; sh.y = p.y; } }
  for (const e of enemies){ if (blockedAt(e.x, e.y, e.r + 10)){ const p = freeSpot(e.r + 10); e.x = p.x; e.y = p.y; } }
  buildNav();
}
// ---- v29: navegación de la IA (rejilla + A*) ----
const NC = 50; let nav = null, navN = 0, navBudget = 0;
function buildNav(){
  if (!rocks.length && !walls.length && !lavas.length){ nav = null; return; }
  navN = Math.ceil(WORLD/NC); nav = new Uint8Array(navN*navN);
  for (let j = 0; j < navN; j++) for (let i = 0; i < navN; i++) nav[j*navN + i] = blockedAt((i + .5)*NC, (j + .5)*NC, 36) ? 1 : 0;
}
const navBlocked = (x, y) => { if (!nav) return false; const i = (x/NC)|0, j = (y/NC)|0; return i < 0 || j < 0 || i >= navN || j >= navN || nav[j*navN + i] === 1; };
function lineClear(x0, y0, x1, y1){
  if (!nav) return true; const d = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(d/20);
  for (let k = 1; k <= n; k++){ const t = k/n; if (navBlocked(x0 + (x1 - x0)*t, y0 + (y1 - y0)*t)) return false; } return true;
}
function navFree(x, y){
  let i = Math.max(0, Math.min(navN - 1, (x/NC)|0)), j = Math.max(0, Math.min(navN - 1, (y/NC)|0));
  if (!nav[j*navN + i]) return j*navN + i;
  for (let rad = 1; rad <= 8; rad++) for (let dj = -rad; dj <= rad; dj++) for (let di = -rad; di <= rad; di++){
    if (Math.max(Math.abs(di), Math.abs(dj)) !== rad) continue; const a = i + di, b = j + dj; if (a >= 0 && b >= 0 && a < navN && b < navN && !nav[b*navN + a]) return b*navN + a; }
  return j*navN + i;
}
let _ng = null, _nf = null, _nfrom = null, _nstamp = null, _ncur = 0;
function findPath(x0, y0, x1, y1){
  const N = navN*navN; if (!_ng || _ng.length !== N){ _ng = new Float32Array(N); _nfrom = new Int32Array(N); _nstamp = new Int32Array(N); _ncur = 0; }
  const s0 = navFree(x0, y0), g0 = navFree(x1, y1), gx = g0 % navN, gy = (g0/navN)|0; ++_ncur;
  const heap = [[0, s0]]; _ng[s0] = 0; _nstamp[s0] = _ncur; _nfrom[s0] = -1; let exp = 0, found = false;
  const push = it => { heap.push(it); let i = heap.length - 1; while (i > 0){ const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length){ heap[0] = last; let i = 0; for (;;){ let l = i*2 + 1, r = l + 1, m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  while (heap.length && exp++ < 5000){
    const [, cur] = pop(); if (cur === g0){ found = true; break; }
    const cx = cur % navN, cy = (cur/navN)|0, cg = _ng[cur];
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++){
      if (!dx && !dy) continue; const nx = cx + dx, ny = cy + dy; if (nx < 0 || ny < 0 || nx >= navN || ny >= navN) continue;
      const ni = ny*navN + nx; if (nav[ni]) continue; if (dx && dy && (nav[cy*navN + nx] || nav[ny*navN + cx])) continue;
      const ng = cg + (dx && dy ? 1.414 : 1); if (_nstamp[ni] === _ncur && _ng[ni] <= ng) continue;
      _ng[ni] = ng; _nstamp[ni] = _ncur; _nfrom[ni] = cur; push([ng + Math.hypot(nx - gx, ny - gy), ni]);
    }
  }
  if (!found) return null;
  const P = []; for (let c = g0; c !== -1; c = _nfrom[c]) P.push({x: (c % navN + .5)*NC, y: (((c/navN)|0) + .5)*NC}); P.reverse(); P.push({x: x1, y: y1});
  const out = []; let a = 0; while (a < P.length - 1){ let b = P.length - 1; while (b > a + 1 && !lineClear(P[a].x, P[a].y, P[b].x, P[b].y)) b--; out.push(P[b]); a = b; }
  return out;
}
// dirección hacia (tx,ty) siguiendo ruta si hay obstáculos de por medio; null = ir recto
function navDir(e, tx, ty){
  if (!nav || lineClear(e.x, e.y, tx, ty)){ e.np = null; return null; }
  if (!e.np || e.npT <= 0 || Math.hypot(e.np.gx - tx, e.np.gy - ty) > 170){
    if (navBudget > 0 || !e.np){ navBudget--; e.np = {pts: findPath(e.x, e.y, tx, ty), gx: tx, gy: ty, i: 0}; e.npT = 45; }
  }
  e.npT--; const P = e.np && e.np.pts; if (!P || !P.length) return null;
  while (e.np.i < P.length - 1 && Math.hypot(P[e.np.i].x - e.x, P[e.np.i].y - e.y) < 48) e.np.i++;
  const p = P[e.np.i], dx = p.x - e.x, dy = p.y - e.y, dl = Math.hypot(dx, dy) || 1; return {x: dx/dl, y: dy/dl};
}
function avoidWalls(e, mx, my){
  const l = Math.hypot(mx, my); if (l < .05) return [mx, my];
  const ux = mx/l, uy = my/l, look = 60 + Math.hypot(e.vx || 0, e.vy || 0)*8, ok = (vx, vy) => !navBlocked(e.x + vx*look, e.y + vy*look) && !navBlocked(e.x + vx*look*.5, e.y + vy*look*.5);
  if (ok(ux, uy)) return [mx, my];
  const sg = e.avSide || (e.avSide = Math.random() < .5 ? 1 : -1);
  for (const da of [.6, 1.1, 1.6, 2.3]) for (const sgn of [sg, -sg]){ const c = Math.cos(da*sgn), s2 = Math.sin(da*sgn), vx = ux*c - uy*s2, vy = ux*s2 + uy*c; if (ok(vx, vy)){ e.avSide = sgn; return [vx*l, vy*l]; } }
  return [mx, my];
}
function blockedAt(x, y, r){
  for (const o of rocks) if (Math.hypot(o.x-x, o.y-y) < o.r + r) return true;
  for (const w of walls){ const cx = Math.max(w.x, Math.min(x, w.x+w.w)), cy = Math.max(w.y, Math.min(y, w.y+w.h)); if (Math.hypot(cx-x, cy-y) < r) return true; }
  for (const l of lavas) if (Math.hypot(l.x-x, l.y-y) < l.r + r*.5) return true;
  return false;
}
function freeSpot(r){ let x, y, k = 0; do { x = rand(80, WORLD-80); y = rand(80, WORLD-80); } while (blockedAt(x, y, r) && k++ < 60); return {x, y}; }
// colisión círculo vs obstáculos (empuja y anula la velocidad hacia el obstáculo)
function resolveObstacles(e){
  for (const o of rocks){
    const dx = e.x-o.x, dy = e.y-o.y, d = Math.hypot(dx, dy) || 1, min = e.r + o.r*.92;
    if (d < min){ const nx = dx/d, ny = dy/d; e.x = o.x + nx*min; e.y = o.y + ny*min; const vn = (e.vx||0)*nx + (e.vy||0)*ny; if (vn < 0){ e.vx -= vn*nx*1.2; e.vy -= vn*ny*1.2; } }
  }
  for (const w of walls){
    const cx = Math.max(w.x, Math.min(e.x, w.x+w.w)), cy = Math.max(w.y, Math.min(e.y, w.y+w.h)), dx = e.x-cx, dy = e.y-cy, d = Math.hypot(dx, dy);
    if (d < e.r){
      let nx, ny;
      if (d > .001){ nx = dx/d; ny = dy/d; } else { const l = e.x - w.x, r2 = w.x+w.w - e.x, t = e.y - w.y, bt = w.y+w.h - e.y, m = Math.min(l, r2, t, bt); if (m === l){ nx=-1; ny=0; } else if (m === r2){ nx=1; ny=0; } else if (m === t){ nx=0; ny=-1; } else { nx=0; ny=1; } }
      e.x = cx + nx*e.r + (d > .001 ? 0 : nx*2); e.y = cy + ny*e.r + (d > .001 ? 0 : ny*2);
      const vn = (e.vx||0)*nx + (e.vy||0)*ny; if (vn < 0){ e.vx -= vn*nx*1.2; e.vy -= vn*ny*1.2; }
    }
  }
}
function bulletHitObstacle(b){
  if (b.noHit) return;
  for (const o of rocks){
    const dx = b.x-o.x, dy = b.y-o.y, d = Math.hypot(dx, dy) || 1;
    if (d < o.r*.92 + b.r){
      if (b.bounce > 0){ const nx = dx/d, ny = dy/d, vn = b.vx*nx + b.vy*ny; b.vx -= 2*vn*nx; b.vy -= 2*vn*ny; b.x = o.x + nx*(o.r*.92 + b.r + 1); b.y = o.y + ny*(o.r*.92 + b.r + 1); b.bounce--; b.dmg *= b.growth || 1; sfx('bounce'); ring(b.x, b.y, '#fff', 22, 3); }
      else { b.life = 0; ring(b.x, b.y, '#aab', 16, 2); }
      return;
    }
  }
  for (const w of walls){
    if (b.x > w.x - b.r && b.x < w.x + w.w + b.r && b.y > w.y - b.r && b.y < w.y + w.h + b.r){
      if (b.bounce > 0){
        const px = b.x - b.vx, py = b.y - b.vy, fromSide = (px < w.x || px > w.x + w.w) && !(py < w.y || py > w.y + w.h);
        if (fromSide) b.vx *= -1; else b.vy *= -1;
        b.x += b.vx*1.5; b.y += b.vy*1.5; b.bounce--; b.dmg *= b.growth || 1; sfx('bounce'); ring(b.x, b.y, '#8ff0ff', 22, 3);
      } else { b.life = 0; ring(b.x, b.y, '#8ff0ff', 18, 2); }
      return;
    }
  }
}
function boostPlayer(n){ for (let i = 0; i < n; i++) gainXp(player, xpNeed(player.level)); }
function startGame(mode = modeId){
  if (typeof mode !== 'string') mode = modeId;
  if (!playerName.trim()) playerName = 'Piloto'; player.name = playerName.trim(); try { localStorage.setItem('ns_name', player.name); } catch(e){}
  if (state === 'play' || state === 'paused') settle();
  structs.length = 0; killFeed.length = 0; respawn(); for (const a of [bullets, bosses, drones, pickups, arcs, meteors, scorches, mines, enemies, enemyRespawns, texts, rings, flashes, particles, debris]) a.length = 0;
  run = {mode, t: 0, tutStep: 0, moved: 0, over: false, bossesDone: 0, bossCd: 60*12, endAt: 0, zone: null, result: null, wave: 0, wcd: 60*5, wmax: 0};
  lstats.maps = lstats.maps || {}; lstats.sizes = lstats.sizes || {}; if (mode !== 'tutorial' && mode !== 'lab'){ lstats.maps[mapId] = 1; lstats.sizes[sizeId] = 1; achCheck(); }
  if (mode === 'ultimo'){ run.zone = {cx: WORLD/2 + rand(-.1, .1)*WORLD, cy: WORLD/2 + rand(-.1, .1)*WORLD, R0: WORLD*.78, Rend: 230, R: WORLD*.78}; boostPlayer(7); }
  if (mode === 'jefes') boostPlayer(7);
  if (mode === 'oleadas') boostPlayer(5);
  if (mode !== 'infinito' && mode !== 'lab') player.cls = 'base'; // todos empiezan con la nave inicial
  player.tm = mode === 'equipos' || mode === 'td' || mode === 'tdc' ? 'a' : undefined;
  if (mode === 'equipos'){ boostPlayer(4); run.lv0 = player.level; run.tk = {a: 0, b: 0}; run.tkTarget = Math.round(30*Math.sqrt(WORLD/3000)/5)*5; run.rez = 0; }
  if (mode === 'lab') WORLD = SIZES[SIZE_IDS[0]].w;
  buildMap(mapId); shapes.length = 0; for (let i = shapeTarget(); i > 0; i--) spawnShape();
  relocateAll(); if (mode === 'equipos'){ const B = teamBase('a'); const p = freeNear(B.x, B.y, 40); player.x = p.x; player.y = p.y; }
  while (enemies.length < botTarget()) spawnEnemy();
  player.cls = mode !== 'infinito' || NET.mode ? 'base' : (shipsOwn[selShip] && CLASSES[selShip] ? selShip : 'base'); player.hp = player.maxHp = derived(player).maxHp;
  if (mode === 'td' || mode === 'tdc') tdInit(mode);
  if (mode === 'lab') labInit();
  state = mode === 'lab' ? 'labpick' : 'play'; initAudio(); eventTimer = 60*28; activeEvent = null; bossTimer = 60*40; bossWarn = 0; crashTimer = 200;
}
// ---- v31: Laboratorio ----
let labFast = true, labScroll = 0, labTouch = null, labBossI = 0;
let _lsl = null; const labList = () => _lsl || (_lsl = (() => { const out = []; (function w(c){ if (CLASSES[c] && CLASSES[c].barrels) out.push(c); for (const n of (NEXT[c] || [])) w(n); })('base'); return out; })());
function labInit(){
  run.paid = true; labFast = true; labScroll = 0; labBossI = 0;
  boostPlayer(45); for (let i = 0; i < 400 && player.points > 0; i++) doUpgrade(i % 7);
  player.hp = player.maxHp = derived(player).maxHp; player.shield = 0; player.cls = 'base';
  labDummies(3);
}
function spawnDummy(x, y){
  const z = {sp:0}; enemies.push({x, y, vx:0, vy:0, r:30, angle:Math.PI, hp:6000, maxHp:6000, cd:0, score:0, recoil:0, level:1, xp:0, points:0, up:{regen:0,maxHp:0,bdmg:0,bspd:0,reload:0,move:0},
    color:'#9aa5c4', name:'Muñeco', cls:'base', slow:0, frenzy:0, aim:{x:0,y:0,active:false}, team:'dummy' + Math.random(), target:null, wander:0, think:0, dummy:true});
}
function labDummies(n){
  for (let i = 0; i < n; i++){ const a = -.7 + i/Math.max(1, n - 1)*1.4 + rand(-.1, .1), d = rand(300, 460); let x = player.x + Math.cos(a)*d, y = player.y + Math.sin(a)*d;
    if (blockedAt(x, y, 40)){ const p = freeSpot(40); x = p.x; y = p.y; } spawnDummy(x, y); }
}
function setLabShip(k){
  player.cls = k; player.hp = player.maxHp = derived(player).maxHp; player.abilCd = 0; player.frenzy = 0; player.rapid = 0; player.shield = 40;
  for (let i = drones.length-1; i >= 0; i--) if (drones[i].owner === player) drones.splice(i, 1);
  bullets.length = 0; ring(player.x, player.y, branchCol(k) || '#fff', 160, 7); sfx('evolve'); state = 'play';
}
function labStep(){
  player.hp = player.maxHp; player.score = 0; if (labFast && player.abilCd > 90) player.abilCd = 90;
  if (enemies.filter(e => e.dummy).length < 1 && !run.labNoRespawn) labDummies(2);
}
function labClear(){ enemies.length = 0; bosses.length = 0; bullets.length = 0; for (let i = drones.length-1; i >= 0; i--) if (drones[i].owner !== player) drones.splice(i, 1); for (let i = shapes.length-1; i >= 0; i--) if (shapes[i].crasher) shapes.splice(i, 1); run.labNoRespawn = false; }
function labRival(){ spawnEnemy(); const e = enemies[enemies.length-1], a = rand(0, PI2); e.x = Math.max(80, Math.min(WORLD-80, player.x + Math.cos(a)*520)); e.y = Math.max(80, Math.min(WORLD-80, player.y + Math.sin(a)*520)); if (blockedAt(e.x, e.y, 40)){ const p = freeSpot(40); e.x = p.x; e.y = p.y; } e.cls = labList()[(Math.random()*labList().length)|0]; e.hp = e.maxHp = 600; }
function labBoss(){ if (bosses.length) return; spawnBoss(JEFES_ORDER[labBossI++ % JEFES_ORDER.length]); }
function labShapes(){ for (let i = 0; i < 14; i++) spawnShape(); }
const POWER = {"duo": "Doble cañón: más cadencia que el básico.", "sniper": "Disparo rápido y certero de largo alcance.", "burst": "Abanico corto de tres balas.", "bastion": "Casco blindado y lento, mucha vida.", "colmena": "Lanza un enjambre de drones que persiguen.", "arsenal": "Misiles teledirigidos.", "octo": "Dispara en todas direcciones a la vez (8 cañones).", "fulgor": "Rayos que saltan entre enemigos y descargas eléctricas automáticas.", "rail": "Bala perforante que atraviesa varios enemigos.", "espejo": "Balas que rebotan en los bordes y ganan daño.", "tempest": "Escopeta: abanico de 9 balas.", "titan": "Proyectil enorme y lento de gran daño.", "horizonte": "Singularidad que atrae y luego implosiona.", "artillera": "Torretas automáticas de largo alcance.", "rapaces": "Drones kamikaze que se lanzan en picado.", "halo": "Drones guardianes que orbitan y bloquean balas.", "cascada": "Misiles que se dividen en submuniciones.", "vampiro": "Sus balas le devuelven vida.", "bumeran": "Proyectil perforante que regresa a la nave.", "sombra": "Sigilo tras 1,3 s quieta; el primer disparo hace x2,4.", "inferno": "Lanzallamas corto que incendia.", "minador": "Siembra minas que explotan al acercarse.", "glacial": "Cuatro impactos congelan al rival; antes lo ralentizan.", "espinas": "Casco con púas: devuelve parte del daño que recibe.", "marcador": "Marca al rival: recibe +35 % de daño de todas las balas.", "impacto": "Proyectil pesado que empuja con fuerza al rival.", "laser": "Rayo continuo que atraviesa todo en su línea."};
const ABIL_INFO = {dash: 'Impulso hacia delante con escudo breve', focus: 'Cadencia de disparo muy alta unos segundos', pulse: 'Onda que daña y repele a los cercanos y borra balas', bulwark: 'Escudo grueso temporal', frenzy: 'Frenesí: tus drones/proyectiles aceleran', barrage: 'Lanza 8 misiles teledirigidos en círculo'};
function drawLabPanel(){
  if (state !== 'play') return;
  const ab = abilityOf(player.cls), small = H < 560, pw = small ? 196 : 224, px = W - pw - 8, bh = small ? 24 : touchMode && BIG ? 42 : 30, gap = 5;
  const items = [
    ['CAMBIAR NAVE (L)', () => { state = 'labpick'; }, '#ff9d4a'],
    [ab ? (player.abilCd > 0 ? ab.name + ' ' + Math.ceil(player.abilCd/60) + 's' : '⚡ ' + ab.name.toUpperCase() + ' (E)') : 'SIN HABILIDAD', () => useAbility(), ab ? shipCol(player.cls) : '#35435f'],
    ['+ MUÑECOS', () => labDummies(3), '#8d9ab4'], ['+ RIVAL', labRival, '#ff5f6d'], ['+ FORMAS', labShapes, '#4fd8ff'], ['JEFE', labBoss, '#b58bff'],
    ['LIMPIAR', labClear, '#35435f'], ['RECARGA: ' + (labFast ? 'RÁPIDA' : 'NORMAL'), () => { labFast = !labFast; }, labFast ? '#7dff9a' : '#35435f'], ['SALIR', goMenu, '#35435f'],
  ];
  const pdl = POWER[player.cls] ? wrapText(POWER[player.cls], pw - 20, '10px system-ui') : [], pex = pdl.length ? pdl.length*12 + 6 : 0, colW = (pw - 24)/2, rowsN = 2 + Math.ceil((items.length - 2)/2), hh = 58 + pex + rowsN*(bh + gap), top = Math.max(small ? 100 : 182, Math.min(H - hh - 170, H*.3));
  panel(px, top, pw, hh, 12, 'rgba(255,157,74,.5)');
  label(CLASSES[player.cls].name.toUpperCase(), px + pw/2, top + 20, 'bold 14px system-ui', '#fff', 'center', 0);
  label('Nivel ' + ['base', 'I', 'II', 'III'][DEPTH[player.cls] || 0] + (ab ? ' · ' + ab.name : ''), px + pw/2, top + 38, '11px system-ui', '#b4bfd6', 'center', 0);
  pdl.forEach((l, i) => label(l, px + pw/2, top + 52 + i*12, '10px system-ui', '#9fb0d0', 'center', 0));
  let y = top + 48 + pex;
  items.forEach(([t, fn, col], i) => { if (i < 2){ btn(px + 8, y, pw - 16, bh, t, fn, {col, font: small ? 10 : 11, r: 8}); y += bh + gap; } else { const k = (i - 2) % 2; btn(px + 8 + k*(colW + 8), y, colW, bh, t, fn, {col, font: small ? 9 : 10, r: 8}); if (k === 1 || i === items.length - 1) y += bh + gap; } });
}
let labHover = null;
function drawLabPick(){
  uiButtons = []; drawMenuBg(); ctx.fillStyle = 'rgba(3,6,18,.6)'; ctx.fillRect(0, 0, W, H);
  const cx = W/2, small = H < 520, cw = small ? 104 : 124, chh = small ? 92 : 112, gap = 10, cols = Math.max(2, Math.floor((W - 24 + gap)/(cw + gap))), x0 = cx - (cols*cw + (cols - 1)*gap)/2, topBar = small ? 50 : 70;
  const groups = [['NAVE BASE', 0], ['EVOLUCIÓN I', 1], ['EVOLUCIÓN II', 2], ['EVOLUCIÓN III', 3]];
  let y = topBar + 10 - labScroll, total = 0;
  const maxS = () => Math.max(0, total - (H - topBar - 8));
  const cards = [];
  for (const [gn, dp] of groups){ const list = labList().filter(k => (DEPTH[k] || 0) === dp); if (!list.length) continue; cards.push({hdr: gn, n: list.length}); list.forEach(k => cards.push({k})); }
  let col = 0; const draws = [];
  for (const c of cards){
    if (c.hdr){ if (col) { y += chh + gap; col = 0; } draws.push({hdr: c.hdr, y}); y += 22; continue; }
    draws.push({k: c.k, x: x0 + col*(cw + gap), y}); if (++col >= cols){ col = 0; y += chh + gap; }
  }
  if (col) y += chh + gap; total = y + labScroll - topBar - 10; labScroll = Math.max(0, Math.min(labScroll, maxS()));
  for (const d of draws){
    if (d.y > H || d.y < topBar - chh - 30) continue;
    if (d.hdr){ label(d.hdr, x0, d.y + 14, 'bold 11px system-ui', UI.dimmer, 'left', 0); continue; }
    const k = d.k, on = k === player.cls, h0 = hov(d.x, d.y, cw, chh), bc = branchCol(k) || '#9fb0d0';
    panel(d.x, d.y, cw, chh, 12, on ? '#ffd84a' : h0 ? bc : undefined);
    if (h0){ rr(d.x, d.y, cw, chh, 12); ctx.globalAlpha = .12; ctx.fillStyle = bc; ctx.fill(); ctx.globalAlpha = 1; }
    drawTankIcon(d.x + cw/2, d.y + (small ? 34 : 42), small ? 26 : 32, k, bc);
    label(CLASSES[k].name, d.x + cw/2, d.y + chh - (small ? 22 : 28), 'bold ' + (small ? 11 : 12) + 'px system-ui', on ? '#ffd84a' : '#fff', 'center', 0);
    const ab = abilityOf(k); label(ab ? '⚡ ' + ab.name : 'sin habilidad', d.x + cw/2, d.y + chh - (small ? 8 : 10), '10px system-ui', ab ? shipCol(k) : UI.dimmer, 'center', 0);
    if (d.y > topBar - 10) uiButtons.push({x: d.x, y: Math.max(d.y, topBar), w: cw, h: chh, fn: () => { if (!labTouch || labTouch.moved < 10) setLabShip(k); }, lab: 1});
  }
  ctx.fillStyle = 'rgba(4,7,20,.96)'; ctx.fillRect(0, 0, W, topBar); { const lg = ctx.createLinearGradient(0, 0, W, 0); lg.addColorStop(0, 'rgba(255,157,74,0)'); lg.addColorStop(.5, 'rgba(255,157,74,.8)'); lg.addColorStop(1, 'rgba(25,198,255,0)'); ctx.fillStyle = lg; ctx.fillRect(0, topBar - 2, W, 2); logoMark(ctx, 28, topBar/2, small ? 15 : 19, {glow: .2}); }
  const narrow = W < 560; label(narrow ? 'ELIGE TU NAVE' : 'LABORATORIO · ELIGE UNA NAVE', narrow ? 54 : cx, small ? 30 : 38, '900 ' + (small || narrow ? 15 : 21) + 'px Orbitron, system-ui', '#ff9d4a', narrow ? 'left' : 'center', 0);
  if (!small && !narrow) label('Tendrás todas las mejoras al máximo, muñecos de práctica y habilidad con recarga rápida', cx, 58, '12px system-ui', UI.dim, 'center', 0);
  btn(W - 100, 10, 90, 32, 'VOLVER', () => { state = 'play'; }, {col: '#35435f', font: 12, r: 10});
  uiButtons = uiButtons.filter(b => !(b.lab && b.y + b.h < topBar)); labHover = null;
}
addEventListener('wheel', e => { if (state === 'labpick') labScroll += e.deltaY*.7; }, {passive: true});
cv.addEventListener('touchstart', e => { if (state === 'labpick'){ const t = e.changedTouches[0]; labTouch = {y: t.clientY, moved: 0}; } }, {passive: true});
cv.addEventListener('touchmove', e => { if (state === 'labpick' && labTouch){ const y = e.changedTouches[0].clientY; labScroll -= y - labTouch.y; labTouch.moved += Math.abs(y - labTouch.y); labTouch.y = y; } }, {passive: true});
cv.addEventListener('touchend', e => { if (state === 'labpick' && labTouch && labTouch.moved < 10){ const t = e.changedTouches[0], b = hitButton(t.clientX, t.clientY); if (b && b.lab) b.fn(); } if (state === 'labpick' && labTouch && !e.touches.length) labTouch = null; }, {passive: true});
function startTutorial(){ startGame('tutorial'); }
function rebuildWorld(){ buildMap(mapId); shapes.length = 0; for (let i = shapeTarget(); i > 0; i--) spawnShape(); }
function freeNear(x, y, r){ for (let k = 0; k < 40; k++){ const px = Math.max(80, Math.min(WORLD-80, x + rand(-260, 260))), py = Math.max(80, Math.min(WORLD-80, y + rand(-260, 260))); if (!blockedAt(px, py, r)) return {x: px, y: py}; } return freeSpot(r); }
function relocateAll(){
  player.x = WORLD/2; player.y = WORLD/2; player.vx = player.vy = 0;
}
function togglePause(){ if (state === 'play') state = 'paused'; else if (state === 'paused'){ if (run.td && run.td.help){ tdHelpClose(); return; } state = 'play'; } }
let treeCenter = false;
function toggleTree(){ if (state === 'play'){ state = 'tree'; treeCenter = true; run.tree = 1; } else if (state === 'tree') state = 'play'; }
const keys = {};
function doUpgrade(i){
  if (NET.mode === 'client'){ if (!player.dead && player.points > 0){ NET.csend({k: 'up', i}); sfx('upgrade'); } return; }
  if (player.dead || player.points <= 0) return;
  const k = STATS[i].k;
  if (STATS[i].gold && !goldReady(player)) return;
  if (player.up[k] < (STATS[i].max || 7)){ player.up[k]++; player.points--; sfx('upgrade'); run.upg = (run.upg || 0) + 1; }
}
function pendingClasses(){
  if (player.dead || run.mode === 'lab') return null;
  const o = nextOptions(player.cls, player.level); if (!o) return null;
  const f = o.filter(shipOpen); return f.length ? f : null;
}
let _prevLk = false;
function pickClass(i){
  if (NET.mode === 'client'){ if (pendingClasses()) NET.csend({k: 'cls', i}); return; }
  const opts = pendingClasses();
  if (!opts || !opts[i]) return;
  const depth = DEPTH[player.cls], before = derived(player).maxHp;
  player.cls = opts[i];
  player.hp += Math.max(0, derived(player).maxHp - before);
  sfx('evolve'); ring(player.x, player.y, ['#19c6ff', '#b58bff', '#ffd84a'][depth] || '#fff', 140 + depth*40, 6 + depth*2);
  if (depth === 1){ addShake(10); ring(player.x, player.y, '#ff8fe0', 260, 10); }
  unlock('evo'); if (depth >= 1) unlock('tier3'); dstat('evos'); saveJ('ns_stats', lstats);
}
addEventListener('keydown', e => {
  if (rebinding){ e.preventDefault(); const k = e.key.toLowerCase(); if (k === 'escape'){ rebinding = null; rebindMsg = ''; } else if (setBind(rebinding, k)) rebinding = null; return; }
  if (state === 'menu' && menuPage === 'online' && NET.key(e)){ e.preventDefault(); return; }
  if (state === 'menu'){
    const cyc = (ids, cur, d) => ids[(ids.indexOf(cur) + d + ids.length) % ids.length];
    if (e.key === 'Enter'){ startGame(); }
    else if (menuPage === 'main'){
      if (e.key === 'Tab' || e.key === 'ArrowDown'){ e.preventDefault(); menuPage = 'setup'; }
      else if (e.key === 'ArrowLeft') setMode(cyc(MODE_IDS, modeId, -1));
      else if (e.key === 'ArrowRight') setMode(cyc(MODE_IDS, modeId, 1));
      else if (e.key === 'Backspace'){ playerName = playerName.slice(0, -1); }
      else if (e.key.length === 1 && /[\p{L}\p{N} _-]/u.test(e.key) && playerName.length < 12){ playerName += e.key; }
    } else if (menuPage === 'ajustes' || menuPage === 'logros' || menuPage === 'hangar' || menuPage === 'naves' || menuPage === 'desafios' || menuPage === 'modos' || menuPage === 'controles' || menuPage === 'acces' || menuPage === 'records' || menuPage === 'datos' || menuPage === 'online'){
      if (e.key === 'Escape' || e.key === 'Backspace') menuPage = 'main';
    } else {
      if (e.key === 'Escape' || e.key === 'Backspace') menuPage = 'main';
      else if (e.key === 'Tab'){ e.preventDefault(); setAi(cyc(AI_IDS, aiId, e.shiftKey ? -1 : 1)); }
      else if (e.key === 'ArrowUp') setDiff(cyc(DIFF_IDS, diffId, -1));
      else if (e.key === 'ArrowDown') setDiff(cyc(DIFF_IDS, diffId, 1));
      else if (e.key === 'ArrowLeft') buildMap(cyc(MAP_IDS, mapId, -1));
      else if (e.key === 'ArrowRight') buildMap(cyc(MAP_IDS, mapId, 1));
      else if (e.key === '+' || e.key === '=') setSize(cyc(SIZE_IDS, sizeId, 1));
      else if (e.key === '-') setSize(cyc(SIZE_IDS, sizeId, -1));
    }
    return;
  }
  if (state === 'end'){ const k = e.key.toLowerCase(); if (e.key === 'Enter') startGame(run.mode === 'tutorial' ? modeId : run.mode); else if (e.key === 'Escape' || k === 'q') goMenu(); return; }
  if (state === 'labpick'){ if (e.key === 'Escape' || e.key === 'Enter' || e.key.toLowerCase() === 'l') state = 'play'; return; }
  if (e.key.toLowerCase() === 'l' && run.mode === 'lab' && state === 'play'){ state = 'labpick'; return; }
  if (e.key.toLowerCase() === BIND.tree){ toggleTree(); return; }
  if (state === 'tree'){ if (e.key === 'Escape' || e.key === 'Enter') toggleTree(); return; }
  if (player.dead && run.mode === 'infinito' && e.key === 'Escape'){ goMenu(); return; }
  if (e.key === 'Escape' || e.key.toLowerCase() === BIND.pause){ togglePause(); return; }
  if (state !== 'play'){ const k = e.key.toLowerCase(); if (e.key === 'Enter') togglePause(); else if (state === 'paused' && k === 'q') goMenu(); else if (k === 'm'){ muted = !muted; saveAudioPrefs(); } else if (k === 'n'){ musicOn = !musicOn; saveAudioPrefs(); } return; }
  if (run.td && tdKey(e)) return;
  keys[e.key.toLowerCase()] = true;
  const n = parseInt(e.key);
  if (n >= 1 && n <= STATS.length) doUpgrade(n-1);
  const ci = {z:0, x:1, c:2, v:3, b:4, g:5}[e.key.toLowerCase()];
  if (e.key.toLowerCase() === BIND.abil) useAbility();
  if (ci !== undefined) pickClass(ci);
  if (e.key.toLowerCase() === 'm'){ muted = !muted; saveAudioPrefs(); }
  if (e.key.toLowerCase() === 'n'){ musicOn = !musicOn; saveAudioPrefs(); }
  if (e.key.toLowerCase() === 'f' || e.key === 'F3'){ showStats = !showStats; }
  if (e.key === 'Enter' && player.dead && run.mode === 'infinito') respawn();
});
addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);
const mouse = {x: 0, y: 0, down: false, t: 0};
// ---------- Teclas configurables + mando ----------
const BIND_DEF = {up: ['w', 'Mover arriba'], down: ['s', 'Mover abajo'], left: ['a', 'Mover izquierda'], right: ['d', 'Mover derecha'], fire: [' ', 'Disparar'], abil: ['e', 'Habilidad'], tree: ['t', 'Árbol de evolución'], pause: ['p', 'Pausa']};
const BIND_IDS = Object.keys(BIND_DEF);
const BIND_RESERVED = new Set(['1', '2', '3', '4', '5', '6', '7', 'z', 'x', 'c', 'v', 'b', 'g', 'm', 'n', 'f', 'l', 'q', 'escape', 'enter', 'tab', 'f3', 'backspace', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright']);
let BIND = (() => { const d = {}; for (const k of BIND_IDS) d[k] = BIND_DEF[k][0]; try { Object.assign(d, JSON.parse(localStorage.getItem('ns_keys') || '{}')); } catch(e){} return d; })();
function saveBind(){ try { localStorage.setItem('ns_keys', JSON.stringify(BIND)); } catch(e){} }
function keyName(k){ return k === ' ' ? 'Espacio' : k.length === 1 ? k.toUpperCase() : k[0].toUpperCase() + k.slice(1); }
let rebinding = null, rebindMsg = '';
function setBind(act, k){
  if (BIND_RESERVED.has(k)){ rebindMsg = '«' + keyName(k) + '» está reservada. Elige otra.'; return false; }
  const other = BIND_IDS.find(a => a !== act && BIND[a] === k); if (other) BIND[other] = BIND[act];
  BIND[act] = k; saveBind(); rebindMsg = other ? 'Intercambiada con «' + BIND_DEF[other][1] + '».' : ''; return true;
}
const kd = a => !!keys[BIND[a]];
const pad = {on: false, lx: 0, ly: 0, rx: 0, ry: 0, fire: false, prev: [], sel: 0, last: 0, name: ''};
function padPoll(){
  let gp = null; try { gp = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(g => g && g.connected); } catch(e){}
  if (!gp){ pad.on = false; pad.prev = []; return; }
  if (!pad.on){ pad.on = true; pad.name = gp.id.slice(0, 30); pad.last = performance.now(); }
  const dz = v => Math.abs(v) < .2 ? 0 : v, ax = i => dz(gp.axes[i] || 0), B = i => !!(gp.buttons[i] && gp.buttons[i].pressed), E = i => B(i) && !pad.prev[i];
  pad.lx = ax(0); pad.ly = ax(1); pad.rx = ax(2); pad.ry = ax(3); pad.fire = B(7) || B(5);
  const any = pad.lx || pad.ly || pad.rx || pad.ry || gp.buttons.some(b => b.pressed); if (any) pad.last = performance.now();
  const hor = (E(15) ? 1 : 0) - (E(14) ? 1 : 0), ver = (E(13) ? 1 : 0) - (E(12) ? 1 : 0);
  if (state === 'menu'){
    const cyc = (ids, cur, d) => ids[(ids.indexOf(cur) + d + ids.length) % ids.length];
    if (menuPage === 'main'){ if (hor) setMode(cyc(MODE_IDS, modeId, hor)); if (E(0) || E(9)) startGame(); if (E(2)) menuPage = 'setup'; if (E(3)) menuPage = 'hangar'; if (E(1)) menuPage = 'ajustes'; }
    else if (E(1) || E(9)) menuPage = 'main';
    else if (menuPage === 'setup'){ if (ver) setDiff(cyc(DIFF_IDS, diffId, ver)); if (hor) buildMap(cyc(MAP_IDS, mapId, hor)); if (E(4)) setSize(cyc(SIZE_IDS, sizeId, -1)); if (E(5)) setSize(cyc(SIZE_IDS, sizeId, 1)); if (E(2)) setAi(cyc(AI_IDS, aiId, 1)); if (E(0)) startGame(); }
  } else if (state === 'play'){
    if (player.dead){ if (E(0) && run.mode === 'infinito') respawn(); }
    else {
      const opts = pendingClasses();
      if (opts){ [0, 1, 2, 3, 4, 6].forEach((b, i) => { if (E(b)) pickClass(i); }); }
      else { if (E(0)) useAbility(); }
      if (!opts){ if (ver){ pad.sel = (pad.sel + ver + STATS.length) % STATS.length; } if (E(2)) doUpgrade(pad.sel); }
      if (E(3)) toggleTree();
    }
    if (E(9)) togglePause();
  } else if (state === 'paused'){ if (E(9) || E(0)) togglePause(); else if (E(1)) goMenu(); }
  else if (state === 'tree'){ if (E(1) || E(3) || E(9)) toggleTree(); }
  else if (state === 'labpick'){ if (E(1) || E(9)) state = 'play'; }
  else if (state === 'end'){ if (E(0)) startGame(run.mode === 'tutorial' ? modeId : run.mode); else if (E(1)) goMenu(); }
  pad.prev = gp.buttons.map(b => b.pressed);
}
const usePad = () => pad.on && pad.last > mouse.t;
addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.t = performance.now(); if (run.td && state === 'play') tdPtrMove(e.clientX, e.clientY); });
addEventListener('mousedown', e => {
  const b = hitButton(e.clientX, e.clientY);
  if (b){ try { sfx('uiclick', .8); } catch(e){} b.fn(); mouse.down = false; return; }
  if (state === 'play' && run.td && e.button === 0 && tdPtrDown(e.clientX, e.clientY)) return;
  if (state === 'play') mouse.down = true;
});
addEventListener('mouseup', e => { mouse.down = false; if (run.td) tdPtrUp(e.clientX, e.clientY); });

// ---------- Controles táctiles ----------

const moveStick = {id: null, ox: 0, oy: 0, x: 0, y: 0};
const aimStick  = {id: null, ox: 0, oy: 0, x: 0, y: 0};
let uiButtons = [];

function hitButton(x, y){ for (let i = uiButtons.length-1; i >= 0; i--){ const b = uiButtons[i]; if (x >= b.x && x <= b.x+b.w && y >= b.y && y <= b.y+b.h) return b; } return null; }
function stickVec(st){ const dx = st.x - st.ox, dy = st.y - st.oy, d = Math.hypot(dx, dy); const m = Math.min(1, d / STICK_R); return {x: d ? dx/d*m : 0, y: d ? dy/d*m : 0, m}; }
cv.addEventListener('touchstart', e => {
  e.preventDefault(); if (!touchMode){ touchMode = true; resize(); } initAudio();
  if (state === 'tree'){ const t0 = e.changedTouches[0]; const b0 = hitButton(t0.clientX, t0.clientY); if (b0) b0.fn(); else treeTouchY = t0.clientY; return; }
  for (const t of e.changedTouches){
    const b = hitButton(t.clientX, t.clientY);
    if (b){ if (b.lab) continue; try { sfx('uiclick', .8); } catch(e){} b.fn(); continue; }
    if (state === 'play' && run.td && tdPtrDown(t.clientX, t.clientY, t.identifier)) continue;
    if (player.dead || state !== 'play') continue;
    const st = t.clientX < W/2 ? moveStick : aimStick;
    if (st.id === null){ st.id = t.identifier; st.ox = st.x = t.clientX; st.oy = st.y = t.clientY; }
  }
}, {passive: false});
cv.addEventListener('touchmove', e => {
  e.preventDefault();
  if (state === 'tree' && treeTouchY !== null){ const y = e.changedTouches[0].clientY; treeScroll += y - treeTouchY; treeTouchY = y; return; }
  if (run.td) for (const t of e.changedTouches) tdPtrMove(t.clientX, t.clientY, t.identifier);
  for (const t of e.changedTouches) for (const st of [moveStick, aimStick]) if (st.id === t.identifier){
    st.x = t.clientX; st.y = t.clientY;
    const dx = st.x - st.ox, dy = st.y - st.oy, d = Math.hypot(dx, dy);
    if (d > STICK_R * 1.8){ st.ox = st.x - dx/d*STICK_R*1.8; st.oy = st.y - dy/d*STICK_R*1.8; } // el joystick sigue al dedo
  }
}, {passive: false});
function endTouch(e){ e.preventDefault(); if (run.td) for (const t of e.changedTouches) tdPtrUp(t.clientX, t.clientY, t.identifier); for (const t of e.changedTouches) for (const st of [moveStick, aimStick]) if (st.id === t.identifier) st.id = null; }
cv.addEventListener('touchend', endTouch, {passive: false});
cv.addEventListener('touchcancel', endTouch, {passive: false});
addEventListener('contextmenu', e => e.preventDefault());
['gesturestart', 'gesturechange', 'gestureend'].forEach(ev => addEventListener(ev, e => e.preventDefault()));
let lastTapT = 0; addEventListener('touchend', e => { const n = Date.now(); if (n - lastTapT < 320) e.preventDefault(); lastTapT = n; }, {passive: false});
// ---- instalar como app (iPhone/iPad: Compartir > Añadir a pantalla de inicio) ----
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = (() => { try { return navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches; } catch(e){ return false; } })();
let installHide = (() => { try { return localStorage.getItem('ns_inst') === '1'; } catch(e){ return false; } })();
function installHint(){
  if (standalone || installHide || !isIOS || state !== 'menu' || menuPage !== 'main') return;
  const wide = W >= 880 && H >= 640, w = Math.min(W - 24, wide ? 470 : 560), h = 46, x = wide ? Math.round(W*.5 - w/2 + 60) : W/2 - w/2, y = wide ? 76 : H - h - 10;
  panel(x, y, w, h, 14, 'rgba(79,216,255,.5)');
  label('Instala el juego: pulsa  ⎙ Compartir  y  “Añadir a pantalla de inicio”', x + 16, y + h/2 + 5, (w < 420 ? 11 : 13) + 'px system-ui', '#e6ebff', 'left', 0);
  btn(x + w - 40, y + 9, 32, 32, '✕', () => { installHide = true; try { localStorage.setItem('ns_inst', '1'); } catch(e){} }, {primary: false, font: 14, r: 10});
}

function respawn(){ if (NET.mode === 'client'){ NET.csend({k: 'resp'}); return; } if (activeEvent && activeEvent.kind === 'colapso') activeEvent = null; run.paid = false; shapes.forEach(s => { if (s.crasher) s.hp = 0; }); drones.length = 0; arcs.length = 0; player.abilCd = 0; player.frenzy = 0; player.slow = 0; Object.assign(player, {es:undefined,esT:0,kills:0,time:0,shield:120,rapid:0,xpBoost:0,cls:startShip(),x:WORLD/2,y:WORLD/2,vx:0,vy:0,r:26,hp:100,maxHp:100,score:0,xp:0,level:1,points:0,dead:false,up:{regen:0,maxHp:0,bdmg:0,bspd:0,reload:0,move:0,mast:0}}); }
// ---------- Audio (WebAudio sintetizado) ----------
let AC = null, master = null;
let volume = (() => { try { const v = parseFloat(localStorage.getItem('ns_vol')); return isFinite(v) ? Math.max(0, Math.min(1, v)) : 1; } catch(e){ return 1; } })();
function setVolume(v){ volume = v; if (master) master.gain.value = .5*v; try { localStorage.setItem('ns_vol', v); } catch(e){} try { sfx('upgrade', .8); } catch(e){} }
let muted = (() => { try { return localStorage.getItem('ns_muted') === '1'; } catch(e){ return false; } })();
let musicOn = (() => { try { return localStorage.getItem('ns_music') !== '0'; } catch(e){ return true; } })();
function saveAudioPrefs(){ try { localStorage.setItem('ns_muted', muted ? '1' : '0'); localStorage.setItem('ns_music', musicOn ? '1' : '0'); } catch(e){} }
function initAudio(){
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ return; }
  master = AC.createGain(); master.gain.value = 0.5 * volume; master.connect(AC.destination);
  startMusic();
}
['keydown','mousedown','touchstart'].forEach(ev => addEventListener(ev, initAudio));
function tone(f0, f1, dur, type='square', vol=.2, delay=0){
  if (!AC || muted) return;
  const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20,f1), t+dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t+dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t+dur+.02);
}
let noiseBuf = null;
function noise(dur, vol=.3, lp=2000, delay=0){
  if (!AC || muted) return;
  if (!noiseBuf){ noiseBuf = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = noiseBuf.getChannelData(0); for (let i=0;i<d.length;i++) d[i] = Math.random()*2-1; }
  const t = AC.currentTime + delay, src = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  src.buffer = noiseBuf; f.type = 'lowpass'; f.frequency.setValueAtTime(lp, t); f.frequency.exponentialRampToValueAtTime(100, t+dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t+dur);
  src.connect(f); f.connect(g); g.connect(master); src.start(t); src.stop(t+dur+.02);
}
const lastSfx = {}, sfxRecent = [];
const SFX_GAP = {hit: 70, shoot: 80, heavy: 80, scatter: 85, snipe: 110, rail: 130, cannon: 130, missile: 90, drone: 110, zap: 85, bolt: 95, tick: 70, bounce: 90, well: 120, pop: 40};
const SFX_KEEP = new Set(['boom', 'level', 'evolve', 'boss', 'hurt', 'ready', 'alert', 'lowhp', 'upgrade', 'uiclick', 'uihover', 'implode', 'abil']);
function weaponSfx(c){
  if (c._sfx) return c._sfx;
  return c._sfx = (c.chain || c.bolt) ? 'zap' : (c.pierce || 0) >= 3 ? 'rail' : c.big ? 'cannon' : c.dm > 2 ? 'snipe' : c.barrels.length >= 3 ? 'scatter' : c.dm > 1.6 ? 'heavy' : 'shoot';
}
function sfx(name, vol = 1){
  if (!AC || muted) return;
  const now = performance.now(), gap0 = SFX_GAP[name] || 0, since = now - (lastSfx[name] || -1e9);
  if (since < gap0) return;
  if (!SFX_KEEP.has(name)){ while (sfxRecent.length && now - sfxRecent[0] > 120) sfxRecent.shift(); if (sfxRecent.length >= 6) return; sfxRecent.push(now); }
  if (gap0 && since < gap0*2.6) vol *= .6;   // fuego sostenido: más suave y constante, sin apilar sonidos
  lastSfx[name] = now;
  switch(name){
    case 'uihover': tone(1500, 1900, .035, 'sine', .035*vol); break;
    case 'uiclick': tone(900, 500, .06, 'square', .07*vol); tone(1800, 1200, .05, 'sine', .05*vol); break;
    case 'shoot': tone(520, 160, .09, 'square', .09*vol); noise(.05, .06*vol, 5000); break;
    case 'heavy': tone(220, 50, .22, 'sawtooth', .16*vol); noise(.14, .12*vol, 1800); break;
    case 'hit':   tone(240, 120, .05, 'triangle', .12*vol); break;
    case 'pop':   tone(700, 1400, .08, 'sine', .14*vol); noise(.1, .08*vol, 4000); break;
    case 'boom':  noise(.5, .45*vol, 1200); tone(140, 30, .45, 'sawtooth', .22*vol); break;
    case 'level': [523,659,784,1047].forEach((f,i)=>tone(f, f, .16, 'square', .1, i*.08)); break;
    case 'evolve':[392,523,659,784,1047].forEach((f,i)=>tone(f, f*1.01, .2, 'sawtooth', .09, i*.07)); break;
    case 'boss':  tone(90, 60, 1.1, 'sawtooth', .28); tone(95, 62, 1.1, 'square', .15); noise(.9, .2, 600); break;
    case 'hurt':  tone(180, 70, .18, 'sawtooth', .2); break;
    case 'upgrade': tone(660, 990, .09, 'triangle', .12); break;
    case 'missile': noise(.22, .1*vol, 3000); tone(300, 700, .18, 'sawtooth', .05*vol); break;
    case 'zap':     tone(1400, 180, .12, 'sawtooth', .1*vol); noise(.08, .08*vol, 6000); break;
    case 'bolt':    tone(1500, 180, .16, 'sawtooth', .13*vol); tone(900, 120, .24, 'square', .06*vol); noise(.1, .1*vol, 7000); break;
    case 'snipe':   tone(1500, 260, .14, 'sawtooth', .11*vol); noise(.07, .12*vol, 9000); tone(300, 90, .2, 'sine', .08*vol); break;
    case 'rail':    tone(2200, 160, .3, 'sawtooth', .09*vol); tone(420, 80, .34, 'sine', .14*vol); noise(.18, .08*vol, 7000); break;
    case 'cannon':  tone(110, 30, .34, 'sawtooth', .22*vol); noise(.22, .18*vol, 900); tone(60, 30, .4, 'sine', .2*vol); break;
    case 'scatter': for (let i = 0; i < 3; i++) noise(.04, .08*vol, 6000 - i*900, i*.025); tone(600, 220, .08, 'square', .06*vol); break;
    case 'tick':    tone(900, 480, .04, 'square', .05*vol); break;
    case 'alert':   tone(880, 880, .1, 'square', .1); tone(660, 660, .14, 'square', .1, .13); break;
    case 'ready':   tone(1100, 1500, .1, 'sine', .12); tone(1500, 1500, .14, 'sine', .1, .1); break;
    case 'lowhp':   tone(300, 200, .15, 'square', .12); tone(300, 200, .15, 'square', .12, .2); break;
    case 'well':    tone(70, 40, .5, 'sine', .22*vol); tone(140, 60, .4, 'triangle', .08*vol); break;
    case 'drone':   tone(900, 1200, .05, 'triangle', .06*vol); break;
    case 'abil':    tone(200, 900, .25, 'sawtooth', .13*vol); noise(.2, .12*vol, 4000); break;
    case 'bounce':  tone(1000, 1500, .05, 'sine', .08*vol); break;
    case 'implode': noise(.6, .5*vol, 800); tone(120, 25, .6, 'sawtooth', .3*vol); break;
  }
}
// ---------- Música por modo y por jefe (secuenciador procedural) ----------
const MUS = {
  menu:     {ms: 430, wave: 'sine',     vol: .05,  notes: [196, 247, 294, 392, 294, 247, 220, 262], bass: [98, 0, 0, 0, 110, 0, 0, 0]},
  infinito: {ms: 260, wave: 'triangle', vol: .05,  notes: [220, 262, 330, 392, 330, 262, 196, 247, 294, 370, 294, 247], bass: [110, 0, 0, 0]},
  reloj:    {ms: 165, wave: 'square',   vol: .03,  notes: [330, 392, 494, 392, 330, 392, 523, 494, 440, 523, 659, 523], bass: [110, 0, 165, 0], hat: 1},
  jefes:    {ms: 235, wave: 'sawtooth', vol: .04,  notes: [220, 262, 311, 262, 220, 196, 233, 196], bass: [110, 0, 110, 0, 98, 0, 98, 0], kick: [0, 4]},
  ultimo:   {ms: 230, wave: 'sawtooth', vol: .035, notes: [233, 233, 277, 233, 311, 233, 277, 262], bass: [117, 117, 0, 117, 117, 0, 139, 0], hat: 1},
  oleadas:  {ms: 205, wave: 'triangle', vol: .05,  notes: [262, 330, 392, 330, 294, 370, 440, 370], bass: [131, 0, 0, 131, 147, 0, 0, 147], kick: [0, 3, 4, 7], snare: [2, 6]},
  equipos:  {ms: 195, wave: 'triangle', vol: .05,  notes: [392, 494, 587, 494, 440, 523, 659, 523], bass: [196, 0, 196, 0, 220, 0, 220, 0], hat: 1, kick: [0, 4]},
  lab:      {ms: 520, wave: 'sine',     vol: .04,  notes: [220, 330, 277, 415, 247, 370], bass: [110, 0, 0, 0, 0, 0]},
  boss:     {ms: 185, wave: 'sawtooth', vol: .06,  notes: [110, 110, 131, 110, 98, 98, 117, 98], bass: [55, 0, 55, 55, 49, 0, 49, 0], kick: [0, 2, 4, 6], snare: [4]},
};
function musicTheme(){
  if (state === 'paused') return null;
  if (state !== 'play' && state !== 'tree' && state !== 'labpick') return 'menu';
  if (run.mode === 'tutorial') return 'lab';
  if (run.mode !== 'lab' && bosses.length > 0) return 'boss';
  return MUS[run.mode] ? run.mode : 'infinito';
}
function startMusic(){
  let step = 0, cur = null;
  const tick = () => {
    const name = AC && !muted && musicOn ? musicTheme() : null;
    if (!name){ cur = null; return setTimeout(tick, 300); }
    if (name !== cur){ cur = name; step = 0; }
    const th = MUS[name], n = th.notes.length, i = step % n, v = (name === 'menu' || state !== 'play') ? .7 : 1;
    let ms = th.ms; if (name === 'ultimo' && run.zone) ms = th.ms*(.6 + .4*Math.max(0, run.zone.R - run.zone.Rend)/(run.zone.R0 - run.zone.Rend)); if (name === 'oleadas' && run.wstate === 'fight') ms *= .9;
    const f = th.notes[i]; tone(f, f, ms/1000*1.3, th.wave, th.vol*v);
    const b = th.bass[i % th.bass.length]; if (b) tone(b, b, ms/1000*1.8, 'sine', th.vol*1.5*v);
    if (th.kick && th.kick.includes(i % 8)) tone(130, 38, .13, 'sine', .13*v);
    if (th.snare && th.snare.includes(i % 8)) noise(.09, .08*v, 3500);
    if (th.hat) noise(.025, .03*v, 9000);
    if (state === 'play' && !player.dead && player.hp/player.maxHp < .28 && step % 4 === 0){ tone(62, 40, .12, 'sine', .16); tone(62, 40, .12, 'sine', .12, .16); }
    step++; setTimeout(tick, ms);
  };
  tick();
}
// ---------- Avisos con sonido ----------
const callouts = [], calCd = {};
function callout(key, text, col, snd, cd = 6000){
  const n = performance.now(); if (calCd[key] && n - calCd[key] < cd) return; calCd[key] = n;
  callouts.push({txt: text, col, t: n}); if (callouts.length > 3) callouts.shift(); if (snd) sfx(snd);
}
let _prevAbil = 0, _prevEvo = false;
function callStep(){
  if (player.dead || run.mode === 'lab') { _prevAbil = player.abilCd; return; }
  for (const B of bosses) if (!B.dead && !B.called && Math.hypot(B.x - player.x, B.y - player.y) < 1100){ B.called = true; callout('boss', '¡JEFE CERCA! ' + (B.name || ''), '#ff5f6d', 'alert', 4000); }
  if (_prevAbil > 0 && player.abilCd <= 0 && abilityOf(player.cls)) callout('abil', '¡Habilidad lista!', abilityOf(player.cls).col, 'ready', 1500);
  _prevAbil = player.abilCd;
  if (player.hp/player.maxHp < .25 && player.hp > 0) callout('lowhp', '¡VIDA BAJA!', '#ff3b5c', 'lowhp', 9000);
  const evo = !!pendingClasses(); if (evo && !_prevEvo) callout('evo', '¡Evoluciona! Elige tu clase', '#ffd84a', 'ready', 500); _prevEvo = evo;
  { const lk = !evo && run.mode !== 'lab' && !player.dead && !!nextOptions(player.cls, player.level); if (lk && !_prevLk) callout('evo', 'Sin naves desbloqueadas aquí: derrota rivales con otras naves', '#9fb0d0', 'ready', 500); _prevLk = lk; }
  if (run.mode === 'ultimo' && run.zone){ const f = (run.zone.R - run.zone.Rend)/(run.zone.R0 - run.zone.Rend); run.zoneCall = run.zoneCall || 0; const lv = f < .25 ? 3 : f < .5 ? 2 : f < .8 ? 1 : 0; if (lv > run.zoneCall){ run.zoneCall = lv; callout('zone', '¡La zona se cierra!', '#b58bff', 'alert', 500); } }
}

// ---------- Efectos visuales ----------
let shake = 0, hurtFlash = 0;
const rings = [], texts = [], flashes = [];
function ring(x, y, color, r = 60, w = 4){ if (rings.length > 60) rings.splice(0, rings.length - 50); rings.push({x, y, color, r: 4, max: r, w}); }
function floatText(x, y, str, color = '#fff', size = 14){ if (texts.length > 70) texts.splice(0, texts.length - 55); texts.push({x: x + rand(-8,8), y, str, color, size, life: 1}); }
function addShake(n){ if (ACC.shake) shake = Math.min(25, shake + n); }

const rand = (a, b) => a + Math.random() * (b - a);

const STATS = [
  {k:'regen', name:'Regeneración', color:'#ff8fa3'},
  {k:'maxHp', name:'Vida máx.', color:'#ff5f6d'},
  {k:'bdmg', name:'Daño de bala', color:'#ffd84a'},
  {k:'bspd', name:'Vel. de bala', color:'#4fd8ff'},
  {k:'reload', name:'Recarga', color:'#7dff9a'},
  {k:'move', name:'Velocidad', color:'#b58bff'},
  {k:'mast', name:'MAESTRÍA', color:'#ffc83d', gold:true, max:10},
];
const UP_TOTAL = 6*7 + 10, upSpent = t => { let n = 0; for (const k in t.up) n += t.up[k]; return n; };
const goldReady = t => ['regen','maxHp','bdmg','bspd','reload','move'].every(k => t.up[k] >= 7);
const player = {x: WORLD/2, y: WORLD/2, vx: 0, vy: 0, r: 26, angle: 0, hp: 100, maxHp: 100, cd: 0, score: 0, recoil: 0,
  level: 1, xp: 0, points: 0, dead: false, cls: 'base', abilCd: 0, frenzy: 0, slow: 0, aim: {x:0, y:0, active:false}, name: 'Piloto', kills: 0, time: 0, shield: 0, rapid: 0, xpBoost: 0, up: {regen:0,maxHp:0,bdmg:0,bspd:0,reload:0,move:0,mast:0}, color:'#19c6ff', team:'p'};
const enemies = [];
const CLASSES = {
  base:   {name:'Básico', key:null, rl:1,  dm:1,   sp:1,   barrels:[{o:0,len:34,w:22,a:0,d:0}]},
  duo:    {name:'Dúo', key:'Q', rl:.8, dm:.75, sp:1,   barrels:[{o:-11,len:34,w:16,a:0,d:0},{o:11,len:34,w:16,a:0,d:7}]},
  sniper: {name:'Francotirador', key:'W', rl:2.1, dm:2.4, sp:1.7, barrels:[{o:0,len:52,w:18,a:0,d:0}]},
  burst:  {name:'Ráfaga', key:'E', rl:1.9, dm:.55, sp:.9, barrels:[{o:0,len:30,w:26,a:-.3,d:0,sp:1},{o:0,len:34,w:26,a:0,d:0},{o:0,len:30,w:26,a:.3,d:0,sp:1}]},
};
// v35: pasada de equilibrio (multiplicador por clase final, medido en duelos 1v1 entre las 30 clases finales)
const PI2 = Math.PI*2;
const B = (o,len,w,a=0,d=0,sp=0) => ({o,len,w,a,d,sp});
Object.assign(CLASSES, {
  rail:    {name:'Railgun', rl:3.2, dm:4.2, sp:2.1, pierce:3, barrels:[B(0,64,16)]},
});
const ring8 = (n, len, w) => Array.from({length: n}, (_, i) => B(0, len, w, i * Math.PI * 2 / n));
const fan = (n, spread, len, w) => Array.from({length: n}, (_, i) => B(0, len, w, (i - (n-1)/2) * spread, 0, 1));
Object.assign(CLASSES, {
  // --- rama Bastión (nueva): tanques pesados ---
  bastion:  {name:'Bastión', rl:1.5, dm:1.6, sp:.8, rad:13, hp:1.5, mv:.85, barrels:[B(0,34,34)]},
  artillera:{name:'Artillera', rl:2.1, dm:2.0, sp:1.0, rad:12, hp:1.7, mv:.8, barrels:[B(0,42,26)], turrets:[{x:.25,y:.82,rg:620,rl:4.2,dm:1.9,sp:1.6,w:13,big:1},{x:.25,y:-.82,rg:620,rl:4.2,dm:1.9,sp:1.6,w:13,big:1}]},
  // --- nivel 3 ---
  octo:     {name:'Octeto', rl:1.1, dm:3.06, sp:1, barrels: ring8(8, 32, 15)},
  tempest:  {name:'Tempestad', rl:2, dm:1.58, sp:.95, barrels: fan(9, .17, 30, 20)},
  titan:    {name:'Titán', rl:4, dm:17.28, sp:.8, big:1, rad:28, barrels:[B(0,30,54)]},
});
// --- v9: mecánicas nuevas (drones, misiles, rebotes, singularidades, rayos) ---
const MS = (o) => Object.assign({turn:.07, spd:7, life:150, aoe:50}, o);
Object.assign(CLASSES, {
  // Enjambre (drones)
  colmena:  {name:'Colmena', rl:1.0, dm:1, sp:1, barrels:[B(0,30,30)], drone:{kind:'swarm', max:8, hp:18, dmg:7, spd:5.2, r:9}},
  rapaces:  {name:'Rapaces', rl:1.3, dm:0.31, sp:1, barrels:[B(-12,34,22), B(12,34,22,0,6)], drone:{kind:'dive', max:4, hp:9.33, dmg:8.72, spd:8.4, r:11}},
  halo:     {name:'Halo', rl:.9, dm:2.92, sp:1, hp:1.4, barrels: ring8(2, 26, 24), drone:{kind:'guard', max:12, hp:60, dmg:9, spd:6.5, r:10, orbit:96, rings:2}},
  // Arsenal (misiles teledirigidos)
  arsenal:  {name:'Arsenal', rl:2.0, dm:1.3, sp:.9, rad:8, barrels:[B(0,32,28)], missile: MS({})},
  cascada:  {name:'Cascada', rl:3, dm:1.01, sp:.9, rad:8, barrels: fan(2, .3, 30, 24), missile: MS({split:3, splitAt:42, aoe:40})},
  // Prisma (rebotes que ganan daño)
  espejo:   {name:'Espejo', rl:2.2, dm:2.05, sp:1.9, rad:11, bounce:5, growth:1.6, pierce:1, barrels:[B(0,60,18)]},
  // Gravitón (singularidades)
  horizonte:{name:'Horizonte', rl:5.5, dm:2.51, sp:.3, rad:18, well:{R:210, life:170, pull:.65, implode:1}, barrels:[B(0,34,42)]},
  // Arco (rayos encadenados)
  fulgor:   {name:'Fulgor', rl:2.4, dm:3.16, sp:1.5, rad:9, chain:{n:7, range:260}, bolt:{range:400, cd:55, n:4, dm:2.0}, barrels:[B(0,50,20)]},
});
// --- v52: poderes nuevos (mecánicas que no existían) ---
Object.assign(CLASSES, {
  vampiro:  {name:'Vampiro', rl:.85, dm:.8, sp:1.1, rad:8, steal:.45, barrels:[B(-10,34,16), B(10,34,16,0,6)]},
  bumeran:  {name:'Búmeran', rl:1.7, dm:1.5, sp:1.25, rad:12, boom:36, pierce:999, barrels:[B(0,34,22)]},
  sombra:   {name:'Sombra', rl:2, dm:2.1, sp:1.9, rad:9, cloak:1, hp:.9, barrels:[B(0,62,13)]},
  inferno:  {name:'Inferno', pref:280, rl:.2, dm:.34, sp:1.3, rad:13, flame:1, hp:2.1, mv:1.1, pierce:999, barrels:[B(0,30,30)]},
  minador:  {name:'Minador', pref:260, rl:2.1, dm:1.5, sp:.5, rad:12, mine:1, hp:1.3, mv:.9, barrels:[B(0,26,34)]},
  glacial:  {name:'Glacial', rl:1.0, dm:.85, sp:1.2, rad:10, frost:1, barrels:[B(-9,34,14,.07), B(9,34,14,-.07)]},
  espinas:  {name:'Espinas', rl:.9, dm:.65, sp:.9, rad:8, thorns:.5, hp:1.8, mv:.9, barrels:[B(0,28,14,-.5), B(0,30,14,0), B(0,28,14,.5)]},
  marcador: {name:'Marcador', pref:320, rl:1.15, dm:1.15, sp:1.7, rad:9, mark:1, barrels:[B(0,56,12)]},
  impacto:  {name:'Impacto', rl:1.0, dm:3, sp:1.2, rad:17, hp:1.5, push:1, barrels:[B(0,30,28)]},
  laser:    {name:'Láser', pref:460, rl:.38, dm:.42, sp:1, beam:{len:700}, barrels:[B(0,40,16)]},
});
// v52: equilibrio (multiplicador de daño por clase final, medido en duelos 1v1). Se aplica DESPUÉS de definir todas las clases.
const BAL = {"rail":0.784,"artillera":0.35,"octo":1.005,"tempest":1.008,"titan":0.565,"rapaces":0.917,"halo":1.389,"cascada":0.887,"espejo":1.038,"horizonte":1.812,"fulgor":0.896,"vampiro":1.3,"bumeran":2.099,"sombra":1.183,"inferno":1.166,"minador":2.121,"laser":0.374,"glacial":0.924,"marcador":1.196};
for (const k in BAL){ const c = CLASSES[k], f = BAL[k]; if (!c) continue; c.dm *= f; if (c.drone && c.drone.kind !== 'guard'){ c.drone.dmg *= f; c.drone.hp *= f; c.drone.max = Math.max(2, c.drone.max*Math.pow(f, .6)); } else if (c.drone) c.drone.dmg *= f; if (c.turrets) c.turrets.forEach(q => q.dm *= f); if (c.bolt) c.bolt.dm *= f; }
// árbol de evolución: cada clase -> opciones siguientes. Niveles requeridos por profundidad.
const NEXT = {
  base:['duo','sniper','burst','bastion','colmena','arsenal'],
  duo:['octo','fulgor','vampiro','bumeran'], sniper:['rail','espejo','sombra','marcador'], burst:['tempest','titan','horizonte','glacial'], bastion:['artillera','inferno','minador','espinas'],
  colmena:['rapaces','halo','impacto'], arsenal:['cascada','laser'],
};
const TIER_LV = [4, 9, 15];
const ABIL = {
  duo:{id:'dash', name:'Embestida', cd:360, col:'#4fd8ff'},      sniper:{id:'focus', name:'Concentración', cd:720, col:'#ffd84a'},
  burst:{id:'pulse', name:'Pulso', cd:600, col:'#ff8fe0'},          bastion:{id:'bulwark', name:'Baluarte', cd:900, col:'#7dff9a'},
  colmena:{id:'frenzy', name:'Frenesí', cd:840, col:'#ffa94d'},     arsenal:{id:'barrage', name:'Descarga', cd:900, col:'#ff5f6d'},
};
const DEPTH = {base:0}, PARENT = {};
(function walk(c, d){ for (const n of (NEXT[c] || [])){ DEPTH[n] = d+1; PARENT[n] = c; walk(n, d+1); } })('base', 0);
function abilityOf(cls){ let c = cls; while (c && DEPTH[c] > 1) c = PARENT[c]; return ABIL[c] || null; }
function nextOptions(cls, level){ const o = NEXT[cls]; return o && level >= TIER_LV[DEPTH[cls]] ? o : null; }
const bosses = [];
let bossTimer = 60*40, bossWarn = 0;
const xpNeed = l => 40 + l * 35;
// ---- v33: escudo de energía y daño por partes ----
const esMaxOf = t => Math.round(24 + (t.level || 1)*3.2);
function partFactors(t){
  if (t.boss || t.dummy || !(t.maxHp > 0) || !(t.hp > 0)) return {e: 1, w: 1};
  const f = t.hp / t.maxHp; return {e: f < .35 ? .72 : f < .6 ? .88 : 1, w: f < .2 ? 1.4 : f < .4 ? 1.2 : 1};
}
function absorb(t, dmg){
  if (t.boss || t.sides || t.dummy) return dmg;
  if (t.es === undefined) t.es = esMaxOf(t);
  t.esT = 0; if (t.es <= 0) return dmg;
  const a = Math.min(t.es, dmg); t.es -= a; t.esHit = 12;
  if (t.es <= 0){ ring(t.x, t.y, '#4fd8ff', 90, 5); floatText(t.x, t.y - t.r - 24, 'ESCUDO ROTO', '#4fd8ff', 12); if (t === player) sfx('hurt', .8); else sfx('hit', .6); }
  return dmg - a;
}
function boltStep(t){
  const c = CLASSES[t.cls || 'base']; if (!c.bolt) return;
  t.boltCd = (t.boltCd === undefined ? 40 : t.boltCd) - (t.rapid > 0 ? 1.6 : 1); if (t.boltCd > 0) return;
  const bc = c.bolt, d = derived(t); let best = null, bd = bc.range;
  for (const o of allTargets(t)){ if (o.hp <= 0 || o.dead) continue; const dd = Math.hypot(o.x - t.x, o.y - t.y) * (o.sides ? 1.3 : 1); if (dd < bd){ bd = dd; best = o; } }
  if (!best){ t.boltCd = 10; return; }
  t.boltCd = bc.cd;
  const vis = new Set([t]); let cur = {x: t.x + Math.cos(t.angle)*t.r*.6, y: t.y + Math.sin(t.angle)*t.r*.6}, tgt = best, dmg = d.dmg*bc.dm;
  for (let i = 0; i <= bc.n && tgt; i++){
    const pts = [{x: cur.x, y: cur.y}], N = 9, dx = tgt.x - cur.x, dy = tgt.y - cur.y, L = Math.hypot(dx, dy) || 1, nx = -dy/L, ny = dx/L;
    for (let k = 1; k < N; k++){ const f = k/N, j = rand(-1, 1)*Math.min(26, L*.12); pts.push({x: cur.x + dx*f + nx*j, y: cur.y + dy*f + ny*j}); }
    pts.push({x: tgt.x, y: tgt.y}); arcs.push({pts, life: 1, dec: .08, bolt: 1, col: i ? '#9fe8ff' : '#e8fbff'});
    if (i === 0 && L > 80){ const m = pts[4], a = Math.atan2(dy, dx) + rand(-.9, .9), bp = [{x: m.x, y: m.y}]; for (let k = 1; k < 4; k++) bp.push({x: m.x + Math.cos(a)*k*20 + rand(-6, 6), y: m.y + Math.sin(a)*k*20 + rand(-6, 6)}); arcs.push({pts: bp, life: .8, dec: .1, bolt: 1, thin: 1, col: '#9fe8ff'}); }
    hurt(tgt, dmg, t); if (bc.slow && !tgt.sides) tgt.slow = 80; ring(tgt.x, tgt.y, '#9fe8ff', 34, 3); vis.add(tgt); dmg *= .78; cur = {x: tgt.x, y: tgt.y};
    let nb = null, nd = 210; for (const o of allTargets(t)){ if (vis.has(o) || o.hp <= 0 || o.dead) continue; const q = Math.hypot(o.x - cur.x, o.y - cur.y); if (q < nd){ nd = q; nb = o; } } tgt = nb;
  }
  if (arcs.length > 60) arcs.splice(0, arcs.length - 60);
  sfx('bolt', t === player ? .5 : Math.max(0, 1 - Math.hypot(t.x - player.x, t.y - player.y)/900)*.25);
  if (t === player) addShake(2);
}
function turretStep(t){
  const c = CLASSES[t.cls || 'base']; if (!c.turrets){ t.tur = null; return; }
  const d = derived(t), r = t.r, ca = Math.cos(t.angle), sa = Math.sin(t.angle);
  if (!t.tur || t.tur.length !== c.turrets.length) t.tur = c.turrets.map(() => ({a: t.angle, cd: rand(0, 20)}));
  c.turrets.forEach((tc, i) => {
    const T = t.tur[i], ox = tc.x*r, oy = tc.y*r, wx = t.x + ca*ox - sa*oy, wy = t.y + sa*ox + ca*oy;
    T.wx = wx; T.wy = wy; T.cd--;
    let best = null, bd = tc.rg;
    for (const o of allTargets(t)){ if (o.hp <= 0 || o.dead) continue; const dd = Math.hypot(o.x - wx, o.y - wy) * (o.sides ? 1.35 : 1); if (dd < bd){ bd = dd; best = o; } }
    let want = t.angle;
    if (best){ const lead = Math.hypot(best.x - wx, best.y - wy)/(d.spd*tc.sp); want = Math.atan2(best.y + (best.vy || 0)*lead*.8 - wy, best.x + (best.vx || 0)*lead*.8 - wx); }
    let df = want - T.a; df = Math.atan2(Math.sin(df), Math.cos(df)); T.a += df*(best ? .3 : .08);
    T.on = !!best;
    if (best && T.cd <= 0 && Math.abs(df) < .35){
      T.cd = d.reload*tc.rl*(t.rapid > 0 ? .55 : 1); T.rec = 5;
      const sp = d.spd*tc.sp, fx = Math.cos(T.a), fy = Math.sin(T.a);
      bullets.push({x: wx + fx*r*.45, y: wy + fy*r*.45, vx: fx*sp + t.vx*.4, vy: fy*sp + t.vy*.4, life: Math.ceil(tc.rg/sp) + 14, r: tc.big ? 10 : 6, dmg: d.dmg*tc.dm, owner: t, col: t.color, pierce: tc.big ? 1 : 0, age: 0});
      sfx(tc.big ? 'cannon' : 'tick', t === player ? .5 : Math.max(0, 1 - Math.hypot(t.x - player.x, t.y - player.y)/900)*.35);
    }
    if (T.rec > 0) T.rec--;
  });
}
function shieldStep(){
  for (const t of [player, ...enemies]){
    if (t.dead || t.dummy) continue; const mx = esMaxOf(t); if (t.es === undefined) t.es = mx;
    t.esT = (t.esT || 0) + 1; if (t.esHit > 0) t.esHit--;
    if (t.es < mx && t.esT > 150){ const was = t.es; t.es = Math.min(mx, t.es + mx*.012); if (was <= 0 && t.es > 0 && t === player) sfx('upgrade', .5); }
  }
  if (run.t % 5 === 0 && particles.length < MAX_PARTICLES - 40) for (const t of [player, ...enemies]){
    if (t.dead || t.dummy || !(t.maxHp > 0)) continue; const f = t.hp / t.maxHp; if (f >= .6) continue;
    const bx = t.x - Math.cos(t.angle)*t.r*.8, by = t.y - Math.sin(t.angle)*t.r*.8;
    particles.push({x: bx + rand(-4, 4), y: by + rand(-4, 4), vx: rand(-.4, .4) - Math.cos(t.angle)*.5, vy: rand(-.4, .4) - Math.sin(t.angle)*.5 - .2, life: .9, color: f < .2 ? '#ff7a2f' : '#5b6178'});
    if (f < .4 && Math.random() < .5) particles.push({x: t.x + rand(-t.r*.6, t.r*.6), y: t.y + rand(-t.r*.6, t.r*.6), vx: rand(-2, 2), vy: rand(-2, 2), life: .35, color: '#ffe680'});
  }
}
function derived(t){
  const u = t.up, cc = CLASSES[t.cls || 'base'];
  const isE = t !== player && !t.boss && !t.remote && !(t.fixed && t.tm === 'a'), D = DIFFS[diffId], pf = partFactors(t), mm = 1 + (u.mast || 0)*.045;
  return {maxHp: mm * (100 + u.maxHp*25) * (cc.hp || 1) * (t.hpx || 1) * (isE ? D.eHp * (1 + adaptK()*.04) : 1), dmg: mm * (10 + u.bdmg*4) * (isE ? D.eDmg : 1), spd: 11 + u.bspd*1.2, reload: Math.max(4, 16 - u.reload*1.6) * pf.w / mm, acc: mm * (0.45 + u.move*0.05) * (cc.mv || 1) * pf.e, regen: 0.02 + u.regen*0.03};
}
function gainXp(t, n){
  if (t.fixed) return;
  if (t === player) n = Math.max(1, Math.round(n * DIFFS[diffId].xp));
  if (t.xpBoost > 0) n *= 2;
  t.xp += n; t.score += n;
  while (t.xp >= xpNeed(t.level)){ t.xp -= xpNeed(t.level); t.level++; if (t === player){ if (t.level >= 10) unlock('nivel10'); if (t.level >= 25) unlock('nivel25'); } if (t !== player || upSpent(t) + t.points < UP_TOTAL) t.points++; t.r = 26 + Math.min(14, t.level*0.4); if (t === player){ sfx('level'); ring(t.x, t.y, '#ffd84a', 120, 6); floatText(t.x, t.y - 50, '¡NIVEL ' + t.level + '!', '#ffd84a', 22); } }
}
function spawnEnemy(){
  const allNames = ['Volt','Rex','Nova','Kilo','Zed','Orbit','Pixel','Echo','Blaze','Mako','Ion','Tauro','Lynx','Cobalto','Ámbar','Quasar','Delta','Fénix'];
  const free = allNames.filter(n => !enemies.some(o => o.name === n)), names = free.length ? free : allNames;
  const colors = ['#ff5f6d','#ffa94d','#b58bff','#7dff9a','#ff8fe0'];
  let x, y, k = 0; do { x = rand(100, WORLD-100); y = rand(100, WORLD-100); } while ((Math.hypot(x-player.x, y-player.y) < 700 || blockedAt(x, y, 40)) && k++ < 80);
  const e = {x, y, vx:0, vy:0, r:26, angle:0, hp:100, maxHp:100, cd:0, score:0, recoil:0, level:1, xp:0, points:0,
    up:{regen:0,maxHp:0,bdmg:0,bspd:0,reload:0,move:0}, color: colors[(Math.random()*colors.length)|0], name: names[(Math.random()*names.length)|0],
    cls:'base', slow:0, frenzy:0, aim:{x:0,y:0,active:false}, team:'e'+Math.random(), target:null, wander: rand(0,6.28), think:0};
  const lv = Math.max(1, Math.min(24, player.level - 2 + adaptK() + DIFFS[diffId].lv + (Math.random()*5|0))); for (let i=1;i<lv;i++){ gainXp(e, xpNeed(e.level)); }
  if (run.mode === 'equipos'){ const na = enemies.filter(o => o.tm === 'a').length; e.tm = na < teamN() - 1 ? 'a' : 'b'; e.color = TEAM_COL[e.tm]; const p = freeNear(teamBase(e.tm).x, teamBase(e.tm).y, 40); e.x = p.x; e.y = p.y; }
  enemies.push(e);
}
for (let i = 0; i < 7; i++) spawnEnemy();
const pickups = [], drones = [], arcs = [];
const PI2b = Math.PI * 2;
const PICK = {
  heal:   {c:'#7dff9a', l:'+', name:'Reparación'},
  shield: {c:'#4fd8ff', l:'◆', name:'Escudo'},
  rapid:  {c:'#ffd84a', l:'»', name:'Cadencia'},
  xp2:    {c:'#b58bff', l:'x2', name:'XP doble'},
};
function dropPickup(x, y, forced){
  const k = Object.keys(PICK)[(Math.random()*4)|0];
  pickups.push({x: x + rand(-14,14), y: y + rand(-14,14), type: k, life: 60*18, t: rand(0, 6)});
}
function collectPickup(p){
  const P = PICK[p.type];
  if (p.type === 'heal') player.hp = Math.min(player.maxHp, player.hp + player.maxHp*.5);
  if (p.type === 'shield') player.shield = 60*6;
  if (p.type === 'rapid') player.rapid = 60*9;
  if (p.type === 'xp2') player.xpBoost = 60*12;
  sfx('level', .6); ring(player.x, player.y, P.c, 80, 4); floatText(player.x, player.y - 50, P.name, P.c, 16);
}
const bullets = [];
const shapes = [];
const particles = [], debris = [];

const SHAPE_TYPES = [
  {sides: 4, color: '#ffd84a', hp: 20, score: 10, r: 20},
  {sides: 3, color: '#ff5f6d', hp: 35, score: 25, r: 22},
  {sides: 5, color: '#6d8dff', hp: 120, score: 130, r: 38},
  {sides: 6, color: '#b58bff', hp: 420, score: 420, r: 54},
];
function spawnShape(){
  const q = Math.random();
  const t = q < .05 ? SHAPE_TYPES[3] : q < .55 ? SHAPE_TYPES[0] : q < .82 ? SHAPE_TYPES[1] : SHAPE_TYPES[2];
  const sp = freeSpot(t.r + 14);
  shapes.push({...t, maxHp: t.hp, x: sp.x, y: sp.y, rot: rand(0, 6.28), vr: rand(-.01, .01), vx: rand(-.2,.2), vy: rand(-.2,.2)});
}
for (let i = shapeTarget(); i > 0; i--) spawnShape();

const MAX_PARTICLES = 420;
// v24: restos de casco al destruirse una nave/jefe/objeto
function wreck(x, y, color, n, size, spd = 1){
  n = Math.min(n, Math.max(0, 70 - debris.length)); if (quality < 2) n = n >> 1;
  for (let i = 0; i < n; i++){ const a = rand(0, 6.28), v = rand(1.2, 4.6)*spd, sd = rand(.6, 1)*size; debris.push({x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v, rot: rand(0, 6.28), vr: rand(-.25, .25), s: sd, life: 1, col: i%3 ? color : '#aab4cf', k: (Math.random()*3)|0}); }
}
function boom(x, y, color, n = 8){
  const cap = quality >= 2 ? MAX_PARTICLES : 160;
  if (particles.length > cap) return;
  if (particles.length + n > cap) n = Math.max(0, cap - particles.length);
  for (let i = 0; i < n; i++){
    const a = rand(0, 6.28), s = rand(1, 4);
    particles.push({x, y, vx: Math.cos(a)*s, vy: Math.sin(a)*s, life: 1, color});
  }
}

const _targetCache = new Map();
function allTargets(owner){
  let out = _targetCache.get(owner);
  if (out) return out;
  out = [];
  if (owner && owner.boss){ if (!player.dead) out.push(player); for (const e of enemies) out.push(e); }
  else {
    if (!player.dead && owner !== player && !friend(owner, player)) out.push(player);
    for (const e of enemies) if (e !== owner && !friend(owner, e)) out.push(e);
    for (const B of bosses) if (B !== owner) out.push(B);
    for (const sh of shapes) out.push(sh);
    if (run.td) for (const st of structs) if (st.hp > 0 && !friend(owner, st)) out.push(st);
  }
  _targetCache.set(owner, out);
  return out;
}
function hurt(t, dmg, owner){
  if (!t || t.hp <= 0 || t.dead) return;
  if (t.sides){ t.hp -= dmg; t.hit = 6; t.last = owner; return; }
  if (t.shield > 0){ ring(t.x, t.y, '#4fd8ff', 40, 2); return; }
  if (t === player && owner && owner.boss) dmg *= DIFFS[diffId].bossDmg;
  const full = dmg, rem = absorb(t, dmg); dmg = rem; t.hit = 5;
  floatText(t.x, t.y - t.r - 6, Math.round(full), rem <= 0 ? '#4fd8ff' : t === player ? '#ff6b6b' : '#fff', t.boss ? 16 : 13);
  if (rem <= 0){ ring(t.x, t.y, '#4fd8ff', 36, 2); return; }
  t.hp -= dmg;
  if (t === player){ hurtFlash = 1; sfx('hurt'); addShake(5); }
  if (t.hp <= 0) killTank(t, owner);
}
function explodeAt(x, y, R, dmg, owner, col){
  ring(x, y, col || '#ffb347', R, 5); boom(x, y, col || '#ffb347', 10); sfx('boom', .5); addShake(3);
  for (const t of allTargets(owner)){
    if (t === owner) continue;
    const d = Math.hypot(t.x-x, t.y-y);
    if (d < R + (t.r || 0)) hurt(t, dmg * (1 - Math.min(.7, d/(R+30)*.7)), owner);
  }
}
function chainFrom(t0, b){
  const owner = b.owner, visited = new Set([t0]);
  let cur = t0, dmg = b.dmg * .7;
  for (let i = 0; i < b.chain; i++){
    let best = null, bd = b.range || 240;
    for (const t of allTargets(owner)){
      if (visited.has(t) || t === owner || t.hp <= 0 || t.dead) continue;
      const d = Math.hypot(t.x-cur.x, t.y-cur.y); if (d < bd){ bd = d; best = t; }
    }
    if (!best) break;
    visited.add(best);
    const pts = [{x:cur.x, y:cur.y}]; const n = 5;
    for (let k = 1; k < n; k++){ const f = k/n; pts.push({x: cur.x + (best.x-cur.x)*f + rand(-14,14), y: cur.y + (best.y-cur.y)*f + rand(-14,14)}); }
    pts.push({x: best.x, y: best.y}); arcs.push({pts, life: 1, col: b.col});
    hurt(best, dmg, owner); if (b.slow && !best.sides) best.slow = 80;
    sfx('zap', .6); cur = best; dmg *= .85;
  }
}
function fireMissile(owner, x, y, ang, p, dmg, rad){
  const sp0 = (p.spd || 7) * .5;
  bullets.push({x, y, vx: Math.cos(ang)*sp0, vy: Math.sin(ang)*sp0, life: p.life, r: rad || 7, dmg, owner, col: owner.color || '#ff8f6b', pierce: 0,
    kind:'missile', turn:p.turn, spd:p.spd, aoe:p.aoe, split:p.split, splitAt:p.splitAt, age:0, tgt:null});
}
function spawnDrone(t, c, x, y, ang){
  const D = c.drone, dd = derived(t);
  drones.push({owner:t, kind:D.kind, x, y, vx:Math.cos(ang)*4, vy:Math.sin(ang)*4, hp:D.hp, maxHp:D.hp, r:D.r, dmg:D.dmg*dd.dmg/10, spd:D.spd, orbit:D.orbit||0, rings:D.rings||1, cd:0, ph:rand(0,PI2b), color:t.color, tgt:null, think:0});
  sfx('drone', t === player ? 1 : .4);
}
function useAbility(t = player){
  if (NET.mode === 'client' && t === player){ if (!player.dead) NET.csend({k: 'ab'}); return; }
  if (t === player && (state !== 'play' || player.dead)) return;
  if (t.dead) return;
  const ab = abilityOf(t.cls); if (!ab || (t.abilCd || 0) > 0) return;
  t.abilCd = ab.cd; if (t === player){ sfx('abil'); run.abil = (run.abil || 0) + 1; unlock('habilidad'); } ring(t.x, t.y, t.color || ab.col, 90, 6);
  switch(ab.id){
    case 'dash': { t.vx += Math.cos(t.angle)*15; t.vy += Math.sin(t.angle)*15; t.shield = Math.max(t.shield || 0, 28); if (t === player) addShake(8); break; }
    case 'focus': t.rapid = Math.max(t.rapid || 0, 220); break;
    case 'pulse': {
      ring(t.x, t.y, t.color || ab.col, 270, 10); if (t === player){ addShake(10); sfx('boom', .6); }
      for (const b of bullets) if (b.owner !== t && Math.hypot(b.x-t.x, b.y-t.y) < 270) b.life = 0;
      for (const o of allTargets(t)){ const dx = o.x-t.x, dy = o.y-t.y, dd = Math.hypot(dx,dy)||1; if (dd < 270 + (o.r||0)){ hurt(o, 28, t); o.vx = (o.vx||0) + dx/dd*5; o.vy = (o.vy||0) + dy/dd*5; } }
      break; }
    case 'bulwark': t.shield = Math.max(t.shield || 0, 200); break;
    case 'frenzy': t.frenzy = 300; break;
    case 'barrage': { const p = CLASSES.arsenal.missile; for (let i = 0; i < 8; i++) fireMissile(t, t.x, t.y, i/8*PI2b + t.angle, p, derived(t).dmg*1.2, 8); if (t === player) sfx('missile'); break; }
  }
}

function shoot(t){
  if (t.cd > 0 || t.frozen > 0) return;
  const d = derived(t), c = CLASSES[t.cls || 'base'];
  t.cd = d.reload * c.rl * (t.rapid > 0 ? .55 : 1); t.recoil = 8; if (t === player) run.shots = (run.shots || 0) + 1;
  { const dist = Math.hypot(t.x-player.x, t.y-player.y), v = t === player ? 1 : Math.max(0, 1 - dist/900) * .6;
    if (v > 0.02 && !(c.beam && ((t.beamN = (t.beamN || 0) + 1) % 4))) sfx(weaponSfx(c), v);
    if (NET.mode === 'host' && t !== player) NET.shotEv(t, c);
    if (t === player) addShake(c.big || c.dm > 2 ? 3 : 1);
    flashes.push({x: t.x + Math.cos(t.angle)*(t.r+30), y: t.y + Math.sin(t.angle)*(t.r+30), life: 1}); }
  let gunMode = false;
  if (c.drone){
    const mine = drones.reduce((n, x) => n + (x.owner === t ? 1 : 0), 0);
    if (mine >= c.drone.max){ if (c.drone.kind !== 'guard'){ t.cd = 8; return; } gunMode = true; }
  }
  if (c.missile) sfx('missile', t === player ? 1 : .4);
  if (c.well) sfx('well', t === player ? 1 : .4);
  for (const br of c.barrels){
    const ang = t.angle + br.a;
    const fx = Math.cos(ang), fy = Math.sin(ang), px = -fy, py = fx;
    const bx = t.x + fx * (t.r + br.len) + px * br.o, by = t.y + fy * (t.r + br.len) + py * br.o;
    if (c.drone && !gunMode){ if (drones.reduce((n, x) => n + (x.owner === t ? 1 : 0), 0) < c.drone.max) spawnDrone(t, c, bx, by, ang); continue; }
    if (c.missile){ fireMissile(t, bx, by, ang, c.missile, d.dmg * c.dm, c.rad); continue; }
    if (c.beam){ fireBeam(t, bx, by, ang, c.beam.len, d.dmg * c.dm); continue; }
    const sp = d.spd * c.sp * (1 + (br.sp ? rand(-.08,.08) : 0));
    const b = {x: bx, y: by, vx: fx*sp + t.vx*.5, vy: fy*sp + t.vy*.5, life: c.big ? 110 : c.sp > 1.5 ? 70 : Math.max(80, Math.ceil(850/(11*c.sp))), r: c.rad || (c.dm > 2 ? 11 : 9), dmg: d.dmg * c.dm, owner: t, col: t.color, pierce: c.pierce || 0, age: 0};
    if (c.bounce){ b.bounce = c.bounce; b.growth = c.growth || 1; b.life = 150; b.prism = 1; }
    if (c.chain){ b.chain = c.chain.n; b.range = c.chain.range; b.slow = c.chain.slow; b.life = 60; }
    if (c.steal) b.steal = c.steal;
    if (c.frost){ b.frost = 1; b.life = 70; } if (c.mark) b.mark = 1; if (c.push){ b.push = 1; b.life = 70; } if (c.thorns) b.life = 52;
    if (c.boom){ b.boom = c.boom; b.life = 260; }
    if (c.flame){ b.kind = 'flame'; b.life = 42; b.ml = 42; b.burn = 1; b.r = c.rad * (.8 + Math.random()*.5); const sp2 = d.spd * c.sp; const a2 = ang + rand(-.16, .16); b.vx = Math.cos(a2)*sp2 + t.vx*.5; b.vy = Math.sin(a2)*sp2 + t.vy*.5; }
    if (c.mine){
      if (bullets.reduce((n, x) => n + (x.kind === 'mine' && x.owner === t ? 1 : 0), 0) >= 6){ let o = null; for (const x of bullets) if (x.kind === 'mine' && x.owner === t && (!o || x.age > o.age)) o = x; if (o) o.life = 0; }
      b.kind = 'mine'; b.life = 1500; b.noHit = true; b.pierce = 0; b.R = 105; b.armT = 45; b.sfx = 1; b.vx = fx*20 + t.vx*.5; b.vy = fy*20 + t.vy*.5; }
    if (c.cloak && t.cloaked){ b.dmg *= 2.4; b.amb = 1; t.quiet = 0; t.cloaked = false; }
    if (c.cloak) t.quiet = 0;
    if (c.well){ b.vx *= 2.4; b.vy *= 2.4; b.kind = 'well'; b.R = c.well.R; b.life = c.well.life; b.pull = c.well.pull; b.implode = c.well.implode; b.spin = c.well.spin; b.noHit = true; b.pierce = 0; b.dmg = d.dmg * c.dm; }
    bullets.push(b);
  }
  { const rc = Math.min(.5, .03*Math.max(1, t.cd)); t.vx -= Math.cos(t.angle) * rc; t.vy -= Math.sin(t.angle) * rc; }
}
function fireBeam(t, x, y, ang, len, dmg){
  const dx = Math.cos(ang), dy = Math.sin(ang); let L = len;
  if (rocks.length || walls.length){ for (let k = 20; k <= len; k += 20){ if (blockedAt(x + dx*k, y + dy*k, 2)){ L = k; break; } } }
  for (const tg of allTargets(t)){
    if (tg === t || tg.hp <= 0 || tg.dead) continue;
    const px = tg.x - x, py = tg.y - y, pr = px*dx + py*dy; if (pr < 0 || pr > L + tg.r) continue;
    const dist = Math.abs(px*dy - py*dx); if (dist > (tg.r || 10) + 5) continue;
    if (tg.sides){ tg.hp -= dmg; tg.hit = 6; tg.last = t; continue; }
    if (tg.shield > 0) continue;
    const rem = absorb(tg, dmg); tg.hp -= rem; tg.hit = 5;
    if (tg === player && rem > 0){ hurtFlash = Math.max(hurtFlash, .6); if (Math.random() < .25) sfx('hurt', .5); }
    if (Math.random() < .2) floatText(tg.x, tg.y - (tg.r || 10) - 6, Math.round(dmg*5), '#fff', 13);
    if (tg.hp <= 0) killTank(tg, t);
  }
  arcs.push({pts: [{x, y}, {x: x + dx*L, y: y + dy*L}], life: 1, dec: .2, beam: 1, col: t.color || '#ff3b6b'});
  if (particles.length < MAX_PARTICLES && Math.random() < .5) particles.push({x: x + dx*L, y: y + dy*L, vx: rand(-1.5, 1.5), vy: rand(-1.5, 1.5), life: .5, color: '#ffe6a0'});
}
// ---------- IA rival (v17): 4 perfiles seleccionables ----------
const AIS = {
  novato:   {name:'Novato',   desc:'Reacciona tarde, apunta mal y no esquiva',                    think:44, err:.22,  lead:.25, dodge:0,   abil:0,   smart:0,   flee:.18, engage:470, hunt:0,   pick:0},
  estandar: {name:'Estándar', desc:'Un rival sólido, como el de siempre: apunta bien y poco más',   think:24, err:.09,  lead:.65, dodge:.08, abil:.15, smart:.15, flee:.35, engage:560, hunt:.1,  pick:.15},
  veterano: {name:'Veterano', desc:'Esquiva balas, usa habilidades y construye su nave',         think:14, err:.035, lead:.95, dodge:.7,  abil:.8,  smart:.85, flee:.4,  engage:640, hunt:.4,  pick:.75},
  maestro:  {name:'Maestro',  desc:'Casi perfecto: predice, esquiva, se cura y te caza',           think:7,  err:.012, lead:1.05,dodge:1,   abil:1,   smart:1,   flee:.45, engage:720, hunt:.8,  pick:1}
};
const AI_IDS = Object.keys(AIS);
let aiId = (() => { try { const a = localStorage.getItem('ns_ai'); return AIS[a] ? a : 'estandar'; } catch(e){ return 'estandar'; } })();
function setAi(id){ aiId = id; try { localStorage.setItem('ns_ai', id); } catch(e){} }
const UP_W = {bdmg:7, reload:6, maxHp:5, regen:3, bspd:4, move:3};
function classScore(c){
  const k = CLASSES[c]; let dps = k.barrels.length * (k.dm || 1) / (k.rl || 1);
  if (k.turrets) dps += k.turrets.reduce((a, q) => a + q.dm/q.rl, 0)*.9;
  if (k.drone) dps = 1.6; if (k.missile) dps *= 1.3; if (k.well) dps = .9; if (k.chain) dps *= 1.2; if (k.pierce) dps *= 1.1;
  return dps * Math.sqrt(k.hp || 1);
}
function botCollect(e, p){
  if (p.type === 'heal') e.hp = Math.min(e.maxHp, e.hp + e.maxHp*.5);
  else if (p.type === 'shield') e.shield = 60*6;
  else if (p.type === 'rapid') e.rapid = 60*9;
  else if (p.type === 'xp2') e.xpBoost = 60*12;
  ring(e.x, e.y, PICK[p.type].c, 60, 3);
}
function aiAbility(e, A){
  const ab = abilityOf(e.cls); if (!ab || (e.abilCd || 0) > 0 || Math.random() > A.abil) return;
  const T = e.target, dist = T ? Math.hypot(T.x - e.x, T.y - e.y) : 1e9, hpf = e.hp / e.maxHp; let go = false;
  switch (ab.id){
    case 'dash': go = (hpf < A.flee + .1 && !!e.threat) || (T && dist > 380 && dist < 800 && !e.threat); if (go && hpf < A.flee + .1 && e.threat) e.angle = Math.atan2(e.y - e.threat.y, e.x - e.threat.x); break;
    case 'focus': case 'frenzy': go = !!T && dist < 560; break;
    case 'barrage': go = !!T && dist < 600 && T.hp > 0; break;
    case 'pulse': { let n = 0; for (const o of [player, ...enemies]) if (o !== e && !o.dead && Math.hypot(o.x - e.x, o.y - e.y) < 250) n++; for (const b of bullets){ if (b.owner !== e && Math.hypot(b.x - e.x, b.y - e.y) < 250 && ++n > 3) break; } go = n >= 3; break; }
    case 'bulwark': go = hpf < .6 && (!!e.threat || bullets.some(b => b.owner !== e && Math.hypot(b.x - e.x, b.y - e.y) < 200)); break;
  }
  if (go) useAbility(e);
}
function aiStep(e){
  if (e.remote){ NET.remoteStep(e); return; }
  if (e.dummy){ e.vx *= .9; e.vy *= .9; e.x += e.vx; e.y += e.vy; e.recoil *= .85; resolveObstacles(e); if (e.hp < (e.lh === undefined ? e.hp : e.lh)) e.ht = 0; e.lh = e.hp; e.ht = (e.ht || 0) + 1; if (e.ht > 150){ e.hp = Math.min(e.maxHp, e.hp + e.maxHp*.008); e.lh = e.hp; } return; }
  const A = AIS[e.ai || aiId], d = derived(e);
  e.maxHp = d.maxHp; e.hp = Math.min(e.maxHp, e.hp + d.regen);
  e.cd--; e.recoil *= 0.85;
  if (e.shield > 0) e.shield--; if (e.rapid > 0) e.rapid--; if (e.xpBoost > 0) e.xpBoost--; if (e.abilCd > 0) e.abilCd--;
  { const o = nextOptions(e.cls, e.level);
    if (o){ if (Math.random() < A.smart){ let best = o[0], bs = -1; for (const c of o){ const sc = classScore(c) * (.85 + Math.random()*.3); if (sc > bs){ bs = sc; best = c; } } e.cls = best; } else e.cls = o[(Math.random()*o.length)|0]; } }
  if (e.points > 0){
    let k;
    if (Math.random() < A.smart){ let bv = -99; for (const key in UP_W){ if (e.up[key] >= 7) continue; const v = UP_W[key] - e.up[key]; if (v > bv){ bv = v; k = key; } } }
    else k = Object.keys(e.up)[(Math.random()*6)|0];
    if (k && e.up[k] < 7){ e.up[k]++; e.points--; }
  }
  e.think--;
  if (e.think <= 0){
    e.think = A.think + ((Math.random()*4)|0);
    let best = null, bd = 760, threat = null, td = 520;
    const others = [player, ...enemies.filter(o => o !== e)].filter(o => !o.dead && !friend(e, o) && !(o.cloaked && Math.hypot(o.x - e.x, o.y - e.y) > 190));
    const cands = [...shapes.filter(s => !s.crasher || Math.hypot(s.x-e.x, s.y-e.y) < 380), ...(run.td ? structs.filter(st => st.hp > 0 && !friend(e, st)) : []), ...others, ...(e.level >= (A.smart > .6 ? 10 : 12) ? bosses : [])];
    for (const c of cands){
      const dist = Math.hypot(c.x-e.x, c.y-e.y), tank = !c.sides;
      let w = dist * (c.sides ? 1 : c.crasher ? .6 : 0.8 - A.hunt*.3) * (c.level > e.level + (A.smart > .5 ? 2 : 4) ? (A.smart > .5 ? 2.4 : 1.8) : 1);
      if (tank && !c.boss && A.smart > .5 && c.maxHp && c.hp < c.maxHp*.4) w *= .6;
      if (c === player && A.hunt > .3) w *= (1 - A.hunt*.25);
      if (w < bd){ bd = w; best = c; }
    }
    for (const c of [...others, ...bosses, ...shapes.filter(s => s.crasher)]){
      const dist = Math.hypot(c.x-e.x, c.y-e.y), danger = c.boss || c.crasher || (c.level || 1) >= e.level;
      if (dist < td && danger){ td = dist; threat = c; }
    }
    e.target = best; e.threat = threat; e.aimBias = rand(-A.err, A.err); e.strafe = A.smart > .5 && Math.random() < .5 ? -1 : 1;
    if (!best){ if (run.mode === 'equipos' || run.td){ const hold = run.td && e.tm === 'a' && run.td.stance === 'def', B = hold ? run.td.rally : teamBase(e.tm === 'a' ? 'b' : 'a'); e.hold = hold && Math.hypot(B.x - e.x, B.y - e.y) < 150; e.wander = Math.atan2(B.y - e.y, B.x - e.x) + rand(-.5, .5); } else e.wander += rand(-1,1); }
    e.seek = null;
    if (A.pick > 0){ let bp = null, bdist = (e.hp < e.maxHp*.7 ? 650 : 300) * A.pick;
      for (const p of pickups){ if (p.life <= 0 || (p.type === 'heal' && e.hp > e.maxHp*.8)) continue; const dd = Math.hypot(p.x - e.x, p.y - e.y); if (dd < bdist){ bdist = dd; bp = p; } }
      e.seek = bp; }
    aiAbility(e, A);
  }
  let mx = 0, my = 0;
  const lowHp = e.hp < e.maxHp * A.flee, seekOk = e.seek && e.seek.life > 0;
  let hazard = null;
  for (const l of lavas) if (Math.hypot(e.x-l.x, e.y-l.y) < l.r + 60 + A.smart*40){ hazard = {x:-(l.x-e.x), y:-(l.y-e.y)}; break; }
  if (!hazard && activeEvent && activeEvent.kind === 'agujero' && Math.hypot(e.x-activeEvent.hx, e.y-activeEvent.hy) < activeEvent.HR*.6) hazard = {x: activeEvent.hx-e.x, y: activeEvent.hy-e.y};
  if (!hazard && activeEvent && activeEvent.kind === 'colapso' && Math.hypot(e.x-activeEvent.cx, e.y-activeEvent.cy) > activeEvent.R - 120) hazard = {x: activeEvent.cx-e.x, y: activeEvent.cy-e.y};
  if (hazard){ const hd = Math.hypot(hazard.x, hazard.y) || 1; mx = hazard.x/hd; my = hazard.y/hd; e.angle = Math.atan2(my, mx); }
  else
  if (lowHp && e.threat && !e.threat.dead && e.threat.hp > 0){
    const dx = e.x - e.threat.x, dy = e.y - e.threat.y, dist = Math.hypot(dx, dy) || 1;
    mx = dx/dist; my = dy/dist;
    if (seekOk){ const sx = e.seek.x - e.x, sy = e.seek.y - e.y, sd = Math.hypot(sx, sy) || 1; mx = mx*.4 + sx/sd*.9; my = my*.4 + sy/sd*.9; }
    e.angle = Math.atan2(-dy, -dx) + (e.aimBias || 0);
    if (dist < 420) shoot(e);
  } else if (seekOk && (!e.target || e.target.hp <= 0 || Math.hypot(e.target.x-e.x, e.target.y-e.y) > 330 || e.hp < e.maxHp*.6)){
    const sx = e.seek.x - e.x, sy = e.seek.y - e.y, sd = Math.hypot(sx, sy) || 1; mx = sx/sd; my = sy/sd; { const nd = navDir(e, e.seek.x, e.seek.y); if (nd){ mx = nd.x; my = nd.y; } } e.angle = Math.atan2(my, mx);
    if (e.target && e.target.hp > 0 && Math.hypot(e.target.x-e.x, e.target.y-e.y) < A.engage){ e.angle = Math.atan2(e.target.y-e.y, e.target.x-e.x) + (e.aimBias || 0); shoot(e); }
  } else if (e.target && (e.target.hp > 0)){
    const T = e.target, dx0 = T.x - e.x, dy0 = T.y - e.y, dist = Math.hypot(dx0, dy0) || 1;
    const sp = d.spd * CLASSES[e.cls || 'base'].sp, tt = Math.min(40, dist / sp) * A.lead;
    const lx = T.x + (T.vx || 0) * tt, ly = T.y + (T.vy || 0) * tt;
    e.angle = Math.atan2(ly - e.y, lx - e.x) + (e.aimBias || 0);
    const st = e.strafe || 1, pf = CLASSES[e.cls || 'base'].pref, hiR = pf || 260, loR = pf ? pf*.55 : 160;
    const los = lineClear(e.x, e.y, T.x, T.y), nd = !los ? navDir(e, T.x, T.y) : null; if (los) e.np = null;
    if (nd){ mx = nd.x; my = nd.y; }
    else if (dist > hiR){ mx = dx0/dist; my = dy0/dist; } else if (dist < loR){ mx = -dx0/dist; my = -dy0/dist; }
    else { mx = -dy0/dist*0.6*st; my = dx0/dist*0.6*st; }
    if (dist < A.engage && los) shoot(e);
  } else { const hs = e.hold ? .06 : .5; mx = Math.cos(e.wander)*hs; my = Math.sin(e.wander)*hs; e.angle = e.wander; }
  // esquivar balas
  if (A.dodge > 0 && !((CLASSES[e.cls || 'base'].pref || 999) < 250)){
    if (((e.dgT = (e.dgT || 0) + 1) & 1) === 0){
      let gx = 0, gy = 0;
      for (const b of bullets){
        if (b.owner === e || b.noHit || b.life <= 0 || b.kind === 'well') continue;
        const dx = e.x - b.x, dy = e.y - b.y; if (dx*dx + dy*dy > 90000) continue;
        const sp = Math.hypot(b.vx, b.vy) || 1, along = (dx*b.vx + dy*b.vy) / sp; if (along < 0 || along > 300) continue;
        const cross = (b.vx*dy - b.vy*dx) / sp; if (Math.abs(cross) > e.r + b.r + 22) continue;
        const sgn = cross >= 0 ? 1 : -1, urg = 1 - along/300; gx += -b.vy/sp*sgn*urg; gy += b.vx/sp*sgn*urg;
      }
      e.dg = (gx || gy) && Math.random() < .55 + A.dodge*.45 ? {x: gx, y: gy} : null;
    }
    if (e.dg){ const gl = Math.hypot(e.dg.x, e.dg.y) || 1; mx += e.dg.x/gl*1.8*A.dodge; my += e.dg.y/gl*1.8*A.dodge; }
  }
  if (nav){
    [mx, my] = avoidWalls(e, mx, my);
    if (((e.stT = (e.stT || 0) + 1) % 40) === 0){ if (Math.hypot(mx, my) > .4 && Math.hypot(e.x - (e.stX || 0), e.y - (e.stY || 0)) < 14){ e.unst = 45; const a = Math.atan2(my, mx) + (Math.random() < .5 ? 1.57 : -1.57); e.unD = {x: Math.cos(a), y: Math.sin(a)}; e.np = null; } e.stX = e.x; e.stY = e.y; }
    if (e.unst > 0){ e.unst--; mx = e.unD.x; my = e.unD.y; [mx, my] = avoidWalls(e, mx, my); }
  }
  { const ml = Math.hypot(mx, my); if (ml > 1.7){ mx = mx/ml*1.7; my = my/ml*1.7; } }
  if (e.slow > 0) e.slow--; if (e.frenzy > 0) e.frenzy--;
  e.aim.active = !!(e.target && e.target.hp > 0 && Math.hypot(e.target.x-e.x, e.target.y-e.y) < A.engage); if (e.target){ e.aim.x = e.target.x; e.aim.y = e.target.y; }
  const slowM = e.frozen > 0 ? .06 : e.slow > 0 ? .45 : 1;
  const accM = (1 - MAP.friction) / .08;
  e.vx += mx*d.acc*0.8*slowM*accM; e.vy += my*d.acc*0.8*slowM*accM; e.vx *= MAP.friction; e.vy *= MAP.friction;
  e.x = Math.max(e.r, Math.min(WORLD-e.r, e.x+e.vx)); e.y = Math.max(e.r, Math.min(WORLD-e.r, e.y+e.vy)); resolveObstacles(e);
}
const enemyRespawns = [];
function killTank(t, killer){
  if (t.boss){ killBoss(t, killer); return; }
  if (t.dummy){ boom(t.x, t.y, '#9aa5c4', 22); ring(t.x, t.y, '#9aa5c4', 90, 5); sfx('boom', .5); enemies.splice(enemies.indexOf(t), 1); return; }
  if (t.fixed) tdUnitDown(t, killer);
  if (run.mode !== 'tutorial' && run.mode !== 'lab') feed(killer && killer !== t ? (killer.name || '?') + ' eliminó a ' + t.name : t.name + ' cayó', killer === player || t === player);
  boom(t.x, t.y, t.color, 30); wreck(t.x, t.y, t.color, 12, t.r*.5); if (killer === player || t === player) fxBurst(t.x, t.y, t.color); ring(t.x, t.y, t.color, 130, 6); sfx('boom', t === player ? 1 : .7); addShake(t === player ? 20 : 8);
  if (killer) gainXp(killer, 30 + t.level * 20);
  if (run.mode === 'equipos' && run.tk && t.tm){ const kt = killer && killer.tm && killer !== t ? killer.tm : (t.tm === 'a' ? 'b' : 'a'); if (kt !== t.tm) run.tk[kt]++; if (t === player) run.rez = 0; }
  if (killer === player){ player.kills++; if (run.mode !== 'tutorial'){ bump('kills'); dstat('kills'); } unlock('primera'); if (!t.remote && !t.fixed && t.cls && t.cls !== 'base') unlockShip(t.cls); if (aiId === 'maestro' || t.ai === 'maestro'){ bump('kmaestro'); achCheck(); } }
  if (t === player){ player.dead = true; player.deadScore = player.score; player.deadTime = player.time; if (run.mode === 'infinito') settle(); if (run.mode === 'infinito' && player.score > bestScore){ bestScore = player.score; player.newBest = true; try { localStorage.setItem('ns_best', bestScore); } catch(e){} } else player.newBest = false; return; }
  if (!run.td) dropPickup(t.x, t.y); NET.pushEv({k: 'boom', x: t.x, y: t.y, c: t.color});
  if (t.remote){ t.dead = true; t.respT = run.mode === 'equipos' ? 240 : 150; t.hp = 0; for (let j = drones.length-1; j >= 0; j--) if (drones[j].owner === t) drones.splice(j, 1); return; }
  enemies.splice(enemies.indexOf(t), 1); if (run.mode !== 'ultimo' && run.mode !== 'oleadas' && run.mode !== 'lab' && !run.td) enemyRespawns.push(90);
}
function nearestTarget(b, range, prefTanks){
  let best = null, bd = range;
  for (const t of allTargets(b.owner)){
    if (t.hp <= 0 || t.dead) continue;
    const d = Math.hypot(t.x-b.x, t.y-b.y) * (prefTanks && t.sides && !t.crasher ? 1.6 : 1);
    if (d < bd){ bd = d; best = t; }
  }
  return best;
}
function stepBullets(){
  const born = [];
  for (const b of bullets){
    b.age = (b.age || 0) + 1;
    if (b.kind === 'missile'){
      if (!b.tgt || b.tgt.hp <= 0 || b.tgt.dead || b.age % 12 === 0) b.tgt = nearestTarget(b, 650, true);
      let ang = Math.atan2(b.vy, b.vx), sp = Math.hypot(b.vx, b.vy);
      if (b.tgt){ let da = Math.atan2(b.tgt.y-b.y, b.tgt.x-b.x) - ang; while (da > Math.PI) da -= PI2b; while (da < -Math.PI) da += PI2b; ang += Math.max(-b.turn, Math.min(b.turn, da)); }
      sp = Math.min(b.spd, sp + .3); b.vx = Math.cos(ang)*sp; b.vy = Math.sin(ang)*sp;
      if (b.age % 2 === 0 && particles.length < MAX_PARTICLES) particles.push({x:b.x, y:b.y, vx:rand(-.3,.3), vy:rand(-.3,.3), life:.55, color:'#ffb347'});
      if (b.split && b.age === b.splitAt){
        for (let i = -1; i <= 1; i++) fireMissile(b.owner, b.x, b.y, ang + i*.5, {turn:b.turn*1.4, spd:b.spd*1.1, life:90, aoe:b.aoe*.7}, b.dmg*.55, 5);
        b.life = 0; b.noBoom = true; ring(b.x, b.y, '#ffd84a', 40, 3);
      }
    }
    if (b.boom){
      if (b.age === b.boom){ b.back = 1; b.hits = null; b.pierce = 999; }
      if (b.back && b.owner){ const o = b.owner, dx = o.x - b.x, dy = o.y - b.y, dd = Math.hypot(dx, dy) || 1, sp = Math.max(7, Math.hypot(b.vx, b.vy));
        b.vx += (dx/dd*sp - b.vx)*.2; b.vy += (dy/dd*sp - b.vy)*.2; if (dd < o.r + 14) b.life = 0; if (b.age === b.boom + 22) b.hits = null; }
      b.spin = (b.spin || 0) + .5;
    }
    if (b.kind === 'mine'){
      b.vx *= .95; b.vy *= .95;
      if (b.age > b.armT){
        for (const t of allTargets(b.owner)){ if (t === b.owner || t.hp <= 0 || t.dead) continue; if (t.sides && t.crasher === undefined && false) continue; if (Math.hypot(t.x - b.x, t.y - b.y) < 62 + (t.r || 0)){ b.life = 0; explodeAt(b.x, b.y, b.R, b.dmg*6, b.owner, '#ff5a3c'); addShake(5); break; } }
      }
    }
    if (b.kind === 'well'){
      b.vx *= .985; b.vy *= .985; b.spinA = (b.spinA || 0) + .12;
      for (const sh of shapes){ const dx = b.x-sh.x, dy = b.y-sh.y, d = Math.hypot(dx,dy); if (d < b.R && d > 4){ const f = b.pull * (1 - d/b.R) * 2.2; sh.vx += dx/d*f; sh.vy += dy/d*f; if (b.spin){ sh.vx += -dy/d*f*.6; sh.vy += dx/d*f*.6; } if (d < 40) sh.hp -= .4; } }
      for (const t of [player, ...enemies, ...bosses]){
        if (t === b.owner || t.dead || friend(b.owner, t)) continue;
        const dx = b.x-t.x, dy = b.y-t.y, d = Math.hypot(dx,dy);
        if (d < b.R && d > 4){ const f = b.pull * (1 - d/b.R) * (t.boss ? .15 : 1); t.vx = (t.vx||0) + dx/d*f*.9; t.vy = (t.vy||0) + dy/d*f*.9; if (b.spin){ t.vx += -dy/d*f*.5; t.vy += dx/d*f*.5; } }
      }
      for (const ob of bullets){ if (ob === b || ob.owner === b.owner || ob.kind === 'well') continue; const dx = b.x-ob.x, dy = b.y-ob.y, d = Math.hypot(dx,dy); if (d < b.R && d > 4){ ob.vx += dx/d*.45; ob.vy += dy/d*.45; if (d < 26) ob.life = 0; } }
      if (b.age % 15 === 0) for (const t of allTargets(b.owner)){ if (Math.hypot(t.x-b.x, t.y-b.y) < b.R*.55 + (t.r||0)) hurt(t, b.dmg*.35, b.owner); }
      if (b.life === 1 && b.implode){ explodeAt(b.x, b.y, b.R*1.05, b.dmg*9, b.owner, '#b58bff'); sfx('implode'); addShake(14); }
    }
    b.x += b.vx; b.y += b.vy; b.life--; if (b.kind === 'flame'){ b.vx *= .978; b.vy *= .978; }
    if (rocks.length || walls.length) bulletHitObstacle(b);
    if (b.bounce > 0){
      let bounced = false;
      if (b.x < b.r){ b.x = b.r; b.vx = Math.abs(b.vx); bounced = true; } else if (b.x > WORLD-b.r){ b.x = WORLD-b.r; b.vx = -Math.abs(b.vx); bounced = true; }
      if (b.y < b.r){ b.y = b.r; b.vy = Math.abs(b.vy); bounced = true; } else if (b.y > WORLD-b.r){ b.y = WORLD-b.r; b.vy = -Math.abs(b.vy); bounced = true; }
      if (bounced){ b.bounce--; b.dmg *= b.growth; b.r *= 1.08; b.life += 30; ring(b.x, b.y, '#fff', 26, 3); sfx('bounce'); b.glow = 1; if (b.bounce <= 0) b.life = Math.min(b.life, 40); }
    }
  }
  for (const b of bullets){
    if (b.life <= 0 || b.noHit) continue;
    // contra drones enemigos
    for (const dr of drones){
      if (dr.owner === b.owner || dr.hp <= 0) continue;
      if (b.owner && b.owner.boss && false) continue;
      if (Math.hypot(b.x-dr.x, b.y-dr.y) < dr.r + b.r){ dr.hp -= b.dmg; if (b.pierce > 0) b.pierce--; else b.life = 0; if (dr.hp <= 0){ boom(dr.x, dr.y, dr.color, 8); } if (b.life <= 0) break; }
    }
    if (b.life <= 0) continue;
    for (const t of [player, ...enemies, ...bosses]){
      if (t === b.owner || t.dead || friend(b.owner, t) || (b.owner && b.owner.boss && t.boss)) continue;
      if (b.hits && b.hits.has(t)) continue;
      if (Math.hypot(b.x-t.x, b.y-t.y) < t.r + b.r){
        if (t.shield > 0){ b.life = 0; ring(b.x, b.y, '#4fd8ff', 24, 2); sfx('hit', .5); break; }
        const bd = b.dmg * (t === player && b.owner && b.owner.boss ? DIFFS[diffId].bossDmg : 1) * (t.marked > 0 ? 1.35 : 1), brem = absorb(t, bd); t.hp -= brem; t.hit = 5;
        if (b.kind !== 'flame') sfx('hit'); if (b.kind !== 'flame' || Math.random() < .25) floatText(b.x, b.y - 10, Math.round(b.dmg), brem <= 0 ? '#4fd8ff' : t === player ? '#ff6b6b' : '#fff', t.boss ? 16 : 13);
        if (t === player && brem > 0){ hurtFlash = 1; sfx('hurt'); addShake(5); }
        if (b.chain) chainFrom(t, b);
        if (b.steal && b.owner && b.owner.hp > 0 && brem > 0) b.owner.hp = Math.min(b.owner.maxHp || 100, b.owner.hp + brem*b.steal);
        if (b.burn && brem > 0){ t.burn = 130; t.burnBy = b.owner; }
        if (b.slow && !t.boss) t.slow = 80;
        if (b.frost && brem > 0 && !t.boss){ t.chill = (t.chill || 0) + 1; t.chillT = 200; t.slow = Math.max(t.slow || 0, 90); if (t.chill >= 4){ t.chill = 0; t.frozen = 70; ring(t.x, t.y, '#d6f1ff', 70, 4); sfx('well', .3); } }
        if (b.mark && brem > 0) t.marked = 300;
        if (b.push && !t.boss){ t.vx += b.vx*.35; t.vy += b.vy*.35; }
        { const tc = CLASSES[t.cls || 'base']; if (tc && tc.thorns && b.owner && b.owner !== t && b.owner.hp > 0 && !b.owner.sides && brem > 0){ hurt(b.owner, brem*tc.thorns, t); ring(b.owner.x, b.owner.y, '#ffd84a', 24, 2); } }
        if (b.pierce > 0){ b.pierce--; (b.hits = b.hits || new Set()).add(t); } else b.life = 0;
        if (t.hp <= 0) killTank(t, b.owner);
        if (b.life <= 0) break;
      }
    }
    if (run.td && b.life > 0) tdBulletHit(b);
  }
  // explosiones de misiles al terminar su vida
  for (const b of bullets) if (b.life <= 0 && b.kind === 'missile' && !b.boomed && !b.noBoom){ b.boomed = true; explodeAt(b.x, b.y, b.aoe, b.dmg*.8, b.owner, '#ffb347'); }
}
function powerStep(){
  for (const t of [player, ...enemies, ...bosses, ...shapes]){
    if (t.dead) continue;
    if (t.burn > 0){
      t.burn--;
      if (t.burn % 12 === 0 && !(t.shield > 0)){ if (t.sides){ t.hp -= 2.2; t.last = t.burnBy; } else { const dmg = (t.maxHp || 100) * (t.boss ? .004 : .02); const rem = absorb(t, dmg); t.hp -= rem; t.hit = 3; if (t === player && rem > 0) hurtFlash = Math.max(hurtFlash, .25); if (t.hp <= 0){ killTank(t, t.burnBy); continue; } } }
      if (particles.length < MAX_PARTICLES && Math.random() < .5) particles.push({x: t.x + rand(-t.r, t.r)*.6, y: t.y + rand(-t.r, t.r)*.6, vx: rand(-.4, .4), vy: rand(-1.2, -.3), life: .5, color: Math.random() < .5 ? '#ff8a3c' : '#ffd84a'});
    }
    if (t.marked > 0) t.marked--; if (t.frozen > 0) t.frozen--; if (t.chillT > 0 && --t.chillT <= 0) t.chill = 0;
    if (t.sides || t.boss) continue;
    const c = CLASSES[t.cls || 'base'];
    if (c && c.cloak){ t.quiet = (t.quiet || 0) + 1; t.cloaked = t.quiet > 80; } else t.cloaked = false;
  }
}
function droneStep(){
  for (const d of drones){
    const o = d.owner, alive = o === player ? !player.dead : (o.boss ? bosses.includes(o) : enemies.includes(o));
    if (!alive) d.hp = 0;
    if (d.hp <= 0) continue;
    d.cd--; d.think--;
    const fr = o.frenzy > 0 ? 1.6 : 1;
    let tx, ty, aggressive = false;
    if (d.kind === 'guard'){
      const mine = drones.filter(x => x.owner === o && x.kind === 'guard'), idx = mine.indexOf(d), n = mine.length || 1;
      const ring = d.rings > 1 ? (idx % 2) : 0, cnt = d.rings > 1 ? Math.ceil(n/2) : n, k = d.rings > 1 ? (idx >> 1) : idx;
      const a = (state === 'play' ? (o.time || 0) : 0) * (ring ? -.03 : .04) + performance.now()*0 + k / cnt * PI2b + (d.ph*0) + (ring ? .4 : 0);
      const orR = d.orbit + ring * 46 + o.r;
      d.ang = (d.ang === undefined ? d.ph : d.ang) + (ring ? -.035 : .045) * fr;
      const ang = d.ang + k / cnt * PI2b * 0 + (idx / n) * PI2b;
      tx = o.x + Math.cos(ang) * (d.orbit + ring*46); ty = o.y + Math.sin(ang) * (d.orbit + ring*46);
      d.x += (tx - d.x) * .25; d.y += (ty - d.y) * .25; d.vx = (tx - d.x); d.vy = (ty - d.y);
    } else {
      if (d.think <= 0){ d.think = 14; let best = null, bd = d.kind === 'dive' ? 620 : 380; for (const t of allTargets(o)){ if (t.hp <= 0 || t.dead) continue; const dd = Math.hypot(t.x-d.x, t.y-d.y); if (dd < bd && Math.hypot(t.x-o.x, t.y-o.y) < 760){ bd = dd; best = t; } } d.tgt = best; }
      if (d.tgt && d.tgt.hp > 0){ tx = d.tgt.x; ty = d.tgt.y; aggressive = true; }
      else if (o.aim && o.aim.active){ tx = o.aim.x + Math.cos(d.ph + performance.now()/400)*40; ty = o.aim.y + Math.sin(d.ph + performance.now()/400)*40; }
      else { const a = d.ph + performance.now()/900; tx = o.x + Math.cos(a)*(70 + o.r); ty = o.y + Math.sin(a)*(70 + o.r); }
      const dx = tx-d.x, dy = ty-d.y, dist = Math.hypot(dx,dy) || 1, sp = d.spd * fr;
      d.vx += dx/dist * .55 * fr; d.vy += dy/dist * .55 * fr; d.vx *= .93; d.vy *= .93;
      const v = Math.hypot(d.vx, d.vy); if (v > sp){ d.vx *= sp/v; d.vy *= sp/v; }
      d.x += d.vx; d.y += d.vy;
    }
    for (const t of allTargets(o)){
      if (t.hp <= 0 || t.dead) continue;
      if (Math.hypot(t.x-d.x, t.y-d.y) < d.r + (t.r || 0)){
        if (d.cd <= 0){ hurt(t, d.dmg * fr, o); d.cd = d.kind === 'dive' ? 40 : 22; sfx('hit', .35); if (!t.sides) d.hp -= 2; else d.hp -= .5; if (d.kind === 'dive'){ d.vx *= -.6; d.vy *= -.6; } }
      }
    }
  }
  for (let i = drones.length-1; i >= 0; i--) if (drones[i].hp <= 0){ boom(drones[i].x, drones[i].y, drones[i].color, 6); drones.splice(i,1); }
}
const BOSS_DEFS = {
  coloso:    {name:'COLOSO',    sub:'Anillos y salvas', r:95, hp:2600, color:'#ff3b6b', reward:1800},
  abismo:    {name:'ABISMO',    sub:'Singularidades y misiles', r:80, hp:3000, color:'#8a5cff', reward:2400},
  matriarca: {name:'MATRIARCA', sub:'Enjambres sin fin', r:85, hp:2400, color:'#ffb020', reward:2300},
  espectro:  {name:'ESPECTRO',  sub:'Salta y rebota', r:70, hp:2200, color:'#6dfcff', reward:2300},
  faro:      {name:'FARO',      sub:'Rayos que barren el mapa', r:78, hp:3200, color:'#fff2a8', reward:2500},
};
let lastBoss = null, bossWarnName = '', bossWarnSub = '';
function spawnBoss(kind){
  if (!kind){ const ks = Object.keys(BOSS_DEFS).filter(k => k !== lastBoss); kind = ks[(Math.random()*ks.length)|0]; }
  lastBoss = kind;
  const D = BOSS_DEFS[kind], a = rand(0, PI2), mult = 1 + Math.min(40, player.level) * .05, hp = Math.round(D.hp * mult * DIFFS[diffId].boss);
  bosses.push({boss:true, kind, name:D.name, reward:D.reward, x: Math.max(300, Math.min(WORLD-300, WORLD/2 + Math.cos(a)*900)), y: Math.max(300, Math.min(WORLD-300, WORLD/2 + Math.sin(a)*900)),
    vx:0, vy:0, r:D.r, hp, maxHp:hp, rot:0, t:0, color:D.color, level:30, score:0, angle:0, beams:[], ghosts:[], warn:0, warnPos:null, aim:{x:0,y:0,active:false}, frenzy:0});
  bossWarn = 260; bossWarnName = D.name; bossWarnSub = D.sub; sfx('boss'); addShake(14);
}
function bossFire(B, ang, sp, dmg, extra){
  const b = Object.assign({x:B.x+Math.cos(ang)*B.r, y:B.y+Math.sin(ang)*B.r, vx:Math.cos(ang)*sp, vy:Math.sin(ang)*sp, life:170, r:12, dmg, owner:B, col:B.color, pierce:0, age:0}, extra || {});
  bullets.push(b); return b;
}
function distToRay(px, py, ox, oy, ang, L){
  const dx = px-ox, dy = py-oy, c = Math.cos(ang), s2 = Math.sin(ang), proj = Math.max(0, Math.min(L, dx*c + dy*s2));
  return Math.abs(-dx*s2 + dy*c) + (dx*c + dy*s2 < 0 ? 9999 : 0);
}
function bossStep(B){
  B.t++; B.rot += 0.008;
  let tgt = null, bd = 1e9;
  for (const t of [player, ...enemies]){ if (t.dead) continue; const d = Math.hypot(t.x-B.x, t.y-B.y); if (d < bd){ bd = d; tgt = t; } }
  if (!tgt){ B.aim.active = false; return; }
  const dx = tgt.x-B.x, dy = tgt.y-B.y, d = Math.hypot(dx,dy) || 1, ang0 = Math.atan2(dy, dx);
  const enraged = B.hp < B.maxHp*0.5;
  B.aim.x = tgt.x; B.aim.y = tgt.y; B.aim.active = true;
  const move = (near, far, acc) => { if (d > far){ B.vx += dx/d*acc; B.vy += dy/d*acc; } else if (d < near){ B.vx -= dx/d*acc; B.vy -= dy/d*acc; } B.vx *= .96; B.vy *= .96; B.x = Math.max(B.r, Math.min(WORLD-B.r, B.x+B.vx)); B.y = Math.max(B.r, Math.min(WORLD-B.r, B.y+B.vy)); };
  switch (B.kind){
    case 'coloso': {
      move(0, 380, .06);
      if (B.t % (enraged ? 28 : 42) === 0){ const n = 10; for (let i=0;i<n;i++) bossFire(B, B.rot*6 + i/n*PI2, 4.2, 9); }
      if (B.t % 150 === 0){ for (let i=-2;i<=2;i++) bossFire(B, ang0 + i*0.16, 7.5, 14); }
      break; }
    case 'abismo': {
      move(320, 520, .05);
      if (B.t % (enraged ? 80 : 120) === 0){ for (const sgn of [-1, 1]) fireMissile(B, B.x + Math.cos(ang0 + sgn*1.4)*B.r, B.y + Math.sin(ang0 + sgn*1.4)*B.r, ang0 + sgn*.9, {turn:.045, spd:5.6, life:210, aoe:75}, 15, 11); sfx('missile', .8); }
      if (B.t % (enraged ? 190 : 290) === 0){
        const n = enraged ? 2 : 1;
        for (let i = 0; i < n; i++){ const wx = tgt.x + rand(-90, 90) + (tgt.vx||0)*30, wy = tgt.y + rand(-90, 90) + (tgt.vy||0)*30;
          bullets.push({x:wx, y:wy, vx:0, vy:0, kind:'well', R:230, life:230, pull:.55, noHit:true, dmg:12, owner:B, col:'#8a5cff', pierce:0, age:0, r:10, spinA:0, spin:enraged?1:0}); }
        sfx('well'); ring(tgt.x, tgt.y, '#8a5cff', 230, 4);
      }
      if (B.t % 200 === 100){ const n = 8; for (let i=0;i<n;i++) bossFire(B, B.rot*4 + i/n*PI2, 3.6, 9, {r:10}); }
      break; }
    case 'matriarca': {
      move(420, 700, .05);
      const mine = drones.reduce((n, x) => n + (x.owner === B ? 1 : 0), 0), cap = enraged ? 22 : 12;
      if (B.t % (enraged ? 40 : 70) === 0 && mine < cap){ const a = rand(0, PI2);
        drones.push({owner:B, kind:'swarm', x:B.x + Math.cos(a)*B.r, y:B.y + Math.sin(a)*B.r, vx:Math.cos(a)*4, vy:Math.sin(a)*4, hp:14, maxHp:14, r:8, dmg:6, spd:enraged ? 6.2 : 5.2, orbit:0, rings:1, cd:0, ph:rand(0,PI2), color:B.color, tgt:null, think:0}); sfx('drone', .6); }
      if (B.t % 170 === 0){ const n = 6; for (let i=0;i<n;i++) bossFire(B, ang0 + (i-(n-1)/2)*.3, 4.4, 10, {r:10}); }
      break; }
    case 'espectro': {
      move(250, 420, .045);
      if (B.warn > 0){ B.warn--; if (B.warn === 0 && B.warnPos){
          B.ghosts.push({x:B.x, y:B.y, life:1}); ring(B.x, B.y, B.color, 100, 5);
          B.x = B.warnPos.x; B.y = B.warnPos.y; B.vx = B.vy = 0; B.warnPos = null; ring(B.x, B.y, '#fff', 160, 8); sfx('abil'); addShake(8);
          const n = enraged ? 16 : 12; for (let i=0;i<n;i++) bossFire(B, i/n*PI2 + rand(-.05,.05), 5.2, 11, {bounce:2, growth:1, prism:1, life:230, r:11});
          const ang1 = Math.atan2(tgt.y-B.y, tgt.x-B.x); for (let i=-1;i<=1;i++) bossFire(B, ang1 + i*.14, 8, 13, {bounce:2, growth:1.1, prism:1, life:200, r:9}); } }
      else if (B.t % (enraged ? 150 : 210) === 0){
        const a = rand(0, PI2), dd = rand(280, 360);
        B.warnPos = {x: Math.max(120, Math.min(WORLD-120, tgt.x + Math.cos(a)*dd)), y: Math.max(120, Math.min(WORLD-120, tgt.y + Math.sin(a)*dd))}; B.warn = 45; sfx('zap', .8);
      }
      if (B.t % 70 === 35) bossFire(B, ang0, 7, 12, {bounce:3, growth:1.15, prism:1, life:220, r:10});
      for (const g of B.ghosts) g.life -= .03; B.ghosts = B.ghosts.filter(g => g.life > 0);
      break; }
    case 'faro': {
      move(0, 300, .045);
      B.rot += .004;
      if (B.t % (enraged ? 230 : 300) === 0){
        const n = enraged ? 4 : 3, sweep = (Math.random() < .5 ? -1 : 1) * (enraged ? .011 : .008);
        for (let i = 0; i < n; i++) B.beams.push({ang: ang0 + i/n*PI2, t:0, warn:75, dur:70, w: sweep, hitCd:0});
      }
      for (const bm of B.beams){
        bm.t++; if (bm.t === bm.warn){ sfx('boom', .6); addShake(6); }
        if (bm.t > bm.warn){ bm.ang += bm.w; bm.hitCd--;
          if (bm.hitCd <= 0){ bm.hitCd = 9; for (const t of [player, ...enemies]){ if (t.dead) continue; if (distToRay(t.x, t.y, B.x, B.y, bm.ang, 1800) < 28 + t.r) hurt(t, 15, B); } }
          for (const dr of drones){ if (dr.owner !== B && distToRay(dr.x, dr.y, B.x, B.y, bm.ang, 1800) < 28 + dr.r) dr.hp -= 6; } }
      }
      B.beams = B.beams.filter(bm => bm.t < bm.warn + bm.dur);
      if (B.t % 95 === 0 && !B.beams.some(bm => bm.t > bm.warn)){ for (let i=-1;i<=1;i++) bossFire(B, ang0 + i*.22, 7, 12, {r:10}); }
      break; }
  }
}
function killBoss(B, killer){
  feed((killer && killer.name ? killer.name : 'Alguien') + ' derrotó a ' + B.name, killer === player);
  sfx('boom', 1.4); sfx('level'); addShake(24); ring(B.x, B.y, '#ffd84a', 300, 10); ring(B.x, B.y, B.color, 200, 8);
  for (let i = 0; i < 7; i++) dropPickup(B.x, B.y);
  if (killer === player && run.mode !== 'lab'){ player.points += 2; floatText(B.x, B.y - 120, 'BOTÍN: +2 puntos de mejora', '#7dff9a', 18); for (let i = 0; i < 12; i++) particles.length < MAX_PARTICLES && particles.push({x: B.x, y: B.y, vx: rand(-6, 6), vy: rand(-6, 6), life: 1.2, color: '#ffd84a'}); }
  boom(B.x, B.y, B.color, 80); boom(B.x, B.y, '#ffd84a', 50); wreck(B.x, B.y, B.color, 40, B.r*.22, 1.5); if (killer === player) fxBurst(B.x, B.y, B.color);
  if (killer && killer.xp !== undefined) gainXp(killer, B.reward || 1800);
  if (killer === player){ run.bossKills = (run.bossKills || 0) + 1; if (run.mode !== 'tutorial'){ bump('bosses'); dstat('bosses'); } unlock('jefe'); player.kills++; floatText(B.x, B.y - 80, '¡' + B.name + ' DERROTADO!', '#ffd84a', 24); }
  bosses.splice(bosses.indexOf(B), 1); bossTimer = 60*45; if (run.mode === 'jefes'){ run.bossesDone++; run.bossCd = 60*10; }
}
function stepFx(){
  shake *= .88; if (shake < .1) shake = 0; hurtFlash *= .92;
  for (const r of rings){ r.r += (r.max - r.r) * .14; r.life = (r.life ?? 1) - .04; }
  for (let i = rings.length-1; i >= 0; i--) if (rings[i].life <= 0) rings.splice(i,1);
  for (const t of texts){ t.y -= .7; t.life -= .02; }
  for (let i = texts.length-1; i >= 0; i--) if (texts[i].life <= 0) texts.splice(i,1);
  for (const f of flashes) f.life -= .25;
  for (let i = flashes.length-1; i >= 0; i--) if (flashes[i].life <= 0) flashes.splice(i,1);
}
// ---------- Eventos aleatorios ----------
const EVENTS = {
  meteoros: {name:'LLUVIA DE METEORITOS', sub:'¡Huye de los círculos rojos!', dur:60*28, col:'#ff7a45'},
  oro:      {name:'FIEBRE DEL ORO', sub:'Formas doradas: mucha XP', dur:60*30, col:'#ffd84a'},
  niebla:   {name:'NIEBLA ESPESA', sub:'Visibilidad muy reducida', dur:60*32, col:'#b4bfd6'},
  marea:    {name:'MAREA KAMIKAZE', sub:'¡Una oleada se acerca!', dur:60*24, col:'#ff4fd8'},
  minas:    {name:'MINAS EN CADENA', sub:'¡Una mina detona a sus vecinas!', dur:60*40, col:'#ff4fd8'},
  agujero:  {name:'AGUJERO NEGRO', sub:'Aléjate del centro: te absorbe', dur:60*34, col:'#9d6bff'},
  mercader: {name:'MERCADER ESTELAR', sub:'Acércate a la nave dorada: regalo', dur:60*45, col:'#ffd84a'},
  colapso:  {name:'COLAPSO', sub:'Quédate dentro de la zona segura', dur:60*46, col:'#ff3b6b'},
};
// ---- v30: modo Oleadas ----
const waveLeft = () => enemies.length + bosses.length + shapes.filter(s => s.crasher).length;
function startWave(){
  const w = ++run.wave; run.wmax = w; run.wtotal = 0; run.wstate = 'fight';
  const boss = w % 5 === 0, nb = Math.min(10, 2 + Math.floor(w*.7)), nc = Math.min(40, 4 + w*3);
  if (boss) spawnBoss(JEFES_ORDER[(w/5 - 1) % JEFES_ORDER.length]); else for (let i = 0; i < nb; i++){ spawnEnemy(); const e = enemies[enemies.length-1]; const k = 1 + Math.min(.9, w*.045); e.maxHp = Math.round(e.maxHp*k); e.hp = e.maxHp; }
  spawnWave(boss ? Math.round(nc*.5) : nc);
  run.wtotal = waveLeft();
  bossWarn = 170; bossWarnName = (boss ? '¡JEFE! ' : '') + 'OLEADA ' + w; bossWarnSub = boss ? 'Un jefe lidera esta ola' : nb + ' rivales y ' + nc + ' cazas enemigos'; sfx('boss'); addShake(6);
  if (w >= 10) unlock('oleada10');
}
function waveStep(){
  if (player.dead){ if (!run.endAt) run.endAt = 90; else if (--run.endAt <= 0) finishRun(false); return; }
  if (run.wstate === 'fight'){
    if (waveLeft() === 0){
      run.wstate = 'rest'; run.wcd = 60*7; const bonus = run.wave*150; player.score += bonus; gainXp(player, 60 + run.wave*40); dstat('waves');
      floatText(player.x, player.y - 70, 'OLEADA ' + run.wave + ' SUPERADA  +' + bonus, '#4ff0a8', 20); sfx('level'); ring(player.x, player.y, '#4ff0a8', 240, 7);
      player.hp = Math.min(player.maxHp, player.hp + player.maxHp*.6); for (let i = 0; i < 3; i++) dropPickup(player.x + rand(-80, 80), player.y + rand(-80, 80));
    }
  } else if (--run.wcd <= 0) startWave();
}
const REVIVE_KEEP = .5; // fracción del nivel que conservas al reaparecer en Equipos
function teamStep(){
  const T = run.tk, tg = run.tkTarget;
  if (player.dead){
    if (!run.rez) run.rez = 240; else if (--run.rez <= 0){
      const p = freeNear(teamBase('a').x, teamBase('a').y, 40); { const L2 = Math.max(run.lv0 || 1, Math.round(player.level*REVIVE_KEEP)); player.cls = 'base'; player.level = L2; player.xp = 0; player.points = Math.min(UP_TOTAL, L2 - 1); player.up = {regen:0,maxHp:0,bdmg:0,bspd:0,reload:0,move:0,mast:0}; player.r = 26 + Math.min(14, L2*0.4); player.maxHp = derived(player).maxHp; }
      Object.assign(player, {dead: false, hp: player.maxHp, es: undefined, esT: 0, shield: 260, x: p.x, y: p.y, vx: 0, vy: 0, abilCd: 0}); run.rez = 0;
      ring(p.x, p.y, TEAM_COL.a, 200, 8); sfx('level', .8);
    }
  }
  if (T.a >= tg) finishRun(true); else if (T.b >= tg) finishRun(false);
}
function modeStep(){
  if (run.over || state !== 'play') return;
  run.t++;
  const m = run.mode; if (m === 'infinito') return;
  if (m === 'tutorial'){ tutStep(); return; }
  if (m === 'lab'){ labStep(); return; }
  if (m === 'equipos'){ teamStep(); return; }
  if (m === 'td' || m === 'tdc'){ tdStep(); return; }
  if (player.dead){ if (!run.endAt) run.endAt = 90; else if (--run.endAt <= 0) finishRun(false); return; }
  if (m === 'oleadas'){ waveStep(); return; }
  if (m === 'reloj'){ if (run.t >= MODES.reloj.dur) finishRun(true); }
  else if (m === 'jefes'){
    if (!bosses.length){ if (run.bossesDone >= JEFES_ORDER.length){ finishRun(true); return; } if (--run.bossCd <= 0) spawnBoss(JEFES_ORDER[run.bossesDone]); }
  } else if (m === 'ultimo'){
    const Z = run.zone, k = Math.max(0, Math.min(1, (run.t - 60*25) / (60*210)));
    Z.R = Z.R0 + (Z.Rend - Z.R0) * k;
    for (const t of [player, ...enemies]){
      if (t.dead) continue; const dx = Z.cx - t.x, dy = Z.cy - t.y, d = Math.hypot(dx, dy) || 1;
      if (t !== player && d > Z.R*.85){ const f = d > Z.R ? .9 : .35; t.vx += dx/d*f; t.vy += dy/d*f; }
      if (d > Z.R && !(t.shield > 0)){ t.hp -= .55 * (1 + Math.max(0, run.t - 60*235)/600); if (t === player){ hurtFlash = Math.max(hurtFlash, .4); if (run.t % 20 === 0) sfx('hurt', .5); } if (t.hp <= 0) killTank(t, null); }
    }
    if (!enemies.length && !player.dead) finishRun(true);
  }
}
const TUT = [
  {t: () => touchMode ? 'Mueve el joystick izquierdo para desplazarte' : 'Muévete con W A S D', done: () => run.moved > 500, p: () => [Math.min(500, Math.round(run.moved)), 500]},
  {t: () => touchMode ? 'Usa el joystick derecho para apuntar y disparar' : 'Apunta con el ratón y mantén el clic para disparar', done: () => (run.shots || 0) >= 10, p: () => [Math.min(10, run.shots || 0), 10]},
  {t: () => 'Destruye 3 objetos: dan XP para subir de nivel', done: () => (run.shapesKilled || 0) >= 3, p: () => [Math.min(3, run.shapesKilled || 0), 3]},
  {t: () => touchMode ? 'Toca una mejora del panel izquierdo' : 'Gasta un punto de mejora: pulsa 1-6', init: () => { if (player.points < 1) player.points = 1; }, done: () => (run.upg || 0) >= 1},
  {t: () => touchMode ? 'Nivel 4: toca una clase para evolucionar' : 'Nivel 4: elige una clase con Z X C V B G', init: () => { while (player.level < 4) gainXp(player, xpNeed(player.level)); }, done: () => player.cls !== 'base'},
  {t: () => touchMode ? 'Toca el botón de habilidad' : 'Usa tu habilidad especial con E', init: () => { player.abilCd = 0; }, done: () => (run.abil || 0) >= 1},
  {t: () => touchMode ? 'Toca ÁRBOL para ver todas las evoluciones' : 'Abre el árbol de evolución con T (ciérralo con T)', done: () => run.tree === 1 && state === 'play'},
];
function tutStep(){
  player.hp = player.maxHp; player.shield = Math.max(player.shield || 0, 5);
  run.moved += Math.hypot(player.vx, player.vy);
  const st = TUT[run.tutStep]; if (!st){ if (!run.over) finishRun(true); return; }
  if (!run.tutInit){ run.tutInit = 1; if (st.init) st.init(); }
  if (st.done()){ run.tutStep++; run.tutInit = 0; run.tutFlash = performance.now(); sfx('upgrade'); floatText(player.x, player.y - 70, '¡Bien!', '#7dff9a', 20); }
}
function fmtTime(ticks){ const s = Math.floor(ticks/60); return Math.floor(s/60) + ':' + String(s%60).padStart(2, '0'); }
function finishRun(win){
  if (run.over) return; run.over = true;
  const m = run.mode, pl = player, secs = run.t/60, D = DIFFS[diffId]; let stars = 0, title, sub, isNew = false;
  if (m === 'tutorial'){ stars = 3; title = '¡TUTORIAL COMPLETADO!'; sub = 'Ya sabes lo básico. ¡A por los récords!'; tutDone = true; try { localStorage.setItem('ns_tut', '1'); } catch(e){} unlock('tutorial'); }
  else if (m === 'reloj'){
    const sc = pl.score, th = [4000, 10000, 20000].map(v => v * D.xp);
    stars = sc >= th[2] ? 3 : sc >= th[1] ? 2 : sc >= th[0] ? 1 : 0; win = !pl.dead;
    title = win ? '¡TIEMPO!' : 'ELIMINADO'; sub = win ? 'Has resistido los 5 minutos' : 'Caíste antes de que acabara el tiempo';
    if (sc > (records.reloj || 0)){ records.reloj = sc; isNew = true; }
  } else if (m === 'equipos'){
    const d = run.tk.a - run.tk.b; win = run.tk.a >= run.tkTarget; stars = win ? 1 + (d >= 10 ? 1 : 0) + (pl.kills >= 8 ? 1 : 0) : 0;
    title = win ? '¡VICTORIA DEL EQUIPO AZUL!' : 'DERROTA'; sub = 'Azul ' + run.tk.a + ' · Rojo ' + run.tk.b + ' · tus bajas ' + pl.kills;
    if (win){ unlock('equipos'); if (!records.equipos || run.t < records.equipos){ records.equipos = run.t; isNew = true; } }
  } else if (m === 'td' || m === 'tdc'){
    const R = tdResult(win); win = R.stars > 0; stars = R.stars; isNew = R.isNew; title = R.title; sub = R.sub;
  } else if (m === 'oleadas'){
    const wv = Math.max(0, run.wave - (run.wstate === 'fight' ? 1 : 0)); win = wv >= 10; stars = wv >= 15 ? 3 : wv >= 10 ? 2 : wv >= 5 ? 1 : 0;
    title = wv >= 15 ? '¡LEYENDA!' : 'FIN DE LA RESISTENCIA'; sub = 'Oleadas superadas: ' + wv; run.wavesDone = wv;
    if (wv > (records.oleadas || 0)){ records.oleadas = wv; isNew = true; }
  } else if (m === 'jefes'){
    stars = win ? (secs < 420 ? 3 : secs < 600 ? 2 : 1) : 0; title = win ? '¡VICTORIA!' : 'DERROTA'; sub = win ? 'Los 5 jefes han caído' : 'Jefes derrotados: ' + run.bossesDone + ' de ' + JEFES_ORDER.length;
    if (win && (!records.jefes || run.t < records.jefes)){ records.jefes = run.t; isNew = true; }
  } else {
    const nb = botTarget(); stars = win ? 1 + (pl.kills >= nb*.4 ? 1 : 0) + (secs < 200 ? 1 : 0) : 0; title = win ? '¡ÚLTIMO EN PIE!' : 'ELIMINADO'; sub = win ? 'Eres el único superviviente' : 'Quedaban ' + enemies.length + ' rivales';
    if (win && (!records.ultimo || run.t < records.ultimo)){ records.ultimo = run.t; isNew = true; }
  }
  if (win){ if (m === 'jefes') unlock('jefes'); if (m === 'reloj') unlock('reloj'); if (m === 'ultimo') unlock('ultimo'); } if (stars >= 3) unlock('tres'); if (win && m !== 'tutorial'){ bump('wins'); dstat('wins'); if (diffId === 'dificil') unlock('dificil'); if (aiId === 'maestro') unlock('maestrowin'); }
  run.stars = stars; run.win = win; settle(); bump('games'); achCheck(); saveRecords(); run.result = {win, title, sub, stars, isNew, score: pl.score, kills: pl.kills, level: pl.level, time: run.t};
  state = 'end'; run.endT = performance.now(); sfx(win ? 'level' : 'boom'); if (win) ring(pl.x, pl.y, '#ffd84a', 260, 8);
}
let activeEvent = null, eventTimer = 60*28, lastEvent = null;
const meteors = [], scorches = [], mines = [];
function startEvent(kind){
  const E = EVENTS[kind]; lastEvent = kind;
  activeEvent = {kind, t:0, dur:E.dur, name:E.name, col:E.col};
  bossWarn = 200; bossWarnName = E.name; bossWarnSub = E.sub; sfx('boss'); addShake(8);
  if (kind === 'oro'){ for (let i = 0; i < 34; i++){ const p = freeSpot(30); shapes.push({sides:4, color:'#ffd700', hp:70, maxHp:70, score:140, r:24, x:p.x, y:p.y, rot:rand(0,6.28), vr:rand(-.02,.02), vx:rand(-.3,.3), vy:rand(-.3,.3), gold:true}); } }
  if (kind === 'marea') spawnWave(26);
  if (kind === 'minas'){ const cl = []; for (let c = 0; c < 4; c++){ const p = freeSpot(60); cl.push({x: Math.max(200, Math.min(WORLD-200, (c % 2 ? player.x : p.x) + rand(-500, 500))), y: Math.max(200, Math.min(WORLD-200, (c > 1 ? player.y : p.y) + rand(-500, 500)))}); }
    for (const c of cl) for (let i = 0; i < 9; i++){ const a = rand(0, PI2), d = rand(30, 190), x = Math.max(60, Math.min(WORLD-60, c.x + Math.cos(a)*d)), y = Math.max(60, Math.min(WORLD-60, c.y + Math.sin(a)*d)); if (!blockedAt(x, y, 24) && Math.hypot(x - player.x, y - player.y) > 160) mines.push({x, y, fuse: -1, t: rand(0, 6), owner: null}); } }
  if (kind === 'agujero'){ const a = rand(0, PI2), d = rand(550, 800); activeEvent.hx = Math.max(500, Math.min(WORLD-500, player.x + Math.cos(a)*d)); activeEvent.hy = Math.max(500, Math.min(WORLD-500, player.y + Math.sin(a)*d)); activeEvent.HR = Math.max(520, Math.min(760, WORLD*.2)); }
  if (kind === 'mercader'){ const a = rand(0, PI2), d = rand(600, 900); activeEvent.mx = Math.max(300, Math.min(WORLD-300, player.x + Math.cos(a)*d)); activeEvent.my = Math.max(300, Math.min(WORLD-300, player.y + Math.sin(a)*d)); if (blockedAt(activeEvent.mx, activeEvent.my, 50)){ const p = freeSpot(50); activeEvent.mx = p.x; activeEvent.my = p.y; } activeEvent.ma = rand(0, PI2); activeEvent.got = false; }
  if (kind === 'colapso'){ const c = activeEvent; c.cx = Math.max(700, Math.min(WORLD-700, player.x + rand(-250, 250))); c.cy = Math.max(700, Math.min(WORLD-700, player.y + rand(-250, 250))); c.R = collapseR0(); }
}
function spawnWave(n){
  for (let i = 0; i < n; i++){ const a = rand(0, PI2), dd = rand(650, 1100), x = Math.max(60, Math.min(WORLD-60, player.x + Math.cos(a)*dd)), y = Math.max(60, Math.min(WORLD-60, player.y + Math.sin(a)*dd));
    shapes.push({sides: 3, color: '#ff4fd8', hp: 30, maxHp: 30, score: 20, r: 15, x, y, rot: 0, vr: 0, vx: 0, vy: 0, crasher: true}); }
}
const collapseR0 = () => 1700 * Math.max(.75, Math.min(1.6, WORLD/3000));
function collapseR(ev){ const k = Math.min(1, ev.t / (ev.dur*.8)); return collapseR0() + (330 - collapseR0()) * k; }
function endEvent(){
  const ev = activeEvent; if (!ev) return;
  if (ev.kind === 'oro') for (let i = shapes.length-1; i >= 0; i--) if (shapes[i].gold){ boom(shapes[i].x, shapes[i].y, '#ffd700', 6); shapes.splice(i,1); }
  if (!player.dead){ unlock('evento'); for (let i = 0; i < 3; i++) dropPickup(player.x, player.y); floatText(player.x, player.y - 60, '¡Evento superado!', ev.col, 20); gainXp(player, 150); sfx('level'); }
  if (ev.kind === 'minas'){ for (const m of mines) boom(m.x, m.y, '#ff4fd8', 6); mines.length = 0; }
  if (ev.kind === 'agujero'){ ring(ev.hx, ev.hy, '#9d6bff', 320, 9); boom(ev.hx, ev.hy, '#9d6bff', 40); for (let i = 0; i < 4; i++) dropPickup(ev.hx, ev.hy); }
  activeEvent = null; eventTimer = 60 * rand(70, 105);
}
function mineStep(){
  for (const m of mines){
    m.t += .1;
    if (m.fuse < 0){
      for (const t of [player, ...enemies]){ if (!t.dead && Math.hypot(t.x - m.x, t.y - m.y) < t.r + 34){ m.fuse = 14; break; } }
      if (m.fuse < 0) for (const b of bullets){ if (b.life > 0 && Math.hypot(b.x - m.x, b.y - m.y) < 24){ m.fuse = 3; m.owner = b.owner; b.life = 0; break; } }
    } else if (--m.fuse === 0){ m.boom = true; }
  }
  for (let i = mines.length-1; i >= 0; i--){
    const m = mines[i]; if (!m.boom) continue; mines.splice(i, 1);
    explodeAt(m.x, m.y, 130, 38, m.owner || null, '#ff4fd8'); wreck(m.x, m.y, '#ff4fd8', 4, 6, 1.2);
    for (const o of mines) if (o.fuse < 0 && Math.hypot(o.x - m.x, o.y - m.y) < 150){ o.fuse = 8 + ((Math.random()*8)|0); o.owner = m.owner; }
    if (m.owner === player && !player.dead) gainXp(player, 12);
  }
}
function updateEvents(){
  if (run.mode === 'ultimo' || run.mode === 'jefes' || run.mode === 'tutorial' || run.mode === 'oleadas' || run.mode === 'lab' || run.mode === 'equipos' || run.td) return;
  if (!activeEvent){
    if (--eventTimer <= 0){
      const ks = Object.keys(EVENTS).filter(k => k !== lastEvent && !(k === 'colapso' && (bosses.length || run.mode === 'infinito')));
      startEvent(ks[(Math.random()*ks.length)|0]);
    }
  } else {
    const ev = activeEvent; ev.t++;
    if (ev.kind === 'meteoros' && ev.t % 34 === 0 && ev.t < ev.dur - 90){
      const near = Math.random() < .6, ox = near ? player.x + rand(-420, 420) : rand(100, WORLD-100), oy = near ? player.y + rand(-420, 420) : rand(100, WORLD-100);
      meteors.push({x: Math.max(60, Math.min(WORLD-60, ox)), y: Math.max(60, Math.min(WORLD-60, oy)), t:0, warn:72, R:100});
    }
    if (ev.kind === 'oro' && ev.t % 45 === 0 && shapes.filter(x => x.gold).length < 36){ const a = rand(0, PI2), dd = rand(300, 900), x = Math.max(60, Math.min(WORLD-60, player.x + Math.cos(a)*dd)), y = Math.max(60, Math.min(WORLD-60, player.y + Math.sin(a)*dd)); if (!blockedAt(x, y, 30)) shapes.push({sides:4, color:'#ffd700', hp:70, maxHp:70, score:140, r:24, x, y, rot:0, vr:.02, vx:rand(-.3,.3), vy:rand(-.3,.3), gold:true}); }
    if (ev.kind === 'agujero'){
      const R = ev.HR, grow = Math.min(1, ev.t/180) * Math.min(1, (ev.dur - ev.t)/120);
      for (const t of [player, ...enemies]){ if (t.dead) continue; const dx = ev.hx - t.x, dy = ev.hy - t.y, d = Math.hypot(dx, dy) || 1;
        if (d < R){ const f = (1 - d/R)*.55*grow; t.vx += dx/d*f; t.vy += dy/d*f; }
        if (d < 70*grow + t.r*.3 && !(t.shield > 0)){ t.hp -= 1.4; if (t === player){ hurtFlash = Math.max(hurtFlash, .5); if (ev.t % 15 === 0) sfx('hurt', .5); } if (t.hp <= 0) killTank(t, null); } }
      for (const s of shapes){ const dx = ev.hx - s.x, dy = ev.hy - s.y, d = Math.hypot(dx, dy) || 1; if (d < R){ s.x += dx/d*(1 - d/R)*2.2*grow; s.y += dy/d*(1 - d/R)*2.2*grow; } if (d < 60 && !s.crasher){ s.hp = 0; } }
      for (const b of bullets){ const dx = ev.hx - b.x, dy = ev.hy - b.y, d = Math.hypot(dx, dy) || 1; if (d < 60) b.life = 0; else if (d < R){ b.vx += dx/d*(1 - d/R)*.5*grow; b.vy += dy/d*(1 - d/R)*.5*grow; } }
    }
    if (ev.kind === 'mercader' && !ev.got){
      ev.ma += .004; ev.mx += Math.cos(ev.ma)*.35; ev.my += Math.sin(ev.ma)*.35;
      if (!player.dead && Math.hypot(player.x - ev.mx, player.y - ev.my) < 90){ ev.got = true; ev.dur = Math.min(ev.dur, ev.t + 90);
        const k = (Math.random()*3)|0; sfx('level'); ring(ev.mx, ev.my, '#ffd84a', 260, 8);
        if (k === 0){ player.points += 4; floatText(player.x, player.y - 70, 'Regalo: +4 puntos de mejora', '#ffd84a', 20); }
        else if (k === 1){ player.hp = player.maxHp; player.shield = Math.max(player.shield || 0, 600); floatText(player.x, player.y - 70, 'Regalo: reparación y escudo', '#7dff9a', 20); }
        else { gainXp(player, 400 + player.level*25); floatText(player.x, player.y - 70, 'Regalo: ¡mucha XP!', '#b58bff', 20); }
        for (let i = 0; i < 2; i++) dropPickup(player.x, player.y); } }
    if (ev.kind === 'marea' && ev.t === Math.floor(ev.dur*.5)){ spawnWave(18); sfx('boss', .7); }
    if (ev.kind === 'colapso'){
      ev.R = collapseR(ev);
      for (const t of [player, ...enemies]){ if (t.dead) continue; if (Math.hypot(t.x-ev.cx, t.y-ev.cy) > ev.R){ if (!(t.shield > 0)){ t.hp -= .55; t.hit = t.hit || 0; if (t === player){ hurtFlash = Math.max(hurtFlash, .45); if (ev.t % 20 === 0) sfx('hurt', .5); } if (t.hp <= 0) killTank(t, null); } } }
    }
    if (ev.t >= ev.dur) endEvent();
  }
  mineStep();
  for (const m of meteors){
    m.t++;
    if (m.t === m.warn){ explodeAt(m.x, m.y, m.R, 45, null, '#ff7a45'); addShake(Math.max(0, 12 - Math.hypot(m.x-player.x, m.y-player.y)/60)); scorches.push({x:m.x, y:m.y, r:m.R*.7, life:1}); boom(m.x, m.y, '#ffb347', 18); sfx('boom', .8); }
  }
  for (let i = meteors.length-1; i >= 0; i--) if (meteors[i].t > meteors[i].warn + 2) meteors.splice(i,1);
  for (const sc of scorches) sc.life -= .004;
  for (let i = scorches.length-1; i >= 0; i--) if (scorches[i].life <= 0) scorches.splice(i,1);
}
let crashTimer = 200;
function spawnCrasher(){
  const a = rand(0, PI2), dd = rand(650, 900);
  const x = Math.max(60, Math.min(WORLD-60, player.x + Math.cos(a)*dd)), y = Math.max(60, Math.min(WORLD-60, player.y + Math.sin(a)*dd));
  shapes.push({sides: 3, color: '#ff4fd8', hp: 30, maxHp: 30, score: 20, r: 15, x, y, rot: 0, vr: 0, vx: 0, vy: 0, crasher: true});
}
function update(){
  if (NET.mode === 'client'){ NET.clientUpdate(); return; }
  player.color = paintCol(player.cls);
  if (state !== 'play') return;
  _targetCache.clear();
  stepFx();
  if (!player.dead){ player.time++; if (player.time % 60 === 0) secTick(); if (player.shield > 0) player.shield--; if (player.rapid > 0) player.rapid--; if (player.xpBoost > 0) player.xpBoost--; }
  if (--crashTimer <= 0){ crashTimer = Math.max(60, (260 - player.level*6) / DIFFS[diffId].crash); const n = shapes.filter(s => s.crasher).length; if (!player.dead && run.mode !== 'ultimo' && run.mode !== 'oleadas' && run.mode !== 'lab' && run.mode !== 'equipos' && !run.td && run.mode !== 'tutorial' && player.level >= 2 && n < Math.min(14, 3 + player.level*.7)) spawnCrasher(); }
  updateEvents(); shieldStep(); for (const t of [player, ...enemies]) if (!t.dead && !t.dummy){ turretStep(t); boltStep(t); }
  powerStep();
  trailStep();
  for (let i = enemyRespawns.length-1; i >= 0; i--){ if (--enemyRespawns[i] <= 0){ enemyRespawns.splice(i,1); if (enemies.length < botTarget()) spawnEnemy(); } }
  if (lavas.length){
    for (const t of [player, ...enemies]){
      if (t.dead) continue;
      for (const l of lavas){ if (Math.hypot(t.x-l.x, t.y-l.y) < l.r*.95 + t.r*.2){
        if (!(t.shield > 0)){ t.hp -= .3; if (t === player){ hurtFlash = Math.max(hurtFlash, .3); if (Math.random() < .08) sfx('hurt', .4); } if (Math.random() < .25 && particles.length < MAX_PARTICLES) particles.push({x:t.x+rand(-10,10), y:t.y+rand(-10,10), vx:rand(-.5,.5), vy:rand(-1.5,-.5), life:.7, color:'#ff9a3c'}); if (t.hp <= 0){ killTank(t, null); break; } }
        break; } }
    }
  }
  for (const p of pickups){
    p.life--; p.t += .08;
    if (!player.dead){
      const dd = Math.hypot(player.x-p.x, player.y-p.y);
      if (dd < 150){ p.x += (player.x-p.x)*.06; p.y += (player.y-p.y)*.06; }
      if (dd < player.r + 18){ collectPickup(p); p.life = 0; }
    }
  }
  for (const p of pickups){ if (p.life <= 0) continue; for (const e of enemies){ if (AIS[e.ai || aiId].pick > 0 && !e.dead && Math.hypot(e.x - p.x, e.y - p.y) < e.r + 18){ botCollect(e, p); p.life = 0; break; } } }
  for (let i = pickups.length-1; i >= 0; i--) if (pickups[i].life <= 0) pickups.splice(i,1);
  if (!bosses.length && (run.mode === 'infinito' || run.mode === 'reloj') && --bossTimer <= 0) spawnBoss();
  for (const B of bosses) bossStep(B);
  if (bossWarn > 0) bossWarn--;
  modeStep(); callStep();
  navBudget = 2;
  if (player.dead){ for (const e of enemies) aiStep(e); stepBullets(); droneStep(); sweepFx(); return; }
  let ax = (kd('right')||keys['arrowright']?1:0) - (kd('left')||keys['arrowleft']?1:0);
  let ay = (kd('down')||keys['arrowdown']?1:0) - (kd('up')||keys['arrowup']?1:0);
  let len = Math.hypot(ax, ay) || 1, power = 1;
  if (pad.on && (pad.lx || pad.ly) && !ax && !ay){ ax = pad.lx; ay = pad.ly; len = Math.hypot(ax, ay) || 1; power = Math.min(1, len); }
  if (moveStick.id !== null){ const v = stickVec(moveStick); if (v.m > .12){ ax = v.x; ay = v.y; len = Math.hypot(ax, ay) || 1; power = v.m; } }
  const _a = derived(player).acc * (player.frozen > 0 ? .06 : player.slow > 0 ? .45 : 1) * ((1 - MAP.friction) / .08); player.vx += ax/len * _a * power; player.vy += ay/len * _a * power;
  player.vx *= MAP.friction; player.vy *= MAP.friction;
  player.x = Math.max(player.r, Math.min(WORLD-player.r, player.x + player.vx));
  player.y = Math.max(player.r, Math.min(WORLD-player.r, player.y + player.vy));
  resolveObstacles(player);
  const cx = W/2, cy = H/2;
  let touchFire = false;
  if (aimStick.id !== null){ const v = stickVec(aimStick); if (v.m > .15){ player.angle = Math.atan2(v.y, v.x); touchFire = true; } }
  let padAim = false;
  if (aimStick.id === null && usePad()){ if (Math.hypot(pad.rx, pad.ry) > .3){ player.angle = Math.atan2(pad.ry, pad.rx); touchFire = true; } padAim = true; if (pad.fire) touchFire = true; }
  else if (aimStick.id === null && (!touchMode || mouse.down)) player.angle = Math.atan2(mouse.y - cy, mouse.x - cx);
  const pd = derived(player);
  player.maxHp = pd.maxHp; player.hp = Math.min(player.maxHp, player.hp + pd.regen);
  { const firing = mouse.down || kd('fire') || touchFire; const wx = player.x + (mouse.x - cx)/zoom, wy = player.y + (mouse.y - cy)/zoom;
    if ((aimStick.id !== null || padAim) && touchFire){ player.aim.x = player.x + Math.cos(player.angle)*420; player.aim.y = player.y + Math.sin(player.angle)*420; } else { player.aim.x = wx; player.aim.y = wy; }
    player.aim.active = firing; }
  if (mouse.down || kd('fire') || touchFire) shoot(player);
  if (player.abilCd > 0) player.abilCd--; if (player.frenzy > 0) player.frenzy--; if (player.slow > 0) player.slow--;
  player.cd--; player.recoil *= 0.85;
  for (const e of enemies) aiStep(e);
  stepBullets(); droneStep();
  for (const a of arcs) a.life -= a.dec || .14;
  for (let i = arcs.length-1; i >= 0; i--) if (arcs[i].life <= 0) arcs.splice(i,1);
  for (const s of shapes){
    if (s.crasher){
      let tg = null, bd2 = 750; for (const t of [player, ...enemies]){ if (t.dead) continue; const dd = Math.hypot(t.x-s.x, t.y-s.y); if (dd < bd2){ bd2 = dd; tg = t; } }
      if (tg){ const a = Math.atan2(tg.y-s.y, tg.x-s.x); s.vx += Math.cos(a)*.13; s.vy += Math.sin(a)*.13; s.rot = a; }
      s.vx *= .97; s.vy *= .97; const sp = Math.hypot(s.vx, s.vy); if (sp > 3.4){ s.vx *= 3.4/sp; s.vy *= 3.4/sp; }
      for (const t of [player, ...enemies]){
        if (t.dead || s.hp <= 0) continue;
        if (Math.hypot(t.x-s.x, t.y-s.y) < s.r + t.r){
          s.hp = 0; s.last = null; boom(s.x, s.y, s.color, 14);
          if (t.shield > 0){ ring(s.x, s.y, '#4fd8ff', 50, 3); continue; }
          t.hp -= 16; t.hit = 6;
          if (t === player){ hurtFlash = 1; sfx('hurt'); addShake(7); floatText(t.x, t.y - 40, '16', '#ff6b6b', 14); }
          if (t.hp <= 0) killTank(t, null);
        }
      }
    }
    if (!s.crasher){ s.vx *= .985; s.vy *= .985; const sp2 = Math.hypot(s.vx, s.vy); if (sp2 > 3){ s.vx *= 3/sp2; s.vy *= 3/sp2; } }
    s.x += s.vx; s.y += s.vy; s.rot += s.vr; if (rocks.length || walls.length) resolveObstacles(s);
    if (s.x < 30 || s.x > WORLD-30) s.vx *= -1;
    if (s.y < 30 || s.y > WORLD-30) s.vy *= -1;
    for (const b of bullets){
      if (b.life > 0 && !b.noHit && !(b.owner && b.owner.boss) && !(b.hits && b.hits.has(s)) && Math.abs(b.x - s.x) < s.r + b.r + 2 && Math.abs(b.y - s.y) < s.r + b.r + 2 && Math.hypot(b.x - s.x, b.y - s.y) < s.r + b.r){
        s.hp -= b.dmg; s.hit = 6; s.last = b.owner; if (b.kind !== 'flame') sfx('hit', .6); if (b.steal && b.owner && b.owner.hp > 0) b.owner.hp = Math.min(b.owner.maxHp || 100, b.owner.hp + b.dmg*b.steal); if (b.burn){ s.burn = 130; s.burnBy = b.owner; }
        if (b.chain) chainFrom(s, b);
        if (b.pierce > 0){ b.pierce--; (b.hits = b.hits || new Set()).add(s); } else b.life = 0;
        { const ms = Math.max(1, (s.maxHp || 30)/30); s.vx += b.vx * 0.04/(ms*ms); s.vy += b.vy * 0.04/(ms*ms); }
      }
    }
    if (s.hit) s.hit--;
    if (!s.crasher && Math.hypot(player.x - s.x, player.y - s.y) < s.r + player.r){
      const a = Math.atan2(s.y - player.y, s.x - player.x);
      { const ms = Math.max(1, (s.maxHp || 30)/30); s.vx += Math.cos(a)*.6/ms; s.vy += Math.sin(a)*.6/ms; }
      player.vx -= Math.cos(a)*.6; player.vy -= Math.sin(a)*.6;
      s.hp -= 0.4;
    }
  }
  for (let i = shapes.length-1; i >= 0; i--){
    if (shapes[i].hp <= 0){ const ds = shapes[i]; sfx('pop'); ring(ds.x, ds.y, ds.color, 40, 3); wreck(ds.x, ds.y, ds.crasher ? '#ff4f6a' : ds.color, ds.crasher ? 5 : 4, Math.max(4, ds.r*.3), .6); if (ds.last) gainXp(ds.last, ds.score); if (ds.last === player){ run.shapesKilled = (run.shapesKilled || 0) + 1; if (run.mode !== 'tutorial'){ bump('shapes'); dstat('shapes'); if (ds.gold) bump('gold'); achCheck(); } } boom(ds.x, ds.y, ds.color, 12); if (!ds.crasher && Math.random() < (ds.sides >= 5 ? .35 : .07)) dropPickup(ds.x, ds.y); shapes.splice(i,1); if (!ds.crasher && !ds.gold) spawnShape(); }
  }
  sweepFx();
}
function trailStep(){
  if ((player.time & 1) || particles.length > 280) return;
  for (const t of [player, ...enemies]){
    if (t.dead) continue; const sp = Math.hypot(t.vx || 0, t.vy || 0);
    if (sp > 3.4) particles.push({x: t.x - t.vx*1.5 + rand(-3, 3), y: t.y - t.vy*1.5 + rand(-3, 3), vx: -t.vx*.05, vy: -t.vy*.05, life: .55, color: engineCol(t) || t.color, s: Math.min(t.r*.38, 4 + sp*.35), trail: 1});
  }
}
function sweepFx(){
  for (let i = bullets.length-1; i >= 0; i--) if (bullets[i].life <= 0) bullets.splice(i,1);
  for (const p of particles){ p.x += p.vx; p.y += p.vy; p.life -= 0.03; }
  for (const d of debris){ d.x += d.vx; d.y += d.vy; d.vx *= .975; d.vy *= .975; d.rot += d.vr; d.life -= .016; if (d.life > .3 && particles.length < 240 && Math.random() < .18) particles.push({x: d.x, y: d.y, vx: rand(-.3, .3), vy: rand(-.3, .3), life: .5, color: '#ffa94d', s: 3}); }
  for (let i = debris.length - 1; i >= 0; i--) if (debris[i].life <= 0) debris.splice(i, 1);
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

// ---------- Utilidades de interfaz (v14) ----------
function rr(x, y, w, h, r){ r = Math.max(0, Math.min(r, w/2, h/2)); ctx.beginPath(); if (r < 3){ ctx.rect(x, y, w, h); return; }
  const a = Math.min(r*.9, 14), b = a*.38; ctx.moveTo(x + a, y); ctx.lineTo(x + w - b, y); ctx.lineTo(x + w, y + b); ctx.lineTo(x + w, y + h - a); ctx.lineTo(x + w - a, y + h); ctx.lineTo(x + b, y + h); ctx.lineTo(x, y + h - b); ctx.lineTo(x, y + a); ctx.closePath(); }
const UI = {text: '#eef2fa', dim: '#a0adc6', dimmer: '#76839d', gold: '#ffc83d', green: '#3ed16b', red: '#ff5a5f'};
function shade(c, k){ if (c[0] !== '#' || c.length !== 7) return c; const n = parseInt(c.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; if (k < 0){ const f = 1 + k; r *= f; g *= f; b *= f; } else { r += (255 - r)*k; g += (255 - g)*k; b += (255 - b)*k; } return 'rgb(' + (r|0) + ',' + (g|0) + ',' + (b|0) + ')'; }
function ink(c){ if (c[0] !== '#' || c.length !== 7) return '#fff'; const n = parseInt(c.slice(1), 16); return .299*(n >> 16) + .587*((n >> 8) & 255) + .114*(n & 255) > 165 ? '#1b1f2a' : '#fff'; }
let uiPress = false; addEventListener('mousedown', () => uiPress = true); addEventListener('mouseup', () => uiPress = false);
let _scanPat = null;
function scanPat(){ if (_scanPat) return _scanPat; const c = document.createElement('canvas'); c.width = 4; c.height = 4; const g = c.getContext('2d'); g.fillStyle = 'rgba(120,205,255,.05)'; g.fillRect(0, 0, 4, 1); return _scanPat = ctx.createPattern(c, 'repeat'); }
function panel(x, y, w, h, r = 10, edge){
  const ac = edge || 'rgba(64,200,255,.6)';
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 6; rr(x, y, w, h, r); ctx.fillStyle = 'rgba(5,10,26,.88)'; ctx.fill(); ctx.restore();
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(26,52,96,.6)'); g.addColorStop(.4, 'rgba(10,22,50,.35)'); g.addColorStop(1, 'rgba(3,7,20,.55)'); rr(x, y, w, h, r); ctx.fillStyle = g; ctx.fill();
  ctx.save(); rr(x, y, w, h, r); ctx.clip(); ctx.fillStyle = scanPat(); ctx.fillRect(x, y, w, h);
  const th = Math.min(h, 46), tg = ctx.createLinearGradient(0, y, 0, y + th); tg.addColorStop(0, 'rgba(130,225,255,.16)'); tg.addColorStop(1, 'rgba(130,225,255,0)'); ctx.fillStyle = tg; ctx.fillRect(x, y, w, th); ctx.restore();
  rr(x, y, w, h, r); ctx.lineWidth = 1.5; ctx.strokeStyle = ac; ctx.stroke();
  if (w > 40 && h > 28){ const a = Math.min(r*.9, 14), L = Math.min(22, w*.2, h*.4); ctx.save(); ctx.lineWidth = 3; ctx.lineCap = 'butt'; ctx.strokeStyle = ac; ctx.shadowColor = ac; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.moveTo(x + 1.5, y + a + L); ctx.lineTo(x + 1.5, y + a); ctx.lineTo(x + a, y + 1.5); ctx.lineTo(x + a + L, y + 1.5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + w - 1.5, y + h - a - L); ctx.lineTo(x + w - 1.5, y + h - a); ctx.lineTo(x + w - a, y + h - 1.5); ctx.lineTo(x + w - a - L, y + h - 1.5); ctx.stroke(); ctx.restore(); }
}
function bar(x, y, w, h, f, c1, c2){
  f = Math.max(0, Math.min(1, f || 0)); rr(x, y, w, h, h/2); ctx.fillStyle = 'rgba(2,5,16,.8)'; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(120,200,255,.28)'; ctx.stroke();
  if (f > .002){ const fw = Math.max(h*.6, (w - 2)*f); ctx.save(); rr(x + 1, y + 1, w - 2, h - 2, h/2); ctx.clip(); const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, c1); g.addColorStop(1, c2 || c1); ctx.fillStyle = g; ctx.fillRect(x + 1, y + 1, fw, h - 2);
    ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(x + 1, y + 1, fw, Math.max(1, (h - 2)*.38));
    if (h >= 9){ ctx.fillStyle = 'rgba(2,6,18,.55)'; const n = 10; for (let k = 1; k < n; k++) ctx.fillRect(x + w*k/n - .5, y + 1, 1, h - 2); }
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(x + fw - 1, y + 1, 2, h - 2); ctx.restore(); }
}
function label(str, x, y, font, color, align = 'left', stroke = 3){
  if (ACC.text !== 1) font = font.replace(/(\d+(?:\.\d+)?)px/, (m, n) => Math.round(n*ACC.text) + 'px');
  ctx.font = font; ctx.textAlign = align; str = String(str);
  if (stroke){ ctx.lineJoin = 'round'; ctx.lineWidth = stroke; ctx.strokeStyle = 'rgba(0,0,10,.85)'; ctx.strokeText(str, x, y); }
  ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.textAlign = 'left';
}
const _dust = {};
function dustTile(){
  if (_dust[mapId]) return _dust[mapId];
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  const col = {llanura:'90,120,255', asteroides:'170,180,235', cristal:'90,220,255', volcan:'255,120,70', hielo:'170,225,255'}[mapId] || '120,140,255';
  for (let i = 0; i < 5; i++){ const x = (i*173 + 40) % 512, y = (i*289 + 90) % 512, r = 110 + i*28;
    for (let ox = -512; ox <= 512; ox += 512) for (let oy = -512; oy <= 512; oy += 512){ const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); gr.addColorStop(0, 'rgba(' + col + ',.075)'); gr.addColorStop(1, 'rgba(' + col + ',0)'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512); } }
  let a = 12345; const rnd = () => (a = (a*1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  for (let i = 0; i < 80; i++){ g.globalAlpha = .12 + rnd()*.35; g.fillStyle = '#fff'; const sz = .8 + rnd()*1.6; g.fillRect(rnd()*512, rnd()*512, sz, sz); }
  return (_dust[mapId] = c);
}
// v25: capas de espacio profundo (nebulosa lejana, planetas, estrellas cercanas) con paralaje
const _deep = {};
function deepTiles(){
  if (_deep[mapId]) return _deep[mapId];
  let a = 777 + mapId.length*31; const rnd = () => (a = (a*1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const hue = {llanura: 225, asteroides: 260, cristal: 185, volcan: 8, hielo: 195}[mapId] ?? 225;
  const mk = n => { const c = document.createElement('canvas'); c.width = c.height = n; return c; };
  const neb = mk(1024), gn = neb.getContext('2d');
  for (let i = 0; i < 7; i++){ const x = rnd()*1024, y = rnd()*1024, r = 220 + rnd()*260, h = hue + (rnd()-.5)*70;
    for (const ox of [-1024, 0, 1024]) for (const oy of [-1024, 0, 1024]){ const gr = gn.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); gr.addColorStop(0, 'hsla(' + h + ',70%,45%,.16)'); gr.addColorStop(.6, 'hsla(' + h + ',70%,35%,.06)'); gr.addColorStop(1, 'hsla(' + h + ',70%,30%,0)'); gn.fillStyle = gr; gn.fillRect(x + ox - r, y + oy - r, r*2, r*2); } }
  const pla = mk(1600), gp = pla.getContext('2d');
  for (let i = 0; i < 3; i++){ const x = 200 + rnd()*1200, y = 200 + rnd()*1200, r = 40 + rnd()*70, h = (hue + 40 + rnd()*200) % 360;
    const gr = gp.createRadialGradient(x - r*.4, y - r*.4, r*.1, x, y, r); gr.addColorStop(0, 'hsl(' + h + ',55%,62%)'); gr.addColorStop(.7, 'hsl(' + h + ',50%,30%)'); gr.addColorStop(1, 'hsl(' + h + ',55%,10%)');
    gp.globalAlpha = .62; gp.fillStyle = gr; gp.beginPath(); gp.arc(x, y, r, 0, 7); gp.fill();
    gp.globalAlpha = .25; gp.fillStyle = '#000'; gp.beginPath(); gp.arc(x + r*.45, y + r*.35, r*.95, 0, 7); gp.arc(x, y, r, 0, 7, true); gp.fill('evenodd');
    if (rnd() < .6){ gp.globalAlpha = .5; gp.strokeStyle = 'hsl(' + h + ',40%,75%)'; gp.lineWidth = r*.08; gp.beginPath(); gp.ellipse(x, y, r*1.7, r*.45, -.4, 0, 7); gp.stroke(); } gp.globalAlpha = 1; }
  const st = mk(700), gs = st.getContext('2d');
  for (let i = 0; i < 40; i++){ gs.globalAlpha = .3 + rnd()*.6; gs.fillStyle = rnd() < .2 ? '#ffe9b0' : rnd() < .3 ? '#b8d4ff' : '#fff'; const sz = 1 + rnd()*1.8; gs.fillRect(rnd()*700, rnd()*700, sz, sz); }
  return (_deep[mapId] = {neb, pla, st});
}
function drawDeep(){
  const d = deepTiles();
  for (const [img, par, al] of [[d.neb, .06, 1], [d.pla, .13, 1], [d.st, .75, .8]]){
    const F = camFocus(), n = img.width, ox = -((((F.x*par) % n) + n) % n), oy = -((((F.y*par) % n) + n) % n); ctx.globalAlpha = al;
    for (let x = ox; x < W; x += n) for (let y = oy; y < H; y += n) ctx.drawImage(img, x, y);
  }
  ctx.globalAlpha = 1;
}
function draw(){
  ctx.fillStyle = MAP.bg; ctx.fillRect(0, 0, W, H);
  drawDeep();
  { const tile = dustTile();
    for (const [par, al, shift] of [[.4, 1, 0]]){ ctx.globalAlpha = al; const F = camFocus(), ox = -((((F.x*par + shift) % 512) + 512) % 512), oy = -((((F.y*par + shift*.6) % 512) + 512) % 512);
      for (let x = ox; x < W; x += 512) for (let y = oy; y < H; y += 512) ctx.drawImage(tile, x, y); }
    ctx.globalAlpha = 1; }
  const zt = Math.max(.6, 1 - (player.level-1)*.014 - (player.r-26)*.004) * (touchMode && !BIG ? .85 : 1); zoom += (zt - zoom) * .03;
  const viewW = W/zoom, viewH = H/zoom, CF = camFocus(), camX = CF.x - viewW/2, camY = CF.y - viewH/2; CAMV = {x: camX, y: camY, z: zoom};
  const vis = (x, y, r) => x + r > camX && x - r < camX + viewW && y + r > camY && y - r < camY + viewH;
  const sx = (Math.random()-.5)*shake, sy = (Math.random()-.5)*shake;
  ctx.save(); ctx.translate(W/2 + sx, H/2 + sy); ctx.scale(zoom, zoom); ctx.translate(-player.x, -player.y);
  // grid
  ctx.strokeStyle = MAP.grid; ctx.lineWidth = 1;
  const g = 50;
  ctx.beginPath();
  for (let x = Math.floor(camX/g)*g; x < camX + viewW + g; x += g){ if (x % (g*4)) { ctx.moveTo(x, camY); ctx.lineTo(x, camY+viewH); } }
  for (let y = Math.floor(camY/g)*g; y < camY + viewH + g; y += g){ if (y % (g*4)) { ctx.moveTo(camX, y); ctx.lineTo(camX+viewW, y); } }
  ctx.stroke();
  ctx.lineWidth = 2; ctx.beginPath();
  for (let x = Math.floor(camX/(g*4))*g*4; x < camX + viewW + g; x += g*4){ ctx.moveTo(x, camY); ctx.lineTo(x, camY+viewH); }
  for (let y = Math.floor(camY/(g*4))*g*4; y < camY + viewH + g; y += g*4){ ctx.moveTo(camX, y); ctx.lineTo(camX+viewW, y); }
  ctx.stroke();
  // borde del mundo: zona exterior oscura + línea con brillo
  ctx.fillStyle = 'rgba(0,0,8,.55)'; ctx.fillRect(-4000, -4000, WORLD + 8000, 4000); ctx.fillRect(-4000, WORLD, WORLD + 8000, 4000); ctx.fillRect(-4000, 0, 4000, WORLD); ctx.fillRect(WORLD, 0, 4000, WORLD);
  ctx.strokeStyle = MAP.border; ctx.lineWidth = 5;
  if (camX < 160 || camY < 160 || camX + viewW > WORLD - 160 || camY + viewH > WORLD - 160){ ctx.save(); ctx.shadowColor = MAP.border; ctx.shadowBlur = 26; ctx.strokeRect(0, 0, WORLD, WORLD); ctx.restore(); }
  else ctx.strokeRect(0, 0, WORLD, WORLD);
  drawTerrain();

  for (const p of pickups){
    if (!vis(p.x, p.y, 40)) continue;
    const P = PICK[p.type], pulse = 1 + Math.sin(p.t*2)*.12;
    if (p.life < 120 && Math.floor(p.life/8)%2) continue;
    ctx.save(); ctx.translate(p.x, p.y);
    ctx.globalAlpha = .25; ctx.fillStyle = P.c; ctx.beginPath(); ctx.arc(0, 0, 26*pulse, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    ctx.save(); ctx.rotate(p.t*.6); ctx.fillStyle = '#0d1226'; ctx.strokeStyle = P.c; ctx.lineWidth = 3; ctx.lineJoin = 'round'; poly(0, 0, 17, 6, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = P.c; for (let q = 0; q < 3; q++){ const a = q*2.094; ctx.beginPath(); ctx.arc(Math.cos(a)*23, Math.sin(a)*23, 2.6, 0, 7); ctx.fill(); } ctx.restore();
    ctx.fillStyle = P.c; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center'; ctx.fillText(P.l, 0, 5); ctx.restore();
  }
  for (const s of shapes){
    if (!vis(s.x, s.y, s.r + 30)) continue;
    ctx.fillStyle = 'rgba(0,0,0,.24)'; ctx.beginPath(); ctx.arc(s.x + 4, s.y + 7, s.r*.95, 0, 7); ctx.fill();
    { const sp = s.crasher ? bodySprite('#ff4f6a', Math.round(s.r*1.6), s.hit > 0, 'delta', 0) : shapeSprite(s.color, s.sides, s.r, s.hit > 0); ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot); ctx.drawImage(sp.c, -sp.sz/2, -sp.sz/2); ctx.restore(); }
    if (s.gold){ ctx.save(); ctx.globalAlpha = .55 + .35*Math.sin(performance.now()/160 + s.x); ctx.fillStyle = '#fff6b0'; const sx2 = s.x + Math.cos(s.rot*3)*s.r*.6, sy2 = s.y + Math.sin(s.rot*3)*s.r*.6; ctx.fillRect(sx2-2, sy2-7, 4, 14); ctx.fillRect(sx2-7, sy2-2, 14, 4); ctx.restore(); }
    if (s.hp < s.maxHp){
      const hf = Math.max(0, s.hp / s.maxHp); rr(s.x - 20, s.y + s.r + 8, 40, 5, 2.5); ctx.fillStyle = 'rgba(0,0,10,.6)'; ctx.fill();
      if (hf > .02){ rr(s.x - 20, s.y + s.r + 8, Math.max(5, 40*hf), 5, 2.5); ctx.fillStyle = hf > .5 ? '#7dff9a' : hf > .25 ? '#ffc93d' : '#ff5f6d'; ctx.fill(); }
    }
  }
  for (const d of drones){
    if (!vis(d.x, d.y, d.r*2 + 10)) continue;
    ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(Math.atan2(d.vy, d.vx));
    ctx.fillStyle = d.color; ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineWidth = 2.5;
    if (d.kind === 'guard'){ ctx.globalAlpha = .25; ctx.fillStyle = d.color; ctx.beginPath(); ctx.arc(0, 0, d.r*1.7, 0, 7); ctx.fill(); ctx.globalAlpha = 1; poly(0, 0, d.r, 6, 0); ctx.fillStyle = d.color; ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(0,0,d.r*.35,0,7); ctx.fill(); }
    else { const sp = bodySprite(d.color, Math.round(d.r*1.7), false, d.kind === 'dive' ? 'lancer' : 'dart', 0); ctx.drawImage(sp.c, -sp.sz/2, -sp.sz/2); }
    if (d.hp < d.maxHp && d.kind !== 'swarm'){ ctx.rotate(-Math.atan2(d.vy, d.vx)); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(-12, d.r + 6, 24, 3); ctx.fillStyle = '#7dff9a'; ctx.fillRect(-12, d.r + 6, 24*Math.max(0,d.hp)/d.maxHp, 3); }
    ctx.restore();
  }
  for (const a of arcs){
    const fl = a.bolt ? (Math.random() < .3 ? .55 : 1) : 1; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); a.pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p.x, p.y));
    if (a.beam){ ctx.save(); ctx.globalCompositeOperation = 'lighter'; const k = Math.max(0, a.life); ctx.strokeStyle = a.col || '#ff3b6b'; ctx.lineWidth = 14; ctx.globalAlpha = .3*k; ctx.stroke(); ctx.lineWidth = 6; ctx.globalAlpha = .75*k; ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.2; ctx.globalAlpha = k; ctx.stroke(); ctx.restore(); continue; }
    if (a.bolt){ ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = '#3aa8ff'; ctx.lineWidth = a.thin ? 7 : 16; ctx.globalAlpha = Math.max(0, a.life)*.28*fl; ctx.stroke();
      ctx.strokeStyle = '#9fe8ff'; ctx.lineWidth = a.thin ? 2.5 : 6; ctx.globalAlpha = Math.max(0, a.life)*.8*fl; ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = a.thin ? 1 : 2.4; ctx.globalAlpha = Math.max(0, a.life)*fl; ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1; continue; }
    ctx.globalAlpha = Math.max(0, a.life); ctx.strokeStyle = '#d6f6ff'; ctx.lineWidth = 3;
    ctx.stroke();
    ctx.strokeStyle = '#4fd8ff'; ctx.lineWidth = 8; ctx.globalAlpha = Math.max(0, a.life) * .3; ctx.stroke(); ctx.globalAlpha = 1;
  }
  for (const b of bullets){
    if (!vis(b.x, b.y, (b.R || 0) + 60)) continue;
    if (b.kind === 'well'){
      const f = Math.min(1, b.life/30, b.age/12);
      ctx.save(); ctx.translate(b.x, b.y);
      ctx.globalAlpha = .12*f; ctx.fillStyle = '#7a4dff'; ctx.beginPath(); ctx.arc(0, 0, b.R, 0, 7); ctx.fill();
      for (let i = 0; i < 3; i++){ ctx.globalAlpha = .35*f; ctx.strokeStyle = '#b58bff'; ctx.lineWidth = 2; ctx.beginPath(); const fr0 = (b.age*.012 + i/3) % 1; ctx.arc(0, 0, Math.max(1, b.R * (1 - fr0*.9)), 0, 7); ctx.stroke(); }
      ctx.rotate(b.spinA || 0); ctx.globalAlpha = .8*f; ctx.strokeStyle = '#d9c4ff'; ctx.lineWidth = 3;
      for (let i = 0; i < 3; i++){ ctx.rotate(PI2b/3); ctx.beginPath(); ctx.arc(0, 0, 26, 0, 1.6); ctx.stroke(); }
      ctx.globalAlpha = 1; ctx.fillStyle = '#0a0518'; ctx.strokeStyle = '#b58bff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill(); ctx.stroke();
      ctx.restore(); continue;
    }
    if (b.kind === 'flame'){ const f = Math.max(0, b.life/(b.ml || 34)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .35 + .5*f; ctx.fillStyle = f > .55 ? '#ffd84a' : f > .25 ? '#ff8a3c' : '#ff4a2a'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r*(1.6 - f*.5), 0, 7); ctx.fill(); ctx.restore(); continue; }
    if (b.kind === 'mine'){ const armed = b.age > b.armT, bl = armed && Math.floor(b.age/18) % 2 === 0; ctx.save(); ctx.translate(b.x, b.y); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.arc(2, 4, b.r*1.2, 0, 7); ctx.fill();
      ctx.fillStyle = '#1a2036'; ctx.strokeStyle = b.col || '#ff5a5f'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, b.r*1.1, 0, 7); ctx.fill(); ctx.stroke();
      for (let i = 0; i < 6; i++){ const a = i/6*6.2832 + .3; ctx.beginPath(); ctx.moveTo(Math.cos(a)*b.r*1.1, Math.sin(a)*b.r*1.1); ctx.lineTo(Math.cos(a)*b.r*1.6, Math.sin(a)*b.r*1.6); ctx.stroke(); }
      ctx.fillStyle = armed ? (bl ? '#ff3b3b' : '#5a1a1a') : '#ffd84a'; ctx.beginPath(); ctx.arc(0, 0, b.r*.38, 0, 7); ctx.fill(); ctx.restore(); continue; }
    if (b.boom){ ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.spin || 0); ctx.fillStyle = b.col || '#ffd84a'; ctx.strokeStyle = 'rgba(8,10,24,.7)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(b.r*1.6, 0); ctx.quadraticCurveTo(0, b.r*.5, -b.r*.2, b.r*1.5); ctx.quadraticCurveTo(-b.r*.2, 0, -b.r*1.4, -b.r*.9); ctx.quadraticCurveTo(b.r*.3, -b.r*.4, b.r*1.6, 0); ctx.fill(); ctx.stroke(); ctx.restore(); continue; }
    if (b.kind === 'missile'){
      const a = Math.atan2(b.vy, b.vx); ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(a);
      ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.moveTo(-b.r*1.2, 0); ctx.lineTo(-b.r*2.6 - rand(0,5), 0); ctx.lineTo(-b.r*1.2, b.r*.6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = b.col; ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(b.r*1.7, 0); ctx.lineTo(-b.r*1.1, b.r); ctx.lineTo(-b.r*.5, 0); ctx.lineTo(-b.r*1.1, -b.r); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore(); continue;
    }
    if (b.prism){
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.age*.2);
      ctx.globalAlpha = .3 + (b.glow ? .3 : 0); ctx.fillStyle = '#fff'; poly(0, 0, b.r*1.7, 4, 0); ctx.fill(); ctx.globalAlpha = 1;
      ctx.fillStyle = `hsl(${(b.age*9 + (b.bounce||0)*70) % 360}, 90%, 65%)`; ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 2.5; poly(0, 0, b.r, 4, 0); ctx.fill(); ctx.stroke();
      ctx.restore(); continue;
    }
    if (quality >= 2){ ctx.strokeStyle = b.col || '#4fd8ff'; ctx.globalAlpha = .35; ctx.lineWidth = b.r * 1.3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - b.vx*2.2, b.y - b.vy*2.2); ctx.stroke(); ctx.globalAlpha = 1; }
    if (ACC.cb && b.owner && b.owner !== player && !friend(b.owner, player)){ ctx.save(); ctx.strokeStyle = '#ffa31a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(b.x, b.y, b.r*2.3, 0, 7); ctx.stroke(); ctx.restore(); }
    ctx.fillStyle = b.col || '#4fd8ff';
    if (quality >= 2){ ctx.globalAlpha = .12; ctx.beginPath(); ctx.arc(b.x, b.y, b.r*2, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    { const ba = Math.atan2(b.vy, b.vx), ca = Math.cos(ba), sa = Math.sin(ba), r1 = b.r;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(ba); ctx.strokeStyle = 'rgba(8,10,24,.6)'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(r1*1.8, 0); ctx.lineTo(r1*.2, r1*.95); ctx.lineTo(-r1*1.2, 0); ctx.lineTo(r1*.2, -r1*.95); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.moveTo(r1*1.1, 0); ctx.lineTo(r1*.1, r1*.42); ctx.lineTo(-r1*.55, 0); ctx.lineTo(r1*.1, -r1*.42); ctx.closePath(); ctx.fill(); ctx.restore(); }
  }
  ctx.globalCompositeOperation = 'lighter';
  for (const d of debris){
    if (!vis(d.x, d.y, d.s + 6)) continue;
    ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(d.rot); ctx.globalAlpha = Math.min(1, d.life*1.6); ctx.fillStyle = d.col; ctx.strokeStyle = '#0b1020'; ctx.lineWidth = 1.5; ctx.lineJoin = 'round'; ctx.beginPath();
    if (d.k === 0){ ctx.moveTo(d.s, 0); ctx.lineTo(-d.s*.6, d.s*.5); ctx.lineTo(-d.s*.3, -d.s*.4); } else if (d.k === 1){ ctx.moveTo(-d.s, -d.s*.3); ctx.lineTo(d.s, -d.s*.15); ctx.lineTo(d.s*.7, d.s*.3); ctx.lineTo(-d.s*.8, d.s*.25); } else { ctx.moveTo(0, -d.s*.8); ctx.lineTo(d.s*.6, d.s*.2); ctx.lineTo(-d.s*.2, d.s*.7); ctx.lineTo(-d.s*.7, 0); }
    ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  ctx.globalAlpha = 1;
  for (const p of particles){
    if (!vis(p.x, p.y, 6)) continue;
    ctx.globalAlpha = p.life * (p.trail ? .55 : .95); ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, (p.s || 4) * (.35 + .65*p.life), 0, 7); ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  for (const B of bosses) drawBoss(B);
  drawMeteors(); drawEventObjs();
  if (run.td) tdDrawWorld(vis);
  for (const e of enemies) if (vis(e.x, e.y, e.r + 120)) drawTank(e);
  if (!player.dead) drawTank(player);
  for (const r of rings){ if (!vis(r.x, r.y, r.max + 10)) continue; ctx.globalAlpha = Math.max(0, r.life); ctx.strokeStyle = r.color; ctx.lineWidth = r.w; ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, 7); ctx.stroke(); if (r.max < 90){ ctx.globalAlpha = Math.max(0, r.life)*.1; ctx.fillStyle = r.color; ctx.fill(); } }
  for (const f of flashes){ ctx.globalAlpha = f.life*.3; ctx.fillStyle = '#ffd36b'; ctx.beginPath(); ctx.arc(f.x, f.y, 30*f.life + 8, 0, 7); ctx.fill(); ctx.globalAlpha = f.life; ctx.fillStyle = '#fff6c2'; ctx.beginPath(); ctx.arc(f.x, f.y, 14*f.life + 4, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  for (const t of texts){ ctx.globalAlpha = Math.max(0, t.life); ctx.fillStyle = t.color; ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 3; ctx.font = 'bold ' + t.size + 'px system-ui'; ctx.textAlign = 'center'; ctx.strokeText(t.str, t.x, t.y); ctx.fillText(t.str, t.x, t.y); }
  ctx.globalAlpha = 1; ctx.textAlign = 'left';
  ctx.restore();

  if (hurtFlash > .02 && ACC.flash){
    const g = ctx.createRadialGradient(W/2, H/2, Math.min(W,H)*.35, W/2, H/2, Math.max(W,H)*.7);
    g.addColorStop(0, 'rgba(255,40,80,0)'); g.addColorStop(1, 'rgba(255,40,80,' + (hurtFlash*.55) + ')');
    ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
  }
  if (activeEvent && activeEvent.kind === 'niebla'){
    const ev = activeEvent, f = Math.min(1, ev.t/90, (ev.dur - ev.t)/90), r0 = Math.min(W,H)*.2, r1 = Math.min(W,H)*.5;
    const g = ctx.createRadialGradient(W/2, H/2, r0, W/2, H/2, r1); g.addColorStop(0, 'rgba(10,14,30,0)'); g.addColorStop(1, 'rgba(10,14,30,' + (.97*f) + ')');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  // ================= HUD (v14: estilo videojuego) =================
  uiButtons = [];
  if (run.mode === 'tdc' && run.td){ tdHud(); return; }
  const T = touchMode, nowMs = performance.now(), pl = player;
  // escala del HUD no interactivo en pantallas táctiles (los botones y joysticks mantienen su tamaño)
  const HK = T ? (BIG ? .86 : .76) : 1, hsOn = (ax, ay) => { ctx.save(); ctx.translate(ax, ay); ctx.scale(HK, HK); ctx.translate(-ax, -ay); }, hsOff = () => ctx.restore(), pauseBy = T ? Math.round((BIG ? 130 : 124)*HK + 8) : 14;
  // viñeta + alerta de vida baja
  { const vg = ctx.createRadialGradient(W/2, H/2, Math.min(W,H)*.42, W/2, H/2, Math.max(W,H)*.8); vg.addColorStop(0, 'rgba(0,0,12,0)'); vg.addColorStop(1, 'rgba(0,0,12,.5)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    if (!pl.dead && pl.hp/pl.maxHp < .3){ const a = .16 + .12*Math.sin(nowMs/170), lg = ctx.createRadialGradient(W/2, H/2, Math.min(W,H)*.3, W/2, H/2, Math.max(W,H)*.75); lg.addColorStop(0, 'rgba(255,30,60,0)'); lg.addColorStop(1, 'rgba(255,30,60,' + a + ')'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H); } }
  // ---- tarjeta del jugador ----
  const cx0 = T ? 8 : 14, cy0 = T ? 8 : 14, cw = T ? 150 : 236, ch = T ? 46 : 64, ar = T ? 15 : 22, acx = cx0 + ar + 11, acy = cy0 + ch/2;
  hsOn(cx0, cy0);
  panel(cx0, cy0, cw, ch, 12);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.arc(acx, acy, ar + 4, 0, 7); ctx.fill();
  drawTankIcon(acx, acy, ar, pl.cls, paintCol());
  ctx.strokeStyle = paintCol(); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(acx, acy, ar + 4, 0, 7); ctx.stroke();
  { const br = T ? 9 : 11, bx0 = acx + ar*.85, by0 = acy + ar*.85, gg = ctx.createLinearGradient(0, by0 - br, 0, by0 + br); gg.addColorStop(0, '#ffe680'); gg.addColorStop(1, '#ff9f1c');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(bx0, by0, br, 0, 7); ctx.fill(); ctx.strokeStyle = '#0b1020'; ctx.lineWidth = 2; ctx.stroke();
    label(pl.level, bx0, by0 + (T ? 4 : 4.5), 'bold ' + (T ? 10 : 12) + 'px system-ui', '#1a1204', 'center', 0); }
  { const tx = acx + ar + 16; label((badgeSym() ? badgeSym() + ' ' : '') + pl.name, tx, cy0 + (T ? 19 : 25), 'bold ' + (T ? 13 : 16) + 'px system-ui', '#fff');
    label(CLASSES[pl.cls].name, tx, cy0 + (T ? 35 : 43), (T ? 11 : 12) + 'px system-ui', '#b4bfd6', 'left', 0);
    if (!T) label('★ ' + pl.score, tx, cy0 + 58, 'bold 11px system-ui', '#ffd84a', 'left', 0); }
  hsOff();
  // pista de controles (se desvanece)
  if (!T && pl.time < 60*14){ ctx.globalAlpha = Math.min(1, (60*14 - pl.time)/60); label((BIND.up + BIND.left + BIND.down + BIND.right).toUpperCase() + ' mover · ratón apuntar · clic disparar · 1-6 mejoras · ' + keyName(BIND.abil) + ' habilidad · ' + keyName(BIND.tree) + ' árbol · ' + keyName(BIND.pause) + ' pausa', cx0 + 2, cy0 + ch + 20, '12px system-ui', '#d0d8ea'); ctx.globalAlpha = 1; }
  // ---- botones: sonido / pausa / árbol ----
  { const sx = cx0 + cw*HK + (T ? 6 : 10), sy = cy0, ss = T ? (BIG ? 46 : 28) : 34, hot = muted;
    panel(sx, sy, ss, ss, 9); ctx.strokeStyle = hot ? '#ff8fa3' : '#7dff9a'; ctx.fillStyle = hot ? '#ff8fa3' : '#7dff9a'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    const mx0 = sx + ss/2 - 6, my0 = sy + ss/2; ctx.beginPath(); ctx.moveTo(mx0, my0 - 3); ctx.lineTo(mx0 + 4, my0 - 3); ctx.lineTo(mx0 + 9, my0 - 7); ctx.lineTo(mx0 + 9, my0 + 7); ctx.lineTo(mx0 + 4, my0 + 3); ctx.lineTo(mx0, my0 + 3); ctx.closePath(); ctx.fill();
    if (hot){ ctx.beginPath(); ctx.moveTo(mx0 + 12, my0 - 5); ctx.lineTo(mx0 + 19, my0 + 5); ctx.moveTo(mx0 + 19, my0 - 5); ctx.lineTo(mx0 + 12, my0 + 5); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(mx0 + 9, my0, 5, -.9, .9); ctx.stroke(); ctx.beginPath(); ctx.arc(mx0 + 9, my0, 9, -.9, .9); ctx.stroke(); }
    uiButtons.push({x: sx, y: sy, w: ss, h: ss, fn: () => { muted = !muted; saveAudioPrefs(); }}); }
  { const pw0 = BIG ? 56 : 36, ph0 = BIG ? 48 : 32, tw0 = BIG ? 104 : 70, bx = T ? W - 14 - pw0 - 6 - tw0 : W/2 + 228, by = pauseBy;
    if (state === 'play'){ panel(bx, by, pw0, ph0, 9); ctx.fillStyle = '#fff'; rr(bx + pw0/2 - 8, by + ph0/2 - 7, 5, 14, 2); ctx.fill(); rr(bx + pw0/2 + 3, by + ph0/2 - 7, 5, 14, 2); ctx.fill(); uiButtons.push({x: bx, y: by, w: pw0, h: ph0, fn: togglePause});
      const tx = bx + pw0 + 6; panel(tx, by, tw0, ph0, 9, 'rgba(255,216,74,.45)'); label('ÁRBOL', tx + tw0/2, by + ph0/2 + 5, 'bold ' + (BIG ? 15 : 12) + 'px system-ui', '#ffd84a', 'center', 0); uiButtons.push({x: tx, y: by, w: tw0, h: ph0, fn: toggleTree}); } }
  // ---- vida / escudo / XP (abajo al centro) ----
  { const bw = T ? (BIG ? 380 : 260) : 360, x0 = W/2 - bw/2, hpH = T ? 18 : 22, hpY = H - (T ? 62 : 72), xpH = T ? 11 : 14, xpY = hpY + hpH + 6, f = pl.maxHp > 0 ? pl.hp / pl.maxHp : 0;
    hsOn(W/2, H);
    const c1 = ACC.cb ? (f > .5 ? '#3d9bff' : f > .25 ? '#ffe14d' : '#ff8a1a') : f > .5 ? '#3df08a' : f > .25 ? '#ffc93d' : '#ff3b5c', c2 = ACC.cb ? (f > .5 ? '#9fd3ff' : f > .25 ? '#fff0a0' : '#ffc27a') : f > .5 ? '#b6ff6b' : f > .25 ? '#ff9f1c' : '#ff7a5c';
    bar(x0, hpY, bw, hpH, f, c1, c2);
    { const em = esMaxOf(pl), ef = pl.es === undefined ? 1 : Math.max(0, pl.es/em), eh = T ? 6 : 8, ey = hpY - eh - 3; bar(x0, ey, bw, eh, ef, '#2fa8e0', '#8fe6ff');
      if (pl.esHit > 0){ ctx.fillStyle = 'rgba(160,240,255,' + pl.esHit/16 + ')'; rr(x0, ey, bw*ef, eh, eh/2); ctx.fill(); }
      label('ESCUDO ' + Math.round(ef*100) + '%', x0 + bw + 8, ey + eh, 'bold 9px system-ui', ef > 0 ? '#8fe6ff' : '#ff8f9a', 'left', 0);
      const pf = partFactors(pl), chips = []; if (pf.e < 1) chips.push(['MOTOR DAÑADO', pf.e < .8 ? '#ff5f6d' : '#ffc93d']); if (pf.w > 1) chips.push(['ARMAS DAÑADAS', pf.w > 1.3 ? '#ff5f6d' : '#ffc93d']);
      let cxp = x0; chips.forEach(([tx, col]) => { const w = ctx.measureText ? 96 : 96; const blink = f < .2 && Math.floor(nowMs/250)%2; rr(cxp, ey - 20, w, 16, 8); ctx.fillStyle = blink ? col : 'rgba(10,14,30,.85)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke(); label(tx, cxp + w/2, ey - 8, 'bold 9px system-ui', blink ? '#fff' : col, 'center', 0); cxp += w + 6; }); }
    if (pl.shield > 0){ ctx.save(); ctx.shadowColor = '#4fd8ff'; ctx.shadowBlur = 12; ctx.strokeStyle = '#4fd8ff'; ctx.lineWidth = 2; rr(x0 - 1, hpY - 1, bw + 2, hpH + 2, (hpH + 2)/2); ctx.stroke(); ctx.restore(); }
    label(Math.max(0, Math.ceil(pl.hp)) + ' / ' + Math.round(pl.maxHp), W/2, hpY + hpH - (T ? 5 : 6), 'bold ' + (T ? 11 : 12) + 'px system-ui', '#fff', 'center');
    bar(x0, xpY, bw, xpH, pl.xp / xpNeed(pl.level), '#ffb81c', '#ffe680');
    const br = T ? 16 : 20, bcx = x0 - br - 6, bcy = hpY + (hpH + 6 + xpH)/2, gg = ctx.createLinearGradient(0, bcy - br, 0, bcy + br); gg.addColorStop(0, '#ffe680'); gg.addColorStop(1, '#ff9f1c');
    ctx.save(); ctx.shadowColor = 'rgba(255,200,60,.6)'; ctx.shadowBlur = 10; ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(bcx, bcy, br, 0, 7); ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#0b1020'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bcx, bcy, br, 0, 7); ctx.stroke();
    label('NV', bcx, bcy - (T ? 4 : 5), 'bold 9px system-ui', '#6b4300', 'center', 0); label(pl.level, bcx, bcy + (T ? 10 : 12), 'bold ' + (T ? 15 : 19) + 'px system-ui', '#1a1204', 'center', 0);
    // potenciadores activos
    const fx = [['shield','Escudo',pl.shield,360],['rapid','Cadencia',pl.rapid,540],['xp2','XP x2',pl.xpBoost,720]].filter(q => q[2] > 0);
    fx.forEach((q, i) => { const cw2 = 116, ex = T ? W/2 - cw2/2 : x0 + bw + 14, ey = T ? hpY - 26 - i*24 : hpY + hpH + xpH + 6 - 22 - i*26, c = PICK[q[0]].c;
      panel(ex, ey, cw2, 20, 10); ctx.save(); rr(ex + 2, ey + 2, cw2 - 4, 16, 8); ctx.clip(); ctx.globalAlpha = .75; ctx.fillStyle = c; ctx.fillRect(ex + 2, ey + 2, (cw2 - 4) * Math.min(1, q[2]/q[3]), 16); ctx.restore();
      label(q[1] + ' ' + Math.ceil(q[2]/60) + 's', ex + cw2/2, ey + 14, 'bold 11px system-ui', '#fff', 'center'); });
    hsOff();
    // habilidad
    const ab = abilityOf(pl.cls);
    if (ab && !pl.dead){
      const R = T ? (BIG ? 48 : 30) : 29, ax = T ? W - (BIG ? 2*STICK_R + 110 : 250) : x0 - 90, ay = T ? H - (BIG ? 76 : 56) : H - 38, ready = pl.abilCd <= 0;
      ctx.save(); if (ready){ ctx.shadowColor = (pl.color || ab.col); ctx.shadowBlur = 16 + 6*Math.sin(nowMs/200); }
      const rg = ctx.createRadialGradient(ax, ay - 8, 4, ax, ay, R); rg.addColorStop(0, ready ? 'rgba(40,52,100,.95)' : 'rgba(20,26,52,.95)'); rg.addColorStop(1, 'rgba(8,12,30,.95)');
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(ax, ay, R, 0, 7); ctx.fill(); ctx.restore();
      ctx.strokeStyle = 'rgba(120,140,220,.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(ax, ay, R - 2, 0, 7); ctx.stroke();
      ctx.strokeStyle = ready ? (pl.color || ab.col) : '#76839d'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(ax, ay, R - 2, -Math.PI/2, -Math.PI/2 + PI2b * (ready ? 1 : 1 - pl.abilCd/ab.cd)); ctx.stroke();
      label(ab.name.length > 9 ? ab.name.slice(0, 8) + '.' : ab.name, ax, ay + 5, 'bold 11px system-ui', ready ? '#fff' : '#8b9ad0', 'center', ready ? 2 : 0);
      if (!T) label(ready ? 'E' : Math.ceil(pl.abilCd/60) + 's', ax, ay - 10, 'bold 12px system-ui', ready ? (pl.color || ab.col) : '#8b9ad0', 'center', 0); else if (!ready) label(Math.ceil(pl.abilCd/60) + 's', ax, ay - 10, 'bold 11px system-ui', '#8b9ad0', 'center', 0);
      uiButtons.push({x: ax - R, y: ay - R, w: R*2, h: R*2, fn: useAbility});
    } }
  // ---- panel de mejoras ----
  const showUp = !T || pl.points > 0;
  if (showUp){
    if (!T){
      const rowH = 28, pw = 226, hdr = 30, ph = hdr + STATS.length*rowH + 12, px = 14, py = H - 16 - ph, hasP = pl.points > 0;
      panel(px, py, pw, ph, 12, hasP ? 'rgba(255,216,74,' + (.45 + .25*Math.sin(nowMs/220)) + ')' : null);
      label('MEJORAS', px + 14, py + 20, 'bold 12px system-ui', '#b4bfd6', 'left', 0);
      if (hasP) label('+' + pl.points + ' puntos', px + pw - 14, py + 20, 'bold 13px system-ui', '#ffd84a', 'right', 0);
      STATS.forEach((st, i) => {
        const mx = st.max || 7, locked = st.gold && !goldReady(pl), y = py + hdr + i*rowH + (st.gold ? 4 : 0), lvl = pl.up[st.k] || 0, can = hasP && lvl < mx && !locked;
        if (st.gold){ ctx.fillStyle = 'rgba(255,200,61,.25)'; ctx.fillRect(px + 12, y - 5, pw - 24, 1.5); if (!locked){ rr(px + 6, y, pw - 12, rowH - 3, 7); ctx.fillStyle = 'rgba(255,200,61,' + (.1 + .08*Math.sin(nowMs/260)) + ')'; ctx.fill(); } }
        if (pad.on && i === pad.sel){ rr(px + 4, y - 1, pw - 8, rowH - 1, 8); ctx.strokeStyle = '#4fd8ff'; ctx.lineWidth = 2; ctx.stroke(); }
        if (can && !st.gold){ rr(px + 6, y, pw - 12, rowH - 3, 7); ctx.fillStyle = 'rgba(255,216,74,.10)'; ctx.fill(); }
        rr(px + 10, y + 3, 20, 19, 5); ctx.fillStyle = st.gold ? (locked ? 'rgba(255,200,61,.18)' : '#ffc83d') : can ? '#ffd84a' : 'rgba(255,255,255,.08)'; ctx.fill();
        label(locked ? '🔒' : String(i + 1), px + 20, y + 17, 'bold 12px system-ui', st.gold ? (locked ? '#a88a3d' : '#1a1204') : can ? '#1a1204' : '#76839d', 'center', 0);
        label(st.name, px + 38, y + 17, 'bold 12px system-ui', st.gold ? (locked ? '#a88a3d' : '#ffd84a') : '#e6ebff', 'left', 0);
        if (st.gold) label((lvl) + '/' + mx, px + pw - 14, y + 17, 'bold 12px system-ui', locked ? '#a88a3d' : '#ffd84a', 'right', 0);
        else for (let k = 0; k < 7; k++){ const kx = px + pw - 12 - (7 - k)*12 + 2; rr(kx, y + 6, 9, 13, 3); ctx.fillStyle = k < lvl ? st.color : 'rgba(255,255,255,.10)'; ctx.fill(); if (k < lvl){ ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(kx + 1, y + 7, 7, 4); } }
        uiButtons.push({x: px + 6, y, w: pw - 12, h: rowH - 3, fn: () => doUpgrade(i)});
      });
    } else if (run.mode === 'td'){
      // Tower Defense táctil: mejoras en una tira horizontal encima de la barra de vida (la columna izquierda la ocupa el menú de construcción)
      const n = STATS.length, x0 = W < 520 ? 8 : 240, x1 = W < 520 ? W - 8 : W - 190, gp = 4, bw = Math.min(BIG ? 96 : 68, (x1 - x0 - gp*(n - 1))/n), bh = BIG ? 40 : 30, tot = n*bw + (n - 1)*gp, sx = (x0 + x1)/2 - tot/2, sy = H - (BIG ? 62 : 62) - 56 - bh;
      STATS.forEach((st, i) => { const x = sx + i*(bw + gp), lvl = pl.up[st.k] || 0, can = pl.points > 0 && lvl < (st.max || 7) && !(st.gold && !goldReady(pl));
        panel(x, sy, bw, bh, 8, can ? 'rgba(255,216,74,.6)' : null); ctx.save(); rr(x + 2, sy + 2, bw - 4, bh - 4, 6); ctx.clip(); ctx.globalAlpha = can ? .9 : .5; ctx.fillStyle = st.color; ctx.fillRect(x + 2, sy + 2, (bw - 4) * lvl/(st.max || 7), bh - 4); ctx.restore();
        let nm = tr(st.name), fz = BIG ? 11 : 9; ctx.font = 'bold ' + fz + 'px system-ui'; while (nm.length > 3 && ctx.measureText(nm).width > bw - 6) nm = nm.slice(0, -2); if (nm !== tr(st.name)) nm += '.';
        label(nm, x + bw/2, sy + bh/2 + 4, 'bold ' + fz + 'px system-ui', '#fff', 'center', 0); uiButtons.push({x, y: sy, w: bw, h: bh, fn: () => doUpgrade(i)}); });
      label('+' + pl.points + ' mejoras', sx, sy - 6, 'bold 13px system-ui', '#ffd84a');
    } else {
      const rowH = Math.min(BIG ? 56 : 30, (H - 190)/STATS.length), bh = rowH - 5, bw = BIG ? 220 : 132, px = 12, py = BIG ? 116 : 108;
      STATS.forEach((st, i) => { const y = py + i*rowH, lvl = pl.up[st.k] || 0, can = pl.points > 0 && lvl < (st.max || 7) && !(st.gold && !goldReady(pl));
        panel(px, y, bw, bh, 8, can ? 'rgba(255,216,74,.6)' : null); ctx.save(); rr(px + 2, y + 2, bw - 4, bh - 4, 6); ctx.clip(); ctx.globalAlpha = can ? .9 : .5; ctx.fillStyle = st.color; ctx.fillRect(px + 2, y + 2, (bw - 4) * lvl/(st.max || 7), bh - 4); ctx.restore();
        label(st.name, px + 10, y + bh/2 + 5, 'bold ' + (BIG ? 16 : 11) + 'px system-ui', '#fff'); uiButtons.push({x: px, y, w: bw, h: bh, fn: () => doUpgrade(i)}); });
      label('+' + pl.points + ' mejoras', px, py - 10, 'bold 14px system-ui', '#ffd84a');
    }
  }
  // ---- elección de clase ----
  { const opts = pendingClasses();
    if (opts){
      const NAR = T && W < 520, tdT = T && run.mode === 'td', free0 = NAR ? 8 : tdT ? (W < 760 ? 316 : 322) : T ? (BIG ? 250 : 160) : 262, free1 = NAR || (tdT && W < 760) ? W - 8 : W - (T ? 200 : 170), cxm = (free0 + free1)/2;
      const minW = T ? (BIG ? 130 : 100) : 150, cols = Math.max(1, Math.min(opts.length, Math.floor((free1 - free0 + 10)/(minW + 10))));
      const bw = Math.min(T ? 190 : 176, (free1 - free0)/cols - 10), bh = T ? (BIG ? 54 : 34) : 64, rows = Math.ceil(opts.length/cols), y0 = NAR ? Math.round(H*(tdT ? .66 : .61)) : tdT ? (W < 760 ? 146 : 124) : T ? (BIG ? 70 : 56) : H - 112 - rows*(bh + 8);
      const pulse = .5 + .5*Math.sin(nowMs/260);
      label('¡EVOLUCIÓN ' + (DEPTH[pl.cls] + 1) + '/3!' + (T ? '' : '  ·  T para ver el árbol'), cxm, y0 - 12, 'bold 15px system-ui', '#ffd84a', 'center');
      opts.forEach((c, i) => {
        const r = (i / cols) | 0, inRow = Math.min(cols, opts.length - r*cols), x0 = cxm - (inRow*(bw + 10) - 10)/2, x = x0 + (i % cols)*(bw + 10), y = y0 + r*(bh + 8);
        panel(x, y, bw, bh, 12, 'rgba(255,216,74,' + (.5 + .4*pulse) + ')');
        if (T){ label(CLASSES[c].name, x + bw/2, y + bh/2 + 5, 'bold ' + (BIG ? 16 : bw < 140 ? 12 : 14) + 'px system-ui', '#fff', 'center'); }
        else {
          drawTankIcon(x + 34, y + bh/2, 22, c, shipCol(c)); ctx.strokeStyle = shipCol(c); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x + 34, y + bh/2, 26, 0, 7); ctx.stroke();
          label(CLASSES[c].name, x + 68, y + bh/2 + 5, 'bold 14px system-ui', '#fff', 'left');
          rr(x + 6, y + 6, 20, 18, 5); ctx.fillStyle = '#ffd84a'; ctx.fill(); label('ZXCVBG'[i], x + 16, y + 20, 'bold 12px system-ui', '#1a1204', 'center', 0);
        }
        uiButtons.push({x, y, w: bw, h: bh, fn: () => pickClass(i)});
      });
    } }
  // ---- avisos ----
  { const nw = performance.now(); callouts.forEach((c, i) => { const age = nw - c.t; if (age > 2600) return; const a = Math.min(1, (2600 - age)/400, age/120 + .2), yy = 104 + i*34;
      ctx.globalAlpha = a; ctx.font = 'bold ' + Math.round(15*ACC.text) + 'px system-ui'; const w2 = ctx.measureText(c.txt).width + 36; rr(W/2 - w2/2, yy, w2, 28, 14); ctx.fillStyle = 'rgba(8,12,30,.85)'; ctx.fill(); ctx.strokeStyle = c.col; ctx.lineWidth = 2; ctx.stroke();
      label(c.txt, W/2, yy + 19, 'bold 15px system-ui', c.col, 'center', 0); ctx.globalAlpha = 1; });
    while (callouts.length && nw - callouts[0].t > 2600) callouts.shift(); }
  // ---- objetivo del modo (v18) ----
  const narrowHud = W < 620, topOff = run.mode === 'infinito' || narrowHud ? 0 : 34;
  if (run.mode === 'tutorial'){
    const tw2 = Math.min(380, W - 24), th2 = 66, tx2 = W/2 - tw2/2, ty2 = narrowHud ? (T ? 62 : 86) : 12, st = TUT[Math.min(run.tutStep, TUT.length - 1)], flash = performance.now() - (run.tutFlash || -9e9) < 500;
    panel(tx2, ty2, tw2, th2, 12, flash ? 'rgba(125,255,154,.95)' : 'rgba(125,255,154,.5)');
    label('TUTORIAL · PASO ' + Math.min(run.tutStep + 1, TUT.length) + '/' + TUT.length, tx2 + 14, ty2 + 18, 'bold 10px system-ui', '#7dff9a', 'left', 0);
    wrapText(st.t(), tw2 - 28, 'bold 13px system-ui').slice(0, 2).forEach((l, i) => label(l, tx2 + 14, ty2 + 36 + i*16, 'bold 13px system-ui', '#fff', 'left', 0));
    if (st.p){ const pr = st.p(); bar(tx2 + 14, ty2 + th2 - 10, tw2 - 28, 5, pr[0]/pr[1], '#7dff9a', '#19c6ff'); }
    label('Saltar ›', tx2 + tw2 - 12, ty2 + 18, 'bold 10px system-ui', '#b4bfd6', 'right', 0); uiButtons.push({x: tx2 + tw2 - 70, y: ty2, w: 70, h: 26, fn: goMenu});
  } else if (run.mode !== 'infinito'){
    const M = MODES[run.mode], pw2 = 214, px2 = narrowHud ? 8 : W/2 - pw2/2, py2 = narrowHud ? (T ? 60 : 84) : 12;
    panel(px2, py2, pw2, 28, 10, M.col + '99'); ctx.fillStyle = M.col; ctx.beginPath(); ctx.arc(px2 + 14, py2 + 14, 4, 0, 7); ctx.fill();
    label({reloj: 'RELOJ', jefes: 'JEFES', ultimo: 'ÚLTIMO', oleadas: 'OLEADAS', lab: 'LAB', equipos: 'EQUIPOS', td: 'TOWER DEFENSE'}[run.mode], px2 + 26, py2 + 18, 'bold 10px system-ui', '#d0d8ea', 'left', 0);
    let v = '', vc = '#fff';
    if (run.mode === 'reloj'){ const left = Math.max(0, M.dur - run.t); v = fmtTime(left + 59); vc = left < 60*30 ? (Math.floor(run.t/15)%2 ? '#ff5f6d' : '#fff') : '#ffd84a'; }
    else if (run.mode === 'equipos'){ v = ''; ctx.font = 'bold 14px system-ui'; label(run.tk.a, px2 + pw2 - 92, py2 + 20, 'bold 15px system-ui', TEAM_COL.a, 'right', 0); label('/' + run.tkTarget, px2 + pw2 - 90, py2 + 20, '10px system-ui', '#8d9ab4', 'left', 0); label(run.tk.b, px2 + pw2 - 38, py2 + 20, 'bold 15px system-ui', TEAM_COL.b, 'right', 0); label('/' + run.tkTarget, px2 + pw2 - 36, py2 + 20, '10px system-ui', '#8d9ab4', 'left', 0); }
    else if (run.mode === 'lab'){ v = CLASSES[player.cls].name; vc = '#ff9d4a'; }
    else if (run.mode === 'td'){ v = player.dead ? 'REAPARECES ' + Math.ceil((run.td.rez || 0)/60) + 's' : 'OLEADA ' + run.td.wave; vc = '#ffb8ec'; }
    else if (run.mode === 'oleadas'){ v = run.wstate === 'rest' ? 'DESCANSO ' + Math.ceil(run.wcd/60) + 's' : run.wave ? 'OLA ' + run.wave + ' · ' + waveLeft() : 'PREPARADO'; vc = run.wstate === 'rest' ? '#4ff0a8' : '#ffd84a'; }
    else if (run.mode === 'jefes'){ v = bosses.length ? 'JEFE ' + Math.min(run.bossesDone + 1, 5) + '/5' : run.bossesDone >= 5 ? '¡TODOS!' : 'JEFE ' + (run.bossesDone + 1) + ' EN ' + Math.ceil(run.bossCd/60) + 's'; vc = '#ff8f9a'; }
    else { const Z = run.zone, wait = Math.ceil((60*25 - run.t)/60); v = 'VIVOS ' + (enemies.length + (player.dead ? 0 : 1)) + (wait > 0 ? '' : ' · ZONA'); vc = wait > 0 ? '#d9c4ff' : '#ff8fe0'; if (wait > 0) label('zona en ' + wait + 's', px2 + pw2 - 10, py2 + 18, '10px system-ui', '#b4bfd6', 'right', 0); }
    label(v, px2 + pw2 - 10, py2 + 20, 'bold 14px system-ui', vc, 'right', 0);
  }
  if (run.mode === 'lab') drawLabPanel();
  if (run.mode === 'equipos' && player.dead && run.rez > 0){ label('TU NAVE FUE DESTRUIDA', W/2, H*.34, 'bold 26px system-ui', '#ff8f9a', 'center'); label('Reapareces en ' + Math.ceil(run.rez/60) + 's en la base ' + (player.tm === 'b' ? 'roja' : 'azul'), W/2, H*.34 + 28, '15px system-ui', '#d0d8ea', 'center'); }
  // ---- evento activo ----
  if (activeEvent){
    const ev = activeEvent, by = (bosses[0] ? 46 : 14) + topOff, bw = Math.min(300, W - 380 > 200 ? 300 : 220), left = W/2 - bw/2, k = 1 - ev.t/ev.dur;
    bar(left, by, bw, 22, k, ev.col, ev.col);
    const dark = ev.col === '#ffd84a' || ev.col === '#b4bfd6';
    label(ev.name + ' · ' + Math.ceil((ev.dur - ev.t)/60) + 's', W/2, by + 16, 'bold 12px system-ui', dark ? '#0b1020' : '#fff', 'center', dark ? 0 : 3);
  }
  // ---- jefe ----
  if (bosses[0]){
    const B = bosses[0];
    bar(W/2 - 220, 14 + topOff, 440, 26, Math.max(0, B.hp)/B.maxHp, B.color, B.color);
    label('JEFE · ' + B.name, W/2, 33 + topOff, 'bold 13px system-ui', B.kind === 'faro' ? '#1a1a2e' : '#fff', 'center', B.kind === 'faro' ? 0 : 3);
    const a = Math.atan2(B.y - pl.y, B.x - pl.x), dd = Math.hypot(B.x - pl.x, B.y - pl.y);
    if (dd > Math.min(W,H)/2){ ctx.save(); ctx.translate(W/2 + Math.cos(a)*(Math.min(W,H)/2 - 30), H/2 + Math.sin(a)*(Math.min(W,H)/2 - 30)); ctx.rotate(a); ctx.shadowColor = B.color; ctx.shadowBlur = 12; ctx.fillStyle = B.color; ctx.beginPath(); ctx.moveTo(14,0); ctx.lineTo(-10,-10); ctx.lineTo(-10,10); ctx.fill(); ctx.restore(); }
  }
  if (bossWarn > 0 && Math.floor(bossWarn/20)%2 === 0){ const wc = (bosses[0] && bosses[0].color) || '#ff3b6b'; ctx.save(); ctx.textAlign = 'center'; ctx.shadowColor = wc; ctx.shadowBlur = 24; ctx.fillStyle = wc; ctx.font = 'bold ' + Math.min(40, W/14) + 'px system-ui'; ctx.fillText('¡' + bossWarnName + '!', W/2, 190); ctx.restore(); label(bossWarnSub, W/2, 216, '16px system-ui', '#fff', 'center'); }
  // ---- ranking ----
  hsOn(W, 0);
  { const lb = [pl, ...enemies].sort((a, b) => b.score - a.score).slice(0, T ? 4 : 6), rw = T ? 168 : 184, rowH2 = T ? 19 : 22, rx = W - rw - 14, ry = 14, rh = 28 + lb.length*rowH2 + 6;
    panel(rx, ry, rw, rh, 12); label('RANKING', rx + rw/2, ry + 19, 'bold 11px system-ui', '#b4bfd6', 'center', 0);
    lb.forEach((t, i) => { const y = ry + 28 + i*rowH2, me = t === pl;
      if (me){ rr(rx + 5, y, rw - 10, rowH2 - 2, 6); ctx.fillStyle = 'rgba(25,198,255,.20)'; ctx.fill(); }
      label(String(i + 1), rx + 16, y + rowH2 - 6, 'bold 11px system-ui', i === 0 ? '#ffd84a' : i === 1 ? '#e3e9f6' : i === 2 ? '#e0a070' : '#76839d', 'center', 0);
      ctx.fillStyle = t.color; ctx.beginPath(); ctx.arc(rx + 30, y + rowH2/2 - 1, 4, 0, 7); ctx.fill();
      label(me ? (badgeSym() ? badgeSym() + ' ' : '') + pl.name : t.name, rx + 40, y + rowH2 - 6, (me ? 'bold ' : '') + '12px system-ui', me ? '#fff' : '#dde4f2', 'left', 0);
      label(t.score, rx + rw - 12, y + rowH2 - 6, 'bold 12px system-ui', me ? '#fff' : '#d0d8ea', 'right', 0); }); }
  hsOff();
  // ---- historial de bajas ----
  hsOn(W, 0);
  { const rowH2 = T ? 19 : 22, nr = Math.min(T ? 4 : 6, enemies.length + 1); let fy = T ? (pauseBy + (BIG ? 48 : 32) + 8)/HK : 14 + 28 + nr*rowH2 + 6 + 10; ctx.font = 'bold 12px system-ui';
    for (const k of killFeed){ const age = nowMs - k.t; if (age > 6500) continue; const a = Math.min(1, (6500 - age)/600, age/120 + .3), w2 = ctx.measureText(k.txt).width + 24, x2 = W - 14 - w2;
      ctx.globalAlpha = a; rr(x2, fy, w2, 22, 8); ctx.fillStyle = 'rgba(14,19,32,.78)'; ctx.fill(); if (k.mine){ ctx.fillStyle = UI.gold; rr(x2, fy, 4, 22, 2); ctx.fill(); }
      label(k.txt, x2 + 13, fy + 15, 'bold 12px system-ui', k.mine ? '#fff' : UI.dim, 'left', 0); ctx.globalAlpha = 1; fy += 26; } }
  hsOff();
  // ---- minimapa ----
  const m = T ? 0 : 140, mx = W - m - 16, my = H - m - 16;
  if (m){
    panel(mx - 4, my - 4, m + 8, m + 8, 12);
    ctx.save(); rr(mx, my, m, m, 8); ctx.clip(); ctx.fillStyle = 'rgba(2,4,14,.7)'; ctx.fillRect(mx, my, m, m);
    ctx.strokeStyle = 'rgba(120,150,255,.08)'; ctx.lineWidth = 1; for (let g = 1; g < 4; g++){ ctx.beginPath(); ctx.moveTo(mx + g*m/4, my); ctx.lineTo(mx + g*m/4, my + m); ctx.moveTo(mx, my + g*m/4); ctx.lineTo(mx + m, my + g*m/4); ctx.stroke(); }
    ctx.fillStyle = 'rgba(160,170,210,.5)'; for (const o of rocks) ctx.fillRect(mx + o.x/WORLD*m - 1.5, my + o.y/WORLD*m - 1.5, 3, 3);
    ctx.fillStyle = 'rgba(110,231,255,.7)'; for (const w of walls) ctx.fillRect(mx + w.x/WORLD*m, my + w.y/WORLD*m, Math.max(1.5, w.w/WORLD*m), Math.max(1.5, w.h/WORLD*m));
    if (activeEvent && activeEvent.kind === 'agujero'){ ctx.fillStyle = '#9d6bff'; ctx.beginPath(); ctx.arc(mx + activeEvent.hx/WORLD*m, my + activeEvent.hy/WORLD*m, 4, 0, 7); ctx.fill(); }
    if (activeEvent && activeEvent.kind === 'mercader' && !activeEvent.got){ ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.arc(mx + activeEvent.mx/WORLD*m, my + activeEvent.my/WORLD*m, 3.5, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#ff4fd8'; for (const q of mines) ctx.fillRect(mx + q.x/WORLD*m - 1, my + q.y/WORLD*m - 1, 2, 2);
    if (run.mode === 'ultimo' && run.zone){ ctx.strokeStyle = '#d9c4ff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(mx + run.zone.cx/WORLD*m, my + run.zone.cy/WORLD*m, Math.max(2, run.zone.R/WORLD*m), 0, 7); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,120,40,.7)'; for (const l of lavas){ ctx.beginPath(); ctx.arc(mx + l.x/WORLD*m, my + l.y/WORLD*m, Math.max(2, l.r/WORLD*m), 0, 7); ctx.fill(); }
    if (activeEvent && activeEvent.kind === 'colapso'){ ctx.strokeStyle = '#ff3b6b'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(mx + activeEvent.cx/WORLD*m, my + activeEvent.cy/WORLD*m, activeEvent.R/WORLD*m, 0, 7); ctx.stroke(); }
    for (const B of bosses){ ctx.fillStyle = B.color; ctx.beginPath(); ctx.arc(mx + B.x/WORLD*m, my + B.y/WORLD*m, 5, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.stroke(); }
    for (const e of enemies){ ctx.fillStyle = e.tm ? TEAM_COL[e.tm] : e.color; ctx.beginPath(); ctx.arc(mx + e.x/WORLD*m, my + e.y/WORLD*m, 2.2, 0, 7); ctx.fill(); }
    if (run.td) tdMini(mx, my, m);
    const vw = W/zoom/WORLD*m, vh = H/zoom/WORLD*m; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1; ctx.strokeRect(mx + pl.x/WORLD*m - vw/2, my + pl.y/WORLD*m - vh/2, vw, vh);
    ctx.fillStyle = paintCol(); ctx.beginPath(); ctx.arc(mx + pl.x/WORLD*m, my + pl.y/WORLD*m, 3.5, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();
  }
  if (player.dead && run.mode === 'infinito'){
    ctx.fillStyle = 'rgba(5,8,20,.72)'; ctx.fillRect(0, 0, W, H);
    const cw2 = Math.min(440, W - 30), chh = 348, x0 = W/2 - cw2/2, y0 = H/2 - chh/2 - 10;
    panel(x0, y0, cw2, chh, 18, 'rgba(255,80,110,.55)');
    ctx.save(); ctx.shadowColor = '#ff3b5c'; ctx.shadowBlur = 20; label('HAS SIDO DESTRUIDO', W/2, y0 + 52, 'bold ' + Math.min(32, W/16) + 'px system-ui', '#fff', 'center', 0); ctx.restore();
    label('★ ' + player.deadScore + (player.newBest ? '   ¡RÉCORD!' : ''), W/2, y0 + 92, 'bold 28px system-ui', '#ffd84a', 'center', 0);
    const secs = Math.floor((player.deadTime||0)/60), tm = Math.floor(secs/60) + ':' + String(secs%60).padStart(2,'0');
    [['NIVEL', player.level], ['BAJAS', player.kills], ['TIEMPO', tm], ['MEJOR', bestScore]].forEach((q, i) => { const qx = x0 + cw2*(i + .5)/4; label(q[0], qx, y0 + 126, 'bold 10px system-ui', '#8d9ab4', 'center', 0); label(q[1], qx, y0 + 148, 'bold 17px system-ui', '#fff', 'center', 0); });
    rewardLine(W/2, y0 + 190, 17);
    uiButtons = []; btn(W/2 - 120, y0 + chh - 122, 240, 48, touchMode ? 'REAPARECER' : 'REAPARECER (ENTER)', respawn, {font: 17});
    btn(W/2 - 120, y0 + chh - 64, 240, 44, touchMode ? 'MENÚ PRINCIPAL' : 'MENÚ PRINCIPAL (ESC)', goMenu, {primary: false, font: 15});
  }
  if (run.mode === 'td' && run.td) tdHud();
}

function drawSticks(){
  if (!touchMode || run.mode === 'tdc') return;
  const dr = (st, col, hint) => {
    if (st.id === null){
      if (st === moveStick && player.points > 0) return;
      ctx.globalAlpha = .18; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(hint.x, hint.y, STICK_R, 0, 7); ctx.stroke();
      ctx.fillStyle = col; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText(hint.t, hint.x, hint.y + 4); ctx.textAlign = 'left'; ctx.globalAlpha = 1; return;
    }
    const v = stickVec(st);
    ctx.globalAlpha = .35; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(st.ox, st.oy, STICK_R, 0, 7); ctx.fill();
    ctx.globalAlpha = .75; ctx.beginPath(); ctx.arc(st.ox + v.x*STICK_R, st.oy + v.y*STICK_R, STICK_R*.43, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  };
  dr(moveStick, '#ffffff', {x: STICK_R + 40, y: H - STICK_R - 40, t: 'MOVER'});
  dr(aimStick, '#ff8f6b', {x: W - STICK_R - 40, y: H - STICK_R - 40, t: 'DISPARAR'});
}

const _lavaSprites = {};
function lavaSprite(r){
  const key = Math.round(r/12);
  if (_lavaSprites[key]) return _lavaSprites[key];
  const R = key*12, sz = Math.ceil(R*2.4), c = document.createElement('canvas'); c.width = c.height = sz; const g2 = c.getContext('2d');
  const g = g2.createRadialGradient(sz/2, sz/2, R*.2, sz/2, sz/2, R*1.15);
  g.addColorStop(0, '#ffd36b'); g.addColorStop(.45, '#ff7a1a'); g.addColorStop(.85, '#b3250a'); g.addColorStop(1, 'rgba(120,20,5,0)');
  g2.fillStyle = g; g2.beginPath(); g2.arc(sz/2, sz/2, R*1.15, 0, 7); g2.fill();
  return (_lavaSprites[key] = {c, sz, R});
}
function drawTerrain(){
  const t = performance.now();
  const vx0 = player.x - W/zoom/2 - 220, vx1 = player.x + W/zoom/2 + 220, vy0 = player.y - H/zoom/2 - 220, vy1 = player.y + H/zoom/2 + 220;
  const inV = (x, y, r) => x + r > vx0 && x - r < vx1 && y + r > vy0 && y - r < vy1;
  for (const sc of scorches){ ctx.globalAlpha = Math.max(0, sc.life)*.5; ctx.fillStyle = '#1a0d08'; ctx.beginPath(); ctx.arc(sc.x, sc.y, sc.r, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  if (mapId === 'hielo'){ ctx.strokeStyle = 'rgba(200,235,255,.07)'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i < 40; i++){ const x = (i*397)%WORLD, y = (i*811)%WORLD; ctx.moveTo(x, y); ctx.lineTo(x + 90, y + 40); ctx.lineTo(x + 140, y + 20); } ctx.stroke(); }
  for (const l of lavas){
    if (!inV(l.x, l.y, l.r*1.3)) continue;
    const pulse = 1 + Math.sin(t/500 + l.ph)*.04, sp = lavaSprite(l.r), k = l.r*pulse/sp.R, dsz = sp.sz*k;
    ctx.drawImage(sp.c, l.x - dsz/2, l.y - dsz/2, dsz, dsz);
    ctx.strokeStyle = 'rgba(255,220,140,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(l.x, l.y, l.r*.6*(1 + Math.sin(t/300 + l.ph)*.08), 0, 7); ctx.stroke();
  }
  for (const o of rocks){
    if (!inV(o.x, o.y, o.r*1.2)) continue;
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot);
    ctx.fillStyle = o.dark ? '#3a2a2a' : '#363b52'; ctx.strokeStyle = o.dark ? '#6a4a44' : '#5b6285'; ctx.lineWidth = 6;
    ctx.beginPath(); for (let i = 0; i < o.sides; i++){ const a = i/o.sides*PI2, rr = o.r*(.88 + ((i*37 + o.x|0)%7)/40); ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a)*rr, Math.sin(a)*rr); } ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.arc(o.r*.25, -o.r*.2, o.r*.22, 0, 7); ctx.arc(-o.r*.3, o.r*.25, o.r*.15, 0, 7); ctx.fill();
    ctx.restore();
  }
  for (const w of walls){
    if (!inV(w.x + w.w/2, w.y + w.h/2, Math.max(w.w, w.h)/2 + 20)) continue;
    ctx.fillStyle = 'rgba(110,231,255,.16)'; ctx.fillRect(w.x, w.y, w.w, w.h);
    ctx.strokeStyle = '#8ff0ff'; ctx.lineWidth = 4; ctx.strokeRect(w.x, w.y, w.w, w.h);
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2; ctx.beginPath(); if (w.w > w.h){ ctx.moveTo(w.x + 12, w.y + 10); ctx.lineTo(w.x + w.w*.45, w.y + 10); } else { ctx.moveTo(w.x + 10, w.y + 12); ctx.lineTo(w.x + 10, w.y + w.h*.45); } ctx.stroke();
  }
  // colapso: zona segura
  if (activeEvent && activeEvent.kind === 'colapso'){
    const ev = activeEvent; ctx.save(); ctx.beginPath(); ctx.rect(-4000, -4000, WORLD + 8000, WORLD + 8000); ctx.arc(ev.cx, ev.cy, ev.R, 0, PI2, true); ctx.fillStyle = 'rgba(255,40,70,' + (.16 + Math.sin(t/200)*.04) + ')'; ctx.fill('evenodd'); ctx.restore();
    ctx.strokeStyle = '#ff3b6b'; ctx.lineWidth = 6; ctx.setLineDash([26, 16]); ctx.beginPath(); ctx.arc(ev.cx, ev.cy, ev.R, 0, 7); ctx.stroke(); ctx.setLineDash([]);
  }
  if (run.mode === 'ultimo' && run.zone){
    const Z = run.zone, t = performance.now(); ctx.save(); ctx.beginPath(); ctx.rect(-4000, -4000, WORLD + 8000, WORLD + 8000); ctx.arc(Z.cx, Z.cy, Z.R, 0, PI2, true); ctx.fillStyle = 'rgba(150,60,255,' + (.2 + Math.sin(t/260)*.05) + ')'; ctx.fill('evenodd'); ctx.restore();
    ctx.save(); ctx.shadowColor = '#b58bff'; ctx.shadowBlur = 18; ctx.strokeStyle = '#d9c4ff'; ctx.lineWidth = 7; ctx.setLineDash([34, 18]); ctx.lineDashOffset = -t/40; ctx.beginPath(); ctx.arc(Z.cx, Z.cy, Z.R, 0, 7); ctx.stroke(); ctx.restore();
  }
}
function drawEventObjs(){
  const t = performance.now()/1000;
  for (const m of mines){
    const arm = m.fuse >= 0, pulse = arm ? (Math.floor(m.fuse/2) % 2) : Math.sin(m.t)*.5 + .5, R = 15;
    if (arm){ ctx.fillStyle = 'rgba(255,79,216,.12)'; ctx.beginPath(); ctx.arc(m.x, m.y, 130, 0, 7); ctx.fill(); }
    ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.t*.3); ctx.fillStyle = '#2a1030'; ctx.strokeStyle = '#ff4fd8'; ctx.lineWidth = 2.5;
    ctx.beginPath(); for (let i = 0; i < 12; i++){ const a = i/12*PI2, r = i % 2 ? R*.75 : R*1.25; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a)*r, Math.sin(a)*r); } ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = arm ? (pulse ? '#fff' : '#ff4fd8') : 'rgba(255,79,216,' + (.4 + pulse*.6) + ')'; ctx.beginPath(); ctx.arc(0, 0, R*.38, 0, 7); ctx.fill(); ctx.restore();
  }
  const ev = activeEvent;
  if (ev && ev.kind === 'agujero'){
    const grow = Math.min(1, ev.t/180) * Math.min(1, (ev.dur - ev.t)/120), x = ev.hx, y = ev.hy, R = ev.HR;
    ctx.save(); ctx.globalAlpha = .1 + .08*Math.sin(t*2); ctx.strokeStyle = '#9d6bff'; ctx.lineWidth = 2; ctx.setLineDash([10, 16]); ctx.lineDashOffset = t*30; ctx.beginPath(); ctx.arc(x, y, R*grow, 0, 7); ctx.stroke(); ctx.restore();
    for (let k = 0; k < 3; k++){ ctx.save(); ctx.translate(x, y); ctx.rotate(t*(.6 + k*.3) + k*2); ctx.scale(1, .38); ctx.strokeStyle = ['#b58bff', '#ff8fe0', '#7fd8ff'][k]; ctx.globalAlpha = .55 - k*.1; ctx.lineWidth = 10 - k*2.5; ctx.beginPath(); ctx.arc(0, 0, (110 + k*34)*grow, 0, 7); ctx.stroke(); ctx.restore(); }
    const g = ctx.createRadialGradient(x, y, 0, x, y, 100*grow + 1); g.addColorStop(0, '#000'); g.addColorStop(.55, '#000'); g.addColorStop(1, 'rgba(60,20,110,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 100*grow + 1, 0, 7); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.globalAlpha = .5; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 62*grow, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  }
  if (ev && ev.kind === 'mercader' && !ev.got){
    const x = ev.mx, y = ev.my; ctx.save(); ctx.translate(x, y + Math.sin(t*2)*4);
    ctx.globalAlpha = .18 + .08*Math.sin(t*3); ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.arc(0, 0, 90, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = '#ffd84a'; ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.lineDashOffset = -t*20; ctx.beginPath(); ctx.arc(0, 0, 90, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#e8d9a8'; ctx.strokeStyle = '#0b1020'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-46, -16); ctx.lineTo(30, -22); ctx.lineTo(48, 0); ctx.lineTo(30, 22); ctx.lineTo(-46, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c0902a'; for (const [bx, by] of [[-30, -34], [-6, -36], [-30, 34], [-6, 36]]){ ctx.fillRect(bx - 10, by - 9, 20, 18); ctx.strokeRect(bx - 10, by - 9, 20, 18); }
    ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.ellipse(26, 0, 10, 7, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7dff9a'; ctx.fillRect(-52, -5, 8, 10);
    ctx.restore(); label('MERCADER', x, y - 62, 'bold 12px system-ui', '#ffd84a', 'center', 3);
  }
}
function drawMeteors(){
  for (const m of meteors){
    const k = Math.min(1, m.t/m.warn);
    if (m.t < m.warn){
      ctx.fillStyle = 'rgba(255,60,30,' + (.08 + k*.18) + ')'; ctx.beginPath(); ctx.arc(m.x, m.y, m.R, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,120,70,' + (.4 + .4*Math.abs(Math.sin(m.t*.3))) + ')'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(m.x, m.y, m.R, 0, 7); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,200,150,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(m.x, m.y, m.R*(1-k), 0, 7); ctx.stroke();
      const fy = m.y - (1-k)*(1-k)*900, fr = 14 + k*16;
      ctx.fillStyle = 'rgba(255,150,60,.35)'; ctx.beginPath(); ctx.moveTo(m.x - fr*.8, fy); ctx.lineTo(m.x, fy - 160 - (1-k)*160); ctx.lineTo(m.x + fr*.8, fy); ctx.fill();
      ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.arc(m.x, fy, fr, 0, 7); ctx.fill(); ctx.fillStyle = '#fff4c8'; ctx.beginPath(); ctx.arc(m.x, fy, fr*.5, 0, 7); ctx.fill();
    }
  }
}
// v23: jefes como naves capitales (nariz hacia +x, giran hacia el jugador; piezas que saltan según el daño)
const BHULL = '#6b7595', BDARK = '#262d44', BLITE = '#a9b3cf';
function bpoly(pts, r, fill, stroke, mir){
  for (const m of (mir ? [1, -1] : [1])){ ctx.beginPath(); pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0]*r, p[1]*r*m)); ctx.closePath(); if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke !== false) ctx.stroke(); }
}
function bflames(B, pts, wd){
  const sp = Math.hypot(B.vx || 0, B.vy || 0), L = B.r*(.28 + Math.min(1, sp/3.5)*.7)*(.85 + .15*Math.sin(B.t*.5)); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const p of pts){ const x = p[0]*B.r, y = p[1]*B.r, w = wd*B.r; ctx.fillStyle = 'rgba(255,140,40,.8)'; ctx.beginPath(); ctx.moveTo(x, y - w); ctx.lineTo(x - L, y); ctx.lineTo(x, y + w); ctx.fill(); ctx.fillStyle = 'rgba(190,230,255,.95)'; ctx.beginPath(); ctx.moveTo(x, y - w*.5); ctx.lineTo(x - L*.55, y); ctx.lineTo(x, y + w*.5); ctx.fill(); }
  ctx.restore();
}
function specterHull(r, fill){ bpoly([[1.25, 0], [-.1, .3], [-1.0, 1.0], [-.7, .15], [-.95, 0], [-.7, -.15], [-1.0, -1.0], [-.1, -.3]], r, fill); }
function drawBoss(B){
  const fl = B.hit ? '#fff' : null, r = B.r, d = 1 - B.hp/B.maxHp;
  { const tg = Math.atan2(player.y - B.y, player.x - B.x), df = Math.atan2(Math.sin(tg - (B.fa || 0)), Math.cos(tg - (B.fa || 0))); B.fa = (B.fa || 0) + df*.04; }
  ctx.save(); ctx.translate(B.x, B.y);
  ctx.strokeStyle = '#0b1020'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  const M = fl || BHULL, D2 = fl || BDARK, T = fl || B.color;
  switch (B.kind){
    case 'abismo': {
      const pulse = 1 + Math.sin(B.t*.05)*.05;
      ctx.globalAlpha = .2; ctx.fillStyle = B.color; ctx.beginPath(); ctx.arc(0, 0, r*1.9*pulse, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      for (let i = 0; i < 3; i++){ ctx.save(); ctx.rotate(B.rot*(i%2 ? -1.6 : 1.3) + i); ctx.strokeStyle = fl || ['#8a5cff','#b58bff','#5b32d6'][i]; ctx.lineWidth = 6 - i; ctx.globalAlpha = .75; ctx.beginPath(); ctx.ellipse(0, 0, r*(1.3 + i*.16), r*(.55 + i*.1), 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = fl || '#d9c4ff'; ctx.beginPath(); ctx.arc(r*(1.3 + i*.16), 0, 8, 0, 7); ctx.fill(); ctx.restore(); }
      ctx.rotate(B.fa); bflames(B, [[-.95, -.25], [-.95, .25]], .09);
      const g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, '#05030f'); g.addColorStop(.6, '#241250'); g.addColorStop(1, fl || '#7a4cf0');
      ctx.strokeStyle = fl || '#d9c4ff'; ctx.lineWidth = 5; bpoly([[1.15, 0], [.35, .5], [-.2, 1.05], [-.5, .45], [-1.0, .32], [-1.0, -.32], [-.5, -.45], [-.2, -1.05], [.35, -.5]], r, fl || g);
      ctx.strokeStyle = '#0b1020'; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(.1*r, 0, r*.34*pulse, 0, 7); ctx.fill(); ctx.strokeStyle = fl || '#b58bff'; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(.1*r + Math.cos(B.t*.03)*r*.1, Math.sin(B.t*.03)*r*.1, r*.07, 0, 7); ctx.fill();
      break; }
    case 'matriarca': {
      ctx.rotate(B.fa); bflames(B, [[-1.5, 0]], .12);
      // alas translúcidas
      ctx.globalAlpha = .75; bpoly([[.25, .35], [-.2, 1.35], [-1.0, 1.1], [-.7, .35]], r, fl || '#fff0b8', true, true); ctx.globalAlpha = 1;
      // abdomen segmentado
      [[-.95, .5], [-1.35, .38]].forEach((q, i) => { ctx.fillStyle = fl || (i ? '#d98a10' : '#f0a420'); ctx.beginPath(); ctx.arc(q[0]*r, 0, q[1]*r, 0, 7); ctx.fill(); ctx.stroke(); });
      for (let i = 0; i < 5; i++){ const a = B.t*.03 + i*1.7, px = (-.95 - (i%2)*.4)*r, py = Math.sin(a)*r*.22; ctx.fillStyle = 'rgba(255,240,170,' + (.5 + .4*Math.sin(B.t*.1 + i)) + ')'; ctx.beginPath(); ctx.arc(px, py, r*.07, 0, 7); ctx.fill(); }
      ctx.fillStyle = fl || '#ffb020'; ctx.beginPath(); ctx.arc(-.1*r, 0, r*.62, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = fl || '#ffd36b'; for (let i = 0; i < 6; i++){ const a = i/6*PI2 + B.rot, cx2 = -.1*r + Math.cos(a)*r*.36, cy2 = Math.sin(a)*r*.36; ctx.beginPath(); ctx.arc(cx2, cy2, r*.14, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.stroke(); }
      ctx.fillStyle = fl || '#8a4b00'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(.7*r, 0, r*.38, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ff5030'; ctx.beginPath(); ctx.arc(.82*r, -.16*r, r*.08, 0, 7); ctx.arc(.82*r, .16*r, r*.08, 0, 7); ctx.fill();
      ctx.strokeStyle = fl || '#8a4b00'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(.98*r, -.12*r); ctx.lineTo(1.3*r, -.3*r); ctx.moveTo(.98*r, .12*r); ctx.lineTo(1.3*r, .3*r); ctx.stroke();
      break; }
    case 'espectro': {
      ctx.rotate(B.fa); ctx.globalAlpha = .55 + Math.sin(B.t*.08)*.15; bflames(B, [[-.9, -.12], [-.9, .12]], .08);
      ctx.strokeStyle = fl || '#e9ffff'; ctx.lineWidth = 5; specterHull(r, fl || `hsla(${(B.t*3)%360}, 90%, 62%, .92)`);
      ctx.strokeStyle = '#0b1020'; ctx.globalAlpha = .75; bpoly([[.9, 0], [-.05, .16], [-.55, .0], [-.05, -.16]], r, fl || '#0a1a28'); ctx.globalAlpha = 1;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(.35*r, 0, r*.2, r*.06, 0, 0, 7); ctx.fill();
      break; }
    case 'faro': {
      ctx.rotate(B.fa); bflames(B, [[-.8, -.55], [-.8, .55]], .1);
      ctx.fillStyle = fl || '#d9b84a'; for (const m of [1, -1]){ bpoly([[.5, .55*m], [.2, 1.0*m], [-.8, 1.0*m], [-1.0, .55*m]], r, fl || '#d9b84a'); }
      ctx.fillStyle = fl || '#fff2a8'; ctx.beginPath(); ctx.arc(0, 0, r*.95, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = fl || '#d9b84a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, r*.7, 0, 7); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.rotate(B.rot*5 - B.fa); ctx.fillStyle = fl || '#fffbe0'; for (let i = 0; i < 4; i++){ ctx.rotate(PI2/4); ctx.fillRect(r*.45, -9, r*.55, 18); ctx.strokeRect(r*.45, -9, r*.55, 18); ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.arc(r*1.02, 0, 7, 0, 7); ctx.fill(); ctx.fillStyle = fl || '#fffbe0'; } ctx.restore();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, r*.25, 0, 7); ctx.fill(); ctx.strokeStyle = '#ffd84a'; ctx.lineWidth = 3; ctx.stroke();
      break; }
    default: { // coloso: acorazado
      ctx.rotate(B.fa); bflames(B, [[-1.1, -.25], [-1.1, 0], [-1.1, .25]], .1);
      for (const m of [1, -1]) bpoly([[.1, .55*m], [-.2, 1.1*m], [-.85, 1.1*m], [-.95, .55*m]], r, T);
      bpoly([[1.3, 0], [.85, .42], [.2, .62], [-.9, .58], [-1.15, .34], [-1.15, -.34], [-.9, -.58], [.2, -.62], [.85, -.42]], r, M);
      ctx.fillStyle = fl || BLITE; ctx.fillRect(-.2*r, -.46*r, .9*r, .1*r); ctx.fillRect(-.2*r, .36*r, .9*r, .1*r);
      ctx.fillStyle = D2; ctx.fillRect(-.85*r, -.16*r, .5*r, .32*r); ctx.strokeRect(-.85*r, -.16*r, .5*r, .32*r); ctx.fillStyle = '#ff6a50'; ctx.fillRect(-.62*r, -.05*r, .2*r, .1*r);
      const tp = [[.7, 0], [.2, .28], [.2, -.28], [-.35, .32], [-.35, -.32]], ta = Math.atan2(player.y - B.y, player.x - B.x) - B.fa;
      tp.forEach((q, i) => { const x = q[0]*r, y = q[1]*r;
        if (d > .18 + i*.14){ ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.beginPath(); ctx.arc(x, y, r*.13, 0, 7); ctx.fill(); if (B.t%6 < 3){ ctx.fillStyle = 'rgba(255,150,50,.7)'; ctx.beginPath(); ctx.arc(x + Math.cos(B.t + i)*3, y, r*.05, 0, 7); ctx.fill(); } return; }
        ctx.save(); ctx.translate(x, y); ctx.fillStyle = fl || BLITE; ctx.beginPath(); ctx.arc(0, 0, r*.15, 0, 7); ctx.fill(); ctx.stroke(); ctx.rotate(ta); ctx.fillStyle = D2; ctx.fillRect(0, -r*.04, r*.3, r*.08); ctx.strokeRect(0, -r*.04, r*.3, r*.08); ctx.restore(); });
      break; }
  }
  // daño: grietas y brasas según la vida restante
  if (d > .25 && !fl){ ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 3; for (let i = 0; i < Math.floor(d*7); i++){ const a = i*2.4 + 1, x = Math.cos(a)*r*(.2 + (i%3)*.18), y = Math.sin(a)*r*(.2 + (i%3)*.18); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a + 1)*r*.22, y + Math.sin(a + 1)*r*.22); ctx.lineTo(x + Math.cos(a - .4)*r*.3, y + Math.sin(a - .4)*r*.3 + 4); ctx.stroke(); }
    if (d > .5 && B.t%8 < 5){ ctx.fillStyle = 'rgba(255,140,40,.55)'; for (let i = 0; i < 3; i++){ const a = i*2.1 + B.t*.005; ctx.beginPath(); ctx.arc(Math.cos(a)*r*.5, Math.sin(a)*r*.5, 3 + (B.t + i*3)%5, 0, 7); ctx.fill(); } } }
  ctx.restore();
  // fantasmas del Espectro y destino del salto
  for (const g of (B.ghosts || [])){ ctx.save(); ctx.globalAlpha = g.life*.35; ctx.translate(g.x, g.y); ctx.rotate(B.fa || 0); ctx.strokeStyle = 'rgba(0,0,0,0)'; specterHull(B.r, B.color); ctx.restore(); }
  if (B.warnPos){ const k = 1 - B.warn/45; ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.globalAlpha = .4 + k*.5; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.arc(B.warnPos.x, B.warnPos.y, B.r*(1.4 - k*.4), 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = B.color; ctx.globalAlpha = .15 + k*.25; ctx.beginPath(); ctx.arc(B.warnPos.x, B.warnPos.y, B.r, 0, 7); ctx.fill(); ctx.restore(); }
  // rayos del Faro
  for (const bm of (B.beams || [])){
    const firing = bm.t >= bm.warn, ex = B.x + Math.cos(bm.ang)*1800, ey = B.y + Math.sin(bm.ang)*1800;
    ctx.save(); ctx.lineCap = 'butt';
    if (!firing){ const k = bm.t/bm.warn; ctx.globalAlpha = .25 + .35*Math.abs(Math.sin(bm.t*.3)); ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 3 + k*6; ctx.setLineDash([22, 14]); ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(ex, ey); ctx.stroke(); }
    else { const f = Math.min(1, (bm.warn + bm.dur - bm.t)/12, (bm.t - bm.warn)/4 + .3);
      ctx.globalAlpha = .28*f; ctx.strokeStyle = '#ffd84a'; ctx.lineWidth = 92; ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.globalAlpha = .95*f; ctx.strokeStyle = '#fffbe0'; ctx.lineWidth = 40; ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 16; ctx.stroke(); }
    ctx.restore();
  }
  if (B.hit) B.hit--;
}
const _shapeSprites = new Map();
function flashOf(c){ const f = document.createElement('canvas'); f.width = c.width; f.height = c.height; const g = f.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,255,255,.82)'; g.fillRect(0, 0, f.width, f.height); return f; }
// v18: formas facetadas tipo gema/cristal (3 = púa estrellada, 4 = cubo-gema, 5/6 = cristal con núcleo)
function shapeSprite(color, sides, R, flash){
  const r = Math.round(R), key = color + '|' + sides + '|' + r + (flash ? 'f' : ''); let sp = _shapeSprites.get(key); if (sp) return sp;
  if (flash){ const base = shapeSprite(color, sides, R); sp = {c: flashOf(base.c), sz: base.sz}; _shapeSprites.set(key, sp); return sp; }
  const sz = r*2 + 18, c = document.createElement('canvas'); c.width = c.height = sz; const g = c.getContext('2d'), m = sz/2;
  let seed = 7; for (const ch of key) seed = (seed*31 + ch.charCodeAt(0)) >>> 0; const rnd = () => { seed = (seed*1664525 + 1013904223) >>> 0; return seed/4294967296; };
  const OUT = 'rgba(8,10,24,.82)', lw = Math.max(2, r*.09); g.lineJoin = 'round'; g.lineCap = 'round'; g.translate(m, m);
  const glow = (x, y, rad, a = 1) => { const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, 'rgba(255,255,255,' + a + ')'); gr.addColorStop(.5, shade(color, .35)); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); };
  if (sides === 4){            // ORBE de energía con anillo orbital
    g.strokeStyle = OUT; g.lineWidth = lw*1.9; g.beginPath(); g.ellipse(0, 0, r*1.08, r*.36, -.45, Math.PI, 6.2832); g.stroke(); g.strokeStyle = shade(color, .45); g.lineWidth = lw*.9; g.beginPath(); g.ellipse(0, 0, r*1.08, r*.36, -.45, Math.PI, 6.2832); g.stroke();
    const gr = g.createRadialGradient(-r*.3, -r*.35, r*.05, 0, 0, r*.86); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, shade(color, .3)); gr.addColorStop(1, shade(color, -.5)); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r*.82, 0, 7); g.fill(); g.strokeStyle = OUT; g.lineWidth = lw; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(-r*.3, -r*.38, r*.2, r*.11, -.6, 0, 7); g.fill();
    g.strokeStyle = OUT; g.lineWidth = lw*1.9; g.beginPath(); g.ellipse(0, 0, r*1.08, r*.36, -.45, 0, Math.PI); g.stroke(); g.strokeStyle = shade(color, .55); g.lineWidth = lw*.9; g.beginPath(); g.ellipse(0, 0, r*1.08, r*.36, -.45, 0, Math.PI); g.stroke();
  } else if (sides === 3){     // MINA espinosa
    const n = 8;
    for (let i = 0; i < n; i++){ const a = i/n*6.2832 + .39, w = .2; g.beginPath(); g.moveTo(Math.cos(a - w)*r*.5, Math.sin(a - w)*r*.5); g.lineTo(Math.cos(a)*r*1.0, Math.sin(a)*r*1.0); g.lineTo(Math.cos(a + w)*r*.5, Math.sin(a + w)*r*.5); g.closePath(); g.fillStyle = shade(color, -.1); g.fill(); g.strokeStyle = OUT; g.lineWidth = lw; g.stroke(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(Math.cos(a)*r*.9, Math.sin(a)*r*.9, r*.06, 0, 7); g.fill(); }
    const gr = g.createRadialGradient(-r*.2, -r*.25, r*.05, 0, 0, r*.62); gr.addColorStop(0, '#6a7690'); gr.addColorStop(1, '#262d40'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r*.62, 0, 7); g.fill(); g.strokeStyle = OUT; g.lineWidth = lw; g.stroke();
    g.strokeStyle = shade(color, .2); g.lineWidth = lw*.6; g.beginPath(); g.arc(0, 0, r*.46, 0, 7); g.stroke(); glow(0, 0, r*.3);
  } else if (sides === 5){     // ASTEROIDE con vetas de cristal
    const n = 11, pts = []; for (let i = 0; i < n; i++){ const a = i/n*6.2832, k = .76 + rnd()*.24; pts.push([Math.cos(a)*r*k, Math.sin(a)*r*k]); }
    const path = () => { g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); };
    const gr = g.createLinearGradient(-r, -r, r, r); gr.addColorStop(0, '#8d94a8'); gr.addColorStop(1, '#3a4152'); path(); g.fillStyle = gr; g.fill(); g.strokeStyle = OUT; g.lineWidth = lw*1.2; g.stroke();
    for (let i = 0; i < 4; i++){ const cx = (rnd() - .5)*r*1.0, cy = (rnd() - .5)*r*1.0, cr = r*(.1 + rnd()*.12); g.fillStyle = 'rgba(20,24,36,.4)'; g.beginPath(); g.arc(cx, cy, cr, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx - 1, cy - 1, cr, 3.4, 5.6); g.stroke(); }
    for (let i = 0; i < 3; i++){ const a = i/3*6.2832 + rnd(), d = r*.5, x0 = Math.cos(a)*d*.5, y0 = Math.sin(a)*d*.5, L = r*.42; g.save(); g.translate(x0, y0); g.rotate(a); g.beginPath(); g.moveTo(L, 0); g.lineTo(L*.2, r*.11); g.lineTo(-L*.3, 0); g.lineTo(L*.2, -r*.11); g.closePath(); g.fillStyle = color; g.fill(); g.strokeStyle = OUT; g.lineWidth = lw*.8; g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.moveTo(L*.8, 0); g.lineTo(L*.2, -r*.06); g.lineTo(L*.2, 0); g.closePath(); g.fill(); g.restore(); }
  } else {                     // NODO: núcleo hexagonal con anillo orbital
    g.strokeStyle = OUT; g.lineWidth = r*.26; for (let i = 0; i < 3; i++){ const a0 = i/3*6.2832 + .25; g.beginPath(); g.arc(0, 0, r*.82, a0, a0 + 1.65); g.stroke(); }
    g.strokeStyle = shade(color, .15); g.lineWidth = r*.15; for (let i = 0; i < 3; i++){ const a0 = i/3*6.2832 + .25; g.beginPath(); g.arc(0, 0, r*.82, a0, a0 + 1.65); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(Math.cos(a0 + .82)*r*.82, Math.sin(a0 + .82)*r*.82, r*.05, 0, 7); g.fill(); }
    g.strokeStyle = OUT; g.lineWidth = r*.09; for (let i = 0; i < 3; i++){ const a = i/3*6.2832 + 1.07; g.beginPath(); g.moveTo(Math.cos(a)*r*.38, Math.sin(a)*r*.38); g.lineTo(Math.cos(a)*r*.74, Math.sin(a)*r*.74); g.stroke(); }
    g.beginPath(); for (let i = 0; i < 6; i++){ const a = i/6*6.2832; g[i ? 'lineTo' : 'moveTo'](Math.cos(a)*r*.46, Math.sin(a)*r*.46); } g.closePath();
    const gr = g.createRadialGradient(-r*.12, -r*.15, 0, 0, 0, r*.5); gr.addColorStop(0, shade(color, .55)); gr.addColorStop(1, shade(color, -.35)); g.fillStyle = gr; g.fill(); g.strokeStyle = OUT; g.lineWidth = lw; g.stroke(); glow(0, 0, r*.3, .95);
  }
  sp = {c, sz}; if (_shapeSprites.size > 300) _shapeSprites.clear(); _shapeSprites.set(key, sp); return sp;
}
const _bodySprites = new Map();
const ng = (n, rx, ry, o = 0, cx = 0) => Array.from({length: n}, (_, i) => [cx + Math.cos(o + i/n*6.2832)*rx, Math.sin(o + i/n*6.2832)*ry]);
const SLIM = [[1.0, 0], [.4, .14], [-.95, .14], [-.95, -.14], [.4, -.14]];
const SHIP = {
  dart:    {wings: [[[.25, .18], [-.6, .98], [-.98, .98], [-.78, .16]]], fus: [[1.15, 0], [.6, .15], [.05, .27], [-.7, .25], [-.98, .15], [-.98, -.15], [-.7, -.25], [.05, -.27], [.6, -.15]], cock: .3, eng: [-.15, .15]},
  wide:    {wings: [[[.35, .2], [-.1, 1.02], [-.98, 1.02], [-.85, .18]], [[.68, .16], [.38, .62], [.16, .18]]], fus: [[1.1, 0], [.6, .17], [.05, .3], [-.7, .28], [-.98, .17], [-.98, -.17], [-.7, -.28], [.05, -.3], [.6, -.17]], cock: .32, eng: [-.2, 0, .2]},
  heavy:   {wings: [[[.1, .45], [-.3, 1.0], [-.9, 1.0], [-.8, .42]]], fus: [[1.0, 0], [.62, .38], [-.2, .5], [-.95, .42], [-.95, -.42], [-.2, -.5], [.62, -.38]], cock: .3, eng: [-.28, 0, .28]},
  lancer:  {wings: [[[-.05, .14], [-.78, .72], [-1.0, .74], [-.86, .14]]], fus: [[1.3, 0], [.5, .1], [-.2, .18], [-.95, .2], [-1, .1], [-1, -.1], [-.95, -.2], [-.2, -.18], [.5, -.1]], cock: .55, eng: [0]},
  carrier: {wings: [[[.1, .3], [-.2, .62], [-.8, .62], [-.8, .28]]], bays: [[-.15, .8, .27]], fus: [[.95, 0], [.55, .3], [-.2, .4], [-.8, .32], [-.95, .15], [-.95, -.15], [-.8, -.32], [-.2, -.4], [.55, -.3]], cock: .38, eng: [-.14, .14]},
  // v22: cascos nuevos
  delta:   {wings: [[[.55, .1], [-.98, 1.02], [-.98, .1]]], fus: [[1.0, 0], [.3, .2], [-.95, .2], [-.95, -.2], [.3, -.2]], cock: .3, eng: [-.2, .2], rim: 1},
  twin:    {wings: [[[.1, .12], [.1, .55], [-.55, .55], [-.55, .12]]], parts: [[[.95, .6], [.6, .72], [-.7, .74], [-.98, .64], [-.98, .46], [-.7, .42], [.6, .44]]], fus: [[1.05, 0], [.4, .16], [-.95, .16], [-.95, -.16], [.4, -.16]], cock: .45, ck: [.45, .22, .1], eng: [-.6, .6, 0]},
  needle:  {wings: [[[-.25, .08], [-.85, .5], [-1.02, .5], [-.95, .08]], [[.35, .06], [.1, .3], [-.05, .08]]], fus: [[1.45, 0], [.3, .08], [-.9, .15], [-1, .08], [-1, -.08], [-.9, -.15], [.3, -.08]], cock: .62, ck: [.62, .2, .075], eng: [0]},
  crescent:{wings: [[[.6, .2], [1.0, .98], [.55, .98], [-.2, .2]], [[-.45, .18], [-1.0, .82], [-1.02, .22]]], fus: [[1.0, 0], [.45, .2], [-.6, .26], [-.98, .15], [-.98, -.15], [-.6, -.26], [.45, -.2]], cock: .3, eng: [-.15, .15], rim: 1},
  fort:    {wings: [[[.35, .52], [.35, .95], [-.6, .95], [-.6, .52]]], fus: [[.98, .22], [.78, .5], [-.7, .56], [-.98, .4], [-.98, -.4], [-.7, -.56], [.78, -.5], [.98, -.22]], cock: .35, ck: [.4, .26, .15], eng: [-.3, 0, .3], rim: 1},
  hive:    {wings: [[[.0, .55], [.1, .9], [-.4, .96], [-.5, .55]]], bays: [[-.05, .85, .2], [-.55, .8, .17]], fus: ng(10, .88, .72), cock: .15, ck: [.2, .3, .2], eng: [-.25, .25], ex: -.84, rim: 1},
  manta:   {wings: [[[.75, .15], [.05, 1.05], [-.5, 1.0], [-.95, .42], [-.95, .12]]], bays: [[-.1, .62, .15]], fus: [[.9, 0], [.4, .22], [-.6, .24], [-.98, .12], [-.98, -.12], [-.6, -.24], [.4, -.22]], cock: .35, eng: [-.2, .2]},
  saucer:  {wings: [], fus: ng(16, .96, .74), cock: .1, ck: [.12, .36, .24], eng: [-.4, .4], ex: -.9, rim: 1},
  ring:    {wings: [], ring: .88, fus: ng(10, .58, .5), cock: .1, ck: [.1, .27, .17], eng: [-.25, .25], ex: -.8},
  spike:   {wings: [[[.15, .1], [.85, .9], [1.0, .74], [.4, .0]], [[-.1, .1], [-.8, .9], [-.98, .74], [-.4, .0]]], fus: ng(8, .55, .55, .39), cock: .1, ck: [.12, .3, .2], eng: [0], ex: -.6},
  orb:     {wings: [[[1.15, .1], [.6, .62], [.15, .52], [.4, .1]], [[-.15, .36], [-.9, .78], [-.9, .3]]], fus: ng(10, .62, .46, .31), cock: .22, ck: [.22, .24, .13], eng: [-.2, .2], ex: -.9},
};
const BRANCH_COL = {duo: '#4fd8ff', sniper: '#ffd84a', burst: '#ff8fe0', bastion: '#7dff9a', colmena: '#ffa94d', arsenal: '#ff5f6d'};
const _bc = {};
function branchCol(k){ k = k || 'base'; if (_bc[k] !== undefined) return _bc[k]; let cur = k, guard = 0; while (cur && !BRANCH_COL[cur] && guard++ < 6){ let par = null; for (const p in NEXT) if (NEXT[p].includes(cur)){ par = p; break; } cur = par; } return _bc[k] = BRANCH_COL[cur] || null; }
const KIND = {base: 'dart', duo: 'twin', sniper: 'needle', burst: 'crescent', bastion: 'fort', colmena: 'hive', arsenal: 'manta',
  rail: 'needle', espejo: 'orb', octo: 'spike', fulgor: 'orb', tempest: 'crescent', titan: 'heavy', horizonte: 'ring', artillera: 'heavy', rapaces: 'delta', halo: 'ring', cascada: 'crescent', vampiro: 'delta', bumeran: 'crescent', sombra: 'lancer', inferno: 'heavy', minador: 'saucer', laser: 'orb'};

// ---- v29: un casco único por clase ----
const FUS = (n, w, t = .6, back = -.98) => [[n, 0], [n*.5, w*.55], [.15, w], [-.5, w*.95], [back, w*t], [back, -w*t], [-.5, -w*.95], [.15, -w], [n*.5, -w*.55]];
const WG = (x0, x1, xt, span, tip, w0 = .2) => [[x0, w0], [xt, span], [xt - tip, span], [x1, w0]];
const PD = (x, y, len, w, nose = .7) => { const h = len/2; return [[x + h, y], [x + h*nose, y + w], [x - h*.8, y + w], [x - h, y + w*.55], [x - h, y - w*.55], [x - h*.8, y - w], [x + h*nose, y - w]]; };
const _ln = (g, r, pts, col, w, close) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0]*r, p[1]*r)); if (close) g.closePath(); g.stroke(); };
const _dot = (g, x, y, rad, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); };
const NS = {
  octo:    {wings: [], arms: {n: 8, len: 1.08, w: .13, a0: .39, tip: .5, tipDot: 1}, fus: ng(8, .5, .5, .39), cock: .1, ck: [.1, .28, .2], eng: [0], ex: -.55, noStripe: 1, noPanel: 1},
  fulgor:  {wings: [[[.6, .14], [.2, .55], [.55, .55], [-.2, 1.0], [-.1, .45], [-.4, .45], [-.6, .14]]], fus: FUS(1.0, .2, .7), cock: .4, eng: [-.2, .2], extra: (g, r, c, a, lw) => { _ln(g, r, [[.9, 0], [.5, .12], [.3, -.12], [-.1, .12], [-.3, -.12], [-.7, .1]], a, lw*.8); }},
  rail:    {wings: [WG(-.1, -.7, -.4, .4, .2, .1)], fus: FUS(.95, .22, .8), cock: .2, eng: [0], extra: (g, r, c, a, lw) => { g.fillStyle = '#10162a'; g.fillRect(-.7*r, -.07*r, 2.25*r, .14*r); g.strokeStyle = '#0b1020'; g.lineWidth = lw*.7; g.strokeRect(-.7*r, -.07*r, 2.25*r, .14*r); g.fillStyle = a; g.fillRect(-.6*r, -.025*r, 2.1*r, .05*r); }},
  espejo:  {wings: [WG(.35, -.35, 0, .85, .4, .26)], fus: [[1.0, 0], [.25, .3], [-.25, .3], [-1.0, 0], [-.25, -.3], [.25, -.3]], cock: 0, ck: [0, .2, .12], eng: [0], ex: -.95, noStripe: 1, extra: (g, r, c, a, lw) => { _ln(g, r, [[.7, -.1], [.2, .24]], 'rgba(255,255,255,.7)', lw); _ln(g, r, [[-.2, -.24], [-.7, .1]], 'rgba(255,255,255,.7)', lw); }},
  tempest: {wings: [], arms: {n: 3, len: 1.1, w: .3, a0: .2, tip: .3}, fus: ng(8, .42, .42), cock: .1, ck: [.1, .25, .18], eng: [0], ex: -.45, noStripe: 1, noPanel: 1},
  titan:   {wings: [], parts: [PD(.3, .78, .8, .18)], fus: [[1.0, .3], [.9, .6], [-.8, .7], [-1.0, .55], [-1.0, -.55], [-.8, -.7], [.9, -.6], [1.0, -.3]], cock: .6, ck: [.6, .22, .18], eng: [-.45, -.15, .15, .45], ex: -1.0, rim: 1, noStripe: 1},
  horizonte:{wings: [], ringE: [.98, .32], fus: ng(8, .42, .42), cock: .1, ck: [.1, .26, .18], eng: [-.15, .15], ex: -.85, noStripe: 1},
  artillera:{wings: [], parts: [PD(.25, .82, 1.1, .2, .6)], fus: FUS(1.15, .3, .85, -.95), cock: .6, ck: [.6, .2, .12], eng: [-.3, 0, .3], rim: 1},
  rapaces: {wings: [WG(.5, -.1, 1.1, .95, .12, .15), WG(-.2, -.95, -.5, .7, .35, .15)], fus: FUS(1.15, .2, .5), cock: .45, eng: [-.12, .12], extra: (g, r, c, a, lw) => { g.fillStyle = '#ffd65a'; g.strokeStyle = '#0b1020'; g.lineWidth = lw*.8; g.beginPath(); g.moveTo(1.15*r, 0); g.lineTo(.85*r, .08*r); g.lineTo(.85*r, -.08*r); g.closePath(); g.fill(); g.stroke(); }},
  halo:    {wings: [], ring: .92, rw: .08, fus: FUS(.62, .2, .8, -.6), cock: .2, ck: [.2, .18, .1], eng: [-.1, .1], ex: -.6, extra: (g, r, c, a, lw) => { g.strokeStyle = 'rgba(255,240,170,.7)'; g.lineWidth = lw*.5; g.beginPath(); g.arc(0, 0, r*.78, 0, 7); g.stroke(); }},
  cascada: {wings: [[[.5, .15], [.5, .4], [.2, .4], [.2, .7], [-.2, .7], [-.2, 1.0], [-.95, 1.0], [-.95, .15]]], fus: FUS(1.0, .2, .8), cock: .4, eng: [-.15, .15]},
  // --- v52: cascos de los poderes nuevos ---
  vampiro: {wings: [[[.55, .12], [.15, .5], [.45, .95], [-.05, .8], [-.2, 1.05], [-.5, .6], [-.75, .75], [-.85, .15]]], fus: FUS(1.05, .2, .65), cock: .3, ck: [.3, .15, .1], eng: [-.15, .15], extra: (g, r, c, a, lw) => { g.fillStyle = '#f4f7ff'; g.strokeStyle = '#0b1020'; g.lineWidth = lw*.6; for (const sy of [-1, 1]){ g.beginPath(); g.moveTo(1.0*r, sy*.06*r); g.lineTo(1.2*r, sy*.2*r); g.lineTo(.8*r, sy*.14*r); g.closePath(); g.fill(); g.stroke(); } _ln(g, r, [[.1, .2], [-.3, .5], [-.6, .3]], a, lw*.7); }},
  bumeran: {wings: [[[.95, .12], [.55, 1.0], [.25, 1.0], [.45, .5], [-.2, .35], [-.55, .18]]], fus: FUS(.8, .24, .8, -.75), cock: .25, ck: [.25, .17, .12], eng: [0], ex: -.75, extra: (g, r, c, a, lw) => { _ln(g, r, [[.9, .22], [.5, .9]], 'rgba(255,255,255,.65)', lw); _ln(g, r, [[.9, -.22], [.5, -.9]], 'rgba(255,255,255,.65)', lw); }},
  sombra:  {wings: [[[.75, .08], [-.95, 1.05], [-1.0, .35], [-.6, .12]]], fus: FUS(1.25, .13, .7), cock: .5, ck: [.5, .1, .06], eng: [0], noStripe: 1, extra: (g, r, c, a, lw) => { g.fillStyle = 'rgba(8,10,24,.55)'; g.beginPath(); g.moveTo(.6*r, 0); g.lineTo(-.7*r, .45*r); g.lineTo(-.85*r, 0); g.lineTo(-.7*r, -.45*r); g.closePath(); g.fill(); _ln(g, r, [[.9, 0], [-.8, 0]], a, lw*.5); }},
  inferno: {wings: [WG(-.1, -.8, -.5, .55, .5, .3)], parts: [PD(-.05, .58, 1.2, .2, .8)], fus: FUS(.9, .4, .85), cock: .1, ck: [.1, .2, .16], eng: [-.3, 0, .3], rim: 1, extra: (g, r, c, a, lw) => { g.fillStyle = '#20141a'; g.strokeStyle = '#0b1020'; g.lineWidth = lw*.8; g.beginPath(); g.arc(.95*r, 0, .2*r, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ff8a3c'; g.beginPath(); g.arc(.95*r, 0, .09*r, 0, 7); g.fill(); g.fillStyle = '#ffd84a'; for (const sy of [-1, 1]){ g.beginPath(); g.arc(-.3*r, sy*.58*r, .07*r, 0, 7); g.fill(); } }},
  glacial: {wings: [[[.85, .1], [.35, .95], [.15, .55], [-.35, 1.0], [-.55, .2]]], fus: FUS(1.0, .26, .7), cock: .2, ck: [.2, .16, .12], eng: [-.1, .1], extra: (g, r, c, a, lw) => { g.strokeStyle = '#effcff'; g.lineWidth = lw*.7; for (const sy of [-1, 1]){ g.beginPath(); g.moveTo(.35*r, sy*.9*r); g.lineTo(.2*r, sy*.55*r); g.lineTo(-.3*r, sy*.9*r); g.stroke(); } g.fillStyle = '#effcff'; g.beginPath(); g.moveTo(.75*r, 0); g.lineTo(.5*r, .12*r); g.lineTo(.25*r, 0); g.lineTo(.5*r, -.12*r); g.closePath(); g.fill(); }},
  espinas: {wings: [], fus: ng(8, .62, .6), cock: .1, ck: [.1, .22, .18], eng: [0], ex: -.6, noStripe: 1, extra: (g, r, c, a, lw) => { g.fillStyle = a; g.strokeStyle = '#0b1020'; g.lineWidth = lw*.7; for (let i = 0; i < 10; i++){ const an = i/10*Math.PI*2 + .15; g.beginPath(); g.moveTo(Math.cos(an - .14)*.6*r, Math.sin(an - .14)*.6*r); g.lineTo(Math.cos(an)*1.12*r, Math.sin(an)*1.12*r); g.lineTo(Math.cos(an + .14)*.6*r, Math.sin(an + .14)*.6*r); g.closePath(); g.fill(); g.stroke(); } }},
  marcador: {wings: [WG(.1, -.6, -.35, .5, .3, .12)], fus: FUS(1.2, .15, .7), cock: .05, ck: [.05, .14, .1], eng: [0], extra: (g, r, c, a, lw) => { g.strokeStyle = '#ff3b6b'; g.lineWidth = lw*.8; g.beginPath(); g.arc(.1*r, 0, .3*r, 0, 7); g.moveTo(-.35*r, 0); g.lineTo(.55*r, 0); g.moveTo(.1*r, -.45*r); g.lineTo(.1*r, .45*r); g.stroke(); }},
  impacto: {wings: [WG(-.1, -.9, -.6, .85, .6, .35)], parts: [PD(.4, .5, .6, .24, .8)], fus: FUS(.8, .46, .9), cock: -.1, ck: [-.1, .22, .16], eng: [-.3, 0, .3], rim: 1, extra: (g, r, c, a, lw) => { g.fillStyle = '#2a3350'; g.strokeStyle = '#0b1020'; g.lineWidth = lw*.9; g.beginPath(); g.rect(.78*r, -.5*r, .24*r, 1.0*r); g.fill(); g.stroke(); g.fillStyle = a; g.fillRect(.84*r, -.12*r, .12*r, .24*r); }},
  minador: {wings: [], arms: {n: 6, len: .98, w: .11, a0: .0, tip: .6, tipDot: 1}, fus: ng(10, .56, .56), cock: .15, ck: [.15, .24, .2], eng: [0], ex: -.55, noStripe: 1, noPanel: 1, extra: (g, r, c, a, lw) => { g.fillStyle = '#ff3b3b'; g.strokeStyle = '#0b1020'; g.lineWidth = lw*.6; g.beginPath(); g.arc(-.05*r, 0, .11*r, 0, 7); g.fill(); g.stroke(); }},
  laser:   {wings: [WG(.25, -.65, -.15, .85, .45, .15)], parts: [PD(.25, .5, 1.1, .13, .9)], fus: FUS(1.1, .17, .75), cock: .0, ck: [0, .15, .1], eng: [-.1, .1], extra: (g, r, c, a, lw) => { g.fillStyle = '#0a1830'; g.strokeStyle = '#0b1020'; g.lineWidth = lw*.7; g.beginPath(); g.arc(1.05*r, 0, .13*r, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#7ee8ff'; g.beginPath(); g.arc(1.07*r, 0, .07*r, 0, 7); g.fill(); _ln(g, r, [[.9, 0], [-.2, 0]], 'rgba(255,60,100,.8)', lw*.6); }},
};
const SHIPS = Object.assign({base: SHIP.dart, duo: SHIP.twin, sniper: SHIP.needle, burst: SHIP.crescent, bastion: SHIP.fort, colmena: SHIP.hive, arsenal: SHIP.manta}, NS);
const getShip = k => SHIPS[k] || SHIP[k] || SHIP.dart;
function shipKind(k){ k = k || 'base'; if (SHIPS[k]) return k; if (KIND[k]) return KIND[k]; const c = CLASSES[k]; return c.drone ? 'carrier' : (c.hp || 1) >= 1.5 ? 'heavy' : c.barrels.length >= 4 ? 'wide' : (c.dm >= 2.4 || c.sp >= 1.9) ? 'lancer' : 'dart'; }
// v21/v22: casco de nave (nariz hacia +x): alas del color del equipo, fuselaje metálico, cabina, toberas
function paintShip(g, r, color, kind, tier){
  const S = getShip(kind), acc = branchCol(kind) || '#9fb0d0', lw = Math.max(1.5, r*.1), T = (pts, fl, k = 1) => { g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0]*r*k, p[1]*r*k*(fl ? -1 : 1))); g.closePath(); };
  g.lineJoin = 'round'; g.lineCap = 'round';
  if (S.ring){ const rw = S.rw || .17; g.strokeStyle = '#0b1020'; g.lineWidth = r*(rw + .13); g.beginPath(); g.arc(0, 0, r*S.ring, 0, 7); g.stroke(); g.strokeStyle = color; g.lineWidth = r*rw; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = r*.04; g.beginPath(); g.arc(0, 0, r*(S.ring + .03), 3.5, 5.3); g.stroke();
    g.strokeStyle = '#0b1020'; g.lineWidth = r*.1; for (let i = 0; i < 4; i++){ const a = i*1.5708 + .785; g.beginPath(); g.moveTo(Math.cos(a)*r*.5, Math.sin(a)*r*.5); g.lineTo(Math.cos(a)*r*S.ring, Math.sin(a)*r*S.ring); g.stroke(); } }
  if (S.ringE){ g.save(); g.scale(1, S.ringE[1]/S.ringE[0]); for (const [c0, w0] of [['#0b1020', .3], [color, .17]]){ g.strokeStyle = c0; g.lineWidth = r*w0; g.beginPath(); g.arc(0, 0, r*S.ringE[0], 0, 7); g.stroke(); } g.restore(); }
  if (S.arcs){ for (const [c0, w0] of [['#0b1020', .3], [color, .17]]){ g.strokeStyle = c0; g.lineWidth = r*w0; for (let i = 0; i < 3; i++){ const a0 = i/3*6.2832 + .3; g.beginPath(); g.arc(0, 0, r*S.arcs, a0, a0 + 1.7); g.stroke(); } } }
  if (S.arms){ const A = S.arms; for (let i = 0; i < A.n; i++){ g.save(); g.rotate((A.a0 || 0) + i/A.n*6.2832); const L = A.len*r, w = A.w*r; g.beginPath(); g.moveTo(.2*r, -w); g.lineTo(L*.9, -w*(A.tip ?? .45)); g.lineTo(L, 0); g.lineTo(L*.9, w*(A.tip ?? .45)); g.lineTo(.2*r, w); g.closePath(); const gr = g.createLinearGradient(0, 0, L, 0); gr.addColorStop(0, shade(color, -.4)); gr.addColorStop(1, color); g.fillStyle = gr; g.fill(); g.strokeStyle = '#0b1020'; g.lineWidth = lw; g.stroke(); if (A.tipDot){ g.fillStyle = acc; g.beginPath(); g.arc(L*.93, 0, w*.45 + 1, 0, 7); g.fill(); } g.restore(); } }
  for (const fl of [false, true]){
    for (const w of S.wings){ T(w, fl); const gr = g.createLinearGradient(-r, 0, r*.4, 0); gr.addColorStop(0, shade(color, -.45)); gr.addColorStop(1, color); g.fillStyle = gr; g.fill(); g.strokeStyle = '#0b1020'; g.lineWidth = lw; g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.38)'; g.lineWidth = lw*.7; g.beginPath(); g.moveTo(w[0][0]*r, w[0][1]*r*(fl ? -1 : 1)); g.lineTo(w[1][0]*r, w[1][1]*r*(fl ? -1 : 1)); g.stroke(); }
    for (const p of (S.parts || [])){ T(p, fl); const pg = g.createLinearGradient(0, 0, 0, r*.8*(fl ? -1 : 1)); pg.addColorStop(0, '#d6deef'); pg.addColorStop(1, '#6d7898'); g.fillStyle = pg; g.fill(); g.strokeStyle = '#0b1020'; g.lineWidth = lw; g.stroke(); g.strokeStyle = color; g.lineWidth = r*.07; g.beginPath(); g.moveTo(p[0][0]*r*.7, p[0][1]*r*(fl ? -1 : 1)); g.lineTo(p[4][0]*r*.7, p[4][1]*r*(fl ? -1 : 1)); g.stroke(); }
    if (S.bays) for (const b of S.bays){ const by = b[1]*r*(fl ? -1 : 1); g.fillStyle = '#10162a'; g.beginPath(); g.arc(b[0]*r, by, b[2]*r, 0, 7); g.fill(); g.strokeStyle = '#0b1020'; g.lineWidth = lw; g.stroke(); g.fillStyle = color; g.beginPath(); g.arc(b[0]*r, by, b[2]*r*.55, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(b[0]*r - b[2]*r*.15, by - b[2]*r*.15, b[2]*r*.18, 0, 7); g.fill();
      if (!S.noStem){ g.strokeStyle = '#0b1020'; g.lineWidth = lw*1.4; g.beginPath(); g.moveTo(b[0]*r, by*.55); g.lineTo(b[0]*r, by*.8); g.stroke(); } }
  }
  T(S.fus); const fg = g.createLinearGradient(0, -r*.5, 0, r*.5), fc = S.fusCol || ['#f2f6ff', '#b4bdd6', '#7c87a4']; fg.addColorStop(0, fc[0]); fg.addColorStop(.5, fc[1]); fg.addColorStop(1, fc[2]); g.fillStyle = fg; g.fill(); g.strokeStyle = S.dark ? color : '#0b1020'; g.lineWidth = S.dark ? lw*1.4 : lw; g.stroke();
  if (S.rim){ T(S.fus, false, .74); g.strokeStyle = color; g.lineWidth = r*.07; g.stroke(); }
  else if (!S.noStripe){ g.strokeStyle = color; g.lineWidth = r*.09; g.beginPath(); g.moveTo(S.fus[0][0]*r*.7, 0); g.lineTo(-r*.8, 0); g.stroke(); }
  if (S.extra) S.extra(g, r, color, acc, lw);
  g.strokeStyle = 'rgba(8,10,24,.3)'; g.lineWidth = Math.max(1, r*.04); if (!S.noPanel) for (const x of [-.45, -.7]){ g.beginPath(); g.moveTo(x*r, -r*.16); g.lineTo(x*r, r*.16); g.stroke(); }
  const ck = S.ck || [S.cock, .26, .13];
  g.beginPath(); g.ellipse(ck[0]*r, 0, r*ck[1], r*ck[2], 0, 0, 7); const cg = g.createLinearGradient(0, -r*ck[2], 0, r*ck[2]); cg.addColorStop(0, '#e6f8ff'); cg.addColorStop(1, shade(acc, -.2)); g.fillStyle = cg; g.fill(); g.strokeStyle = '#0b1020'; g.lineWidth = lw*.8; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.ellipse(ck[0]*r + r*ck[1]*.25, -r*ck[2]*.3, r*ck[1]*.4, r*ck[2]*.28, 0, 0, 7); g.fill();
  const ex = S.ex || -.98;
  for (const ey of S.eng){ g.fillStyle = '#10162a'; g.fillRect((ex - .06)*r, ey*r - r*.07, r*.16, r*.14); g.strokeStyle = '#0b1020'; g.lineWidth = lw*.7; g.strokeRect((ex - .06)*r, ey*r - r*.07, r*.16, r*.14); g.fillStyle = '#ffb347'; g.fillRect((ex - .06)*r, ey*r - r*.035, r*.05, r*.07); }
  if (tier >= 2){ g.strokeStyle = 'rgba(255,214,90,.9)'; g.lineWidth = lw*.55; T(S.fus); g.stroke(); }
  if (tier >= 3){ g.fillStyle = '#ffd65a'; g.strokeStyle = '#0b1020'; g.lineWidth = lw*.7; g.beginPath(); g.moveTo(-r*.35, 0); g.lineTo(-r*.55, r*.09); g.lineTo(-r*.8, 0); g.lineTo(-r*.55, -r*.09); g.closePath(); g.fill(); g.stroke(); }
}
function bodySprite(color, R, flash, kind = 'dart', tier = 0){
  const key = color + '|' + Math.round(R) + '|' + kind + tier + (flash ? 'f' : ''); let sp = _bodySprites.get(key); if (sp) return sp;
  if (flash){ const base = bodySprite(color, R, false, kind, tier); sp = {c: flashOf(base.c), sz: base.sz}; _bodySprites.set(key, sp); return sp; }
  const r = Math.round(R), sz = Math.round(r*3) + 16, c = document.createElement('canvas'); c.width = c.height = sz; const g2 = c.getContext('2d'); g2.translate(sz/2, sz/2); paintShip(g2, r, color, kind, tier);
  sp = {c, sz}; if (_bodySprites.size > 400) _bodySprites.clear(); _bodySprites.set(key, sp); return sp;
}
function barrelPath(bl, y0, w){ ctx.beginPath(); ctx.moveTo(0, y0 - 2); ctx.lineTo(bl*.28, y0 - 2); ctx.lineTo(bl, y0 + w*.1); ctx.lineTo(bl, y0 + w*.9); ctx.lineTo(bl*.28, y0 + w + 2); ctx.lineTo(0, y0 + w + 2); ctx.closePath(); }
function drawTank(t){
  drawTank1(t);
  if (t.marked > 0 && !t.dead){ ctx.save(); ctx.strokeStyle = '#ff3b6b'; ctx.lineWidth = 2; const q = t.r + 12 + Math.sin(performance.now()/120)*2; ctx.beginPath(); ctx.arc(t.x, t.y, q, 0, 7); ctx.moveTo(t.x - q - 6, t.y); ctx.lineTo(t.x - q + 8, t.y); ctx.moveTo(t.x + q - 8, t.y); ctx.lineTo(t.x + q + 6, t.y); ctx.moveTo(t.x, t.y - q - 6); ctx.lineTo(t.x, t.y - q + 8); ctx.moveTo(t.x, t.y + q - 8); ctx.lineTo(t.x, t.y + q + 6); ctx.stroke(); ctx.restore(); }
  if (t.frozen > 0 && !t.dead){ ctx.save(); ctx.fillStyle = 'rgba(190,240,255,.38)'; ctx.strokeStyle = '#e6fbff'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i < 6; i++){ const a = i*Math.PI/3 + .5; ctx[i ? 'lineTo' : 'moveTo'](t.x + Math.cos(a)*(t.r + 8), t.y + Math.sin(a)*(t.r + 8)); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
}
function drawTank1(t){
  if (t.cloaked && !t.dead){ ctx.save(); ctx.globalAlpha = t === player || friend(t, player) ? .45 : .14; drawTank0(t); ctx.restore(); } else drawTank0(t);
}
function drawTank0(t){
  const cls = CLASSES[t.cls || 'base'], R = t.r;
  if (ACC.cb && t !== player && !t.pv && !t.dummy && !t.dead && !friend(t, player)){ ctx.save(); ctx.strokeStyle = '#ffa31a'; ctx.lineWidth = 3; ctx.setLineDash([9, 7]); ctx.lineDashOffset = -performance.now()/60; ctx.beginPath(); ctx.arc(t.x, t.y, R + 9, 0, 7); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(t.x + 5, t.y + 8, R*1.02, R*.92, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(t.x, t.y); ctx.rotate(t.angle);
  { const sp = Math.hypot(t.vx || 0, t.vy || 0), L = R*(.3 + Math.min(1, sp/8)*.95)*(.86 + .14*Math.sin(performance.now()/45 + t.x)), wd = R*.085; ctx.save(); ctx.globalCompositeOperation = 'lighter'; 
    const SK = getShip(shipKind(t.cls)), fx = (SK.ex || -.98)*R; for (const ey of SK.eng){ const fy = ey*R; ctx.fillStyle = engineCol(t) || 'rgba(255,140,40,.8)'; ctx.globalAlpha = .8; ctx.beginPath(); ctx.moveTo(fx, fy - wd); ctx.lineTo(fx - L, fy); ctx.lineTo(fx, fy + wd); ctx.fill(); ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(235,245,255,.95)'; ctx.beginPath(); ctx.moveTo(fx, fy - wd*.5); ctx.lineTo(fx - L*.55, fy); ctx.lineTo(fx, fy + wd*.5); ctx.fill(); }
    ctx.restore(); }
  for (const br of cls.barrels){
    ctx.save(); ctx.rotate(br.a); const bl = R + br.len - t.recoil*(br.d ? .6 : 1), y0 = br.o - br.w/2;
    barrelPath(bl, y0, br.w); const bg = ctx.createLinearGradient(0, y0, 0, y0 + br.w); bg.addColorStop(0, '#8993ad'); bg.addColorStop(.5, '#4d566e'); bg.addColorStop(1, '#2c3347'); ctx.fillStyle = bg; ctx.fill();
    ctx.strokeStyle = '#161b2c'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = t.color; ctx.globalAlpha = .85; ctx.fillRect(bl*.3, y0 + br.w*.42, bl*.62, Math.max(2, br.w*.16)); ctx.globalAlpha = 1;
    ctx.fillStyle = '#1a2036'; ctx.fillRect(Math.max(0, bl*.28 - 3), y0 - 1, 5, br.w + 2);
    ctx.fillStyle = '#1a2036'; ctx.fillRect(Math.max(0, bl - 7), y0 + br.w*.05, 7, br.w*.9); ctx.fillStyle = t.color; ctx.beginPath(); ctx.arc(bl, y0 + br.w/2, Math.max(2.5, br.w*.32), 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(bl, y0 + br.w/2, Math.max(1.2, br.w*.13), 0, 7); ctx.fill();
    ctx.restore();
  }
  { const sp = bodySprite(t.color, R, t.hit > 0, shipKind(t.cls), DEPTH[t.cls || 'base'] || 0); ctx.drawImage(sp.c, -sp.sz/2, -sp.sz/2); }
  ctx.restore();
  if (t.hit) t.hit--;
  if (cls.bolt && Math.random() < .4){ ctx.save(); ctx.strokeStyle = '#bff3ff'; ctx.lineWidth = 1.6; ctx.globalAlpha = .9; let a = rand(0, 6.28), rr0 = R*.9; ctx.beginPath(); ctx.moveTo(t.x + Math.cos(a)*rr0, t.y + Math.sin(a)*rr0); for (let k = 0; k < 3; k++){ a += rand(-.35, .35); rr0 += rand(5, 11); ctx.lineTo(t.x + Math.cos(a)*rr0 + rand(-3, 3), t.y + Math.sin(a)*rr0 + rand(-3, 3)); } ctx.stroke(); ctx.restore(); }
  if (cls.turrets && t.tur){
    cls.turrets.forEach((tc, i) => { const T = t.tur[i]; if (!T || T.wx === undefined) return; const rr0 = tc.w*(R/26) , rec = (T.rec || 0)*.5;
      ctx.save(); ctx.translate(T.wx, T.wy); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.arc(2, 3, rr0 + 2, 0, 7); ctx.fill();
      ctx.rotate(T.a); ctx.fillStyle = '#2c3347'; ctx.strokeStyle = '#0b1020'; ctx.lineWidth = 2; const bl = rr0*2.1 - rec, bw = rr0*(tc.big ? .8 : .6);
      ctx.fillRect(0, -bw/2, bl, bw); ctx.strokeRect(0, -bw/2, bl, bw); ctx.fillStyle = t.color; ctx.fillRect(bl - 4, -bw/2, 4, bw);
      ctx.rotate(-T.a); const gb = ctx.createRadialGradient(-2, -2, 1, 0, 0, rr0); gb.addColorStop(0, '#e6ecff'); gb.addColorStop(1, '#6d7898'); ctx.fillStyle = gb; ctx.beginPath(); ctx.arc(0, 0, rr0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = T.on ? '#ff5f6d' : t.color; ctx.beginPath(); ctx.arc(0, 0, rr0*.38, 0, 7); ctx.fill(); ctx.restore(); });
  }
  if (t.es !== undefined && t.es < esMaxOf(t) && !t.dummy){ const ef = Math.max(0, t.es/esMaxOf(t)); rr(t.x - 28, t.y + R + 4, 56, 4, 2); ctx.fillStyle = 'rgba(0,0,10,.6)'; ctx.fill(); if (ef > .02){ rr(t.x - 28, t.y + R + 4, Math.max(4, 56*ef), 4, 2); ctx.fillStyle = '#4fd8ff'; ctx.fill(); } }
  if (t.hp < t.maxHp){
    const hf = Math.max(0, t.hp / t.maxHp); rr(t.x - 28, t.y + R + 10, 56, 7, 3.5); ctx.fillStyle = 'rgba(0,0,10,.6)'; ctx.fill();
    if (hf > .02){ rr(t.x - 28, t.y + R + 10, Math.max(7, 56*hf), 7, 3.5); ctx.fillStyle = hf > .5 ? '#7dff9a' : hf > .25 ? '#ffc93d' : '#ff5f6d'; ctx.fill(); }
  }
  if (t.tm){ ctx.save(); ctx.strokeStyle = TEAM_COL[t.tm]; ctx.globalAlpha = .7; ctx.lineWidth = 2.5; ctx.setLineDash([7, 7]); ctx.lineDashOffset = -performance.now()/50; ctx.beginPath(); ctx.arc(t.x, t.y, t.r + 17, 0, 7); ctx.stroke(); ctx.restore(); }
  if (t.es > 0 && !(t.shield > 0) && !t.dummy){ const mx = esMaxOf(t), k = t.es/mx, hit = (t.esHit || 0)/12; ctx.save(); ctx.strokeStyle = 'rgba(110,225,255,' + (.14 + .22*k + .6*hit) + ')'; ctx.fillStyle = 'rgba(79,216,255,' + (.03 + .1*hit) + ')'; ctx.lineWidth = 1.5 + 2.5*hit; ctx.beginPath(); ctx.arc(t.x, t.y, t.r + 9, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (t.shield > 0){ ctx.save(); ctx.globalAlpha = t.shield < 60 && Math.floor(t.shield/6)%2 ? .25 : .55; ctx.strokeStyle = '#4fd8ff'; ctx.fillStyle = 'rgba(79,216,255,.12)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(t.x, t.y, t.r + 12, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = t.tm ? TEAM_COL[t.tm] : t === player ? '#9fe8ff' : '#fff'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText((t === player && badgeSym() ? badgeSym() + ' ' : '') + ((t !== player && !t.pv && !t.dummy && !t.remote && t.cls && t.cls !== 'base' && !shipOpen(t.cls)) ? '🔒 ' : '') + t.name, t.x, t.y - t.r - 10); ctx.textAlign = 'left';
}

function drawTankIcon(x, y, rad, cls, body){
  const c = CLASSES[cls || 'base'], maxLen = Math.max(...c.barrels.map(b => b.len));
  const k = (rad + 2) / (26 + Math.min(maxLen, 62));
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, rad + 3, 0, 7); ctx.clip(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.lineJoin = 'round'; ctx.strokeStyle = '#161b2c'; ctx.lineWidth = 4 / Math.max(.5, k*2.2); ctx.fillStyle = '#59627c';
  for (const br of c.barrels){ ctx.save(); ctx.rotate(br.a); barrelPath(26 + br.len, br.o - br.w/2, br.w); ctx.fill(); ctx.stroke(); ctx.fillStyle = body || '#19c6ff'; ctx.beginPath(); ctx.arc(26 + br.len, br.o, Math.max(3, br.w*.32), 0, 7); ctx.fill(); ctx.fillStyle = '#59627c'; ctx.restore(); }
  paintShip(ctx, 26, body || '#19c6ff', shipKind(cls), DEPTH[cls || 'base'] || 0);
  ctx.restore();
}
let treeLayout = null, treeScroll = 0, treeTouchY = null;
addEventListener('wheel', e => { if (state === 'tree') treeScroll -= e.deltaY * .6; }, {passive: true});
function buildTree(){
  const ys = {}; let leaf = 0;
  (function lay(c){ const ch = NEXT[c]; if (!ch){ ys[c] = leaf++; return; } ch.forEach(lay); ys[c] = ch.reduce((a, n) => a + ys[n], 0) / ch.length; })('base');
  treeLayout = {ys, leaves: leaf};
}
function drawTree(){
  if (!treeLayout) buildTree();
  const {ys, leaves} = treeLayout;
  uiButtons = [];
  const pathSet = new Set(); for (let c = player.cls; c; c = PARENT[c]) pathSet.add(c);
  const avail = new Set(nextOptions(player.cls, player.level) || []);

  const top = H < 460 ? 64 : 92, bot = H - (H < 460 ? 14 : 44), left = 50, labelW = H < 460 ? 78 : 110, right = W - 30 - labelW;
  const MAXD = Math.max(...Object.values(DEPTH)), colX = d => left + d * (right - left) / MAXD, rowH = Math.max(H < 460 ? 26 : 22, (bot - top) / (leaves - 1)), totalH = rowH * (leaves - 1), minS = Math.min(0, (bot - top) - totalH - 8);
  if (treeCenter){ treeScroll = (bot - top)/2 - ys[player.cls] * rowH; treeCenter = false; }
  treeScroll = Math.max(minS, Math.min(0, treeScroll));
  const py = c => top + ys[c] * rowH + treeScroll;
  const rad = Math.max(6, Math.min(19, rowH * .44));
  const edges = [];
  (function walk(c){ for (const n of (NEXT[c] || [])){ edges.push([c, n]); walk(n); } })('base');
  for (const [p, n] of edges){
    const onPath = pathSet.has(n), isNext = p === player.cls && avail.has(n);
    ctx.strokeStyle = onPath ? '#ffd84a' : isNext ? '#4fd8ff' : 'rgba(150,170,255,.22)'; ctx.lineWidth = onPath ? 4 : isNext ? 3 : 2;
    ctx.beginPath(); const x0 = colX(DEPTH[p]), x1 = colX(DEPTH[n]), y0 = py(p), y1 = py(n);
    ctx.moveTo(x0, y0); ctx.bezierCurveTo((x0+x1)/2, y0, (x0+x1)/2, y1, x1, y1); ctx.stroke();
  }
  for (const c of Object.keys(ys)){
    const x = colX(DEPTH[c]), y = py(c), cur = c === player.cls, on = pathSet.has(c), nx = avail.has(c);
    ctx.globalAlpha = on || nx || c === 'base' ? 1 : .55;
    ctx.fillStyle = 'rgba(8,12,30,.9)'; ctx.beginPath(); ctx.arc(x, y, rad + 5, 0, 7); ctx.fill();
    ctx.strokeStyle = cur ? '#ffd84a' : on ? '#ffd84a' : nx ? '#4fd8ff' : '#4a5a9a'; ctx.lineWidth = cur ? 4 : 2.5; ctx.beginPath(); ctx.arc(x, y, rad + 5, 0, 7); ctx.stroke();
    { const lock = !shipOpen(c); if (lock) ctx.globalAlpha = .4; drawTankIcon(x, y, rad, c, lock ? '#59627e' : cur ? '#ffd84a' : shipCol(c)); if (lock){ ctx.globalAlpha = 1; ctx.fillStyle = '#e3e9f6'; ctx.font = Math.round(rad*.9) + 'px system-ui'; ctx.textAlign = 'center'; ctx.fillText('🔒', x, y + rad*.32); } }
    ctx.globalAlpha = 1;
    const leafNode = !NEXT[c];
    ctx.font = (cur ? 'bold ' : '') + (H < 460 ? 9 : 12) + 'px system-ui'; ctx.fillStyle = cur ? '#ffd84a' : on ? '#fff' : nx ? '#9fe8ff' : '#8a97c9';
    if (leafNode){ ctx.textAlign = 'left'; ctx.fillText(CLASSES[c].name, x + rad + 12, y + 4); ctx.textAlign = 'center'; }
    else ctx.fillText(CLASSES[c].name, x, y + rad + (H < 460 ? 15 : 19));
  }
  ctx.fillStyle = 'rgba(6,9,22,.985)'; ctx.fillRect(0, 0, W, top - 28); ctx.fillRect(0, bot + 8, W, H);
  ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = 'bold ' + (H < 460 ? 18 : W < 520 ? 19 : 26) + 'px system-ui'; ctx.save(); ctx.shadowColor = '#b58bff'; ctx.shadowBlur = 16; ctx.fillText('Árbol de evolución', W < 520 ? W/2 - 40 : W/2, H < 460 ? 26 : W < 520 ? 32 : 38); ctx.restore();
  ctx.font = '11px system-ui'; ctx.fillStyle = '#8d9ab4'; ['Base', 'Nivel ' + TIER_LV[0], 'Nivel ' + TIER_LV[1], 'Nivel ' + TIER_LV[2]].slice(0, MAXD + 1).forEach((t, d) => ctx.fillText(t, colX(d), top - (H < 460 ? 12 : 16)));
  ctx.fillStyle = '#b4bfd6'; ctx.font = '12px system-ui'; ctx.fillText('Tu clase: ' + CLASSES[player.cls].name + ' · Nivel ' + player.level + (touchMode ? '  ·  arrastra para desplazar' : '  —  rueda: desplazar · T / Esc: cerrar'), W/2, H - (H < 460 ? 3 : 16));
  const bx = W - 92, by = 10;
  panel(bx, by, 78, 30, 9, hov(bx, by, 78, 30) ? 'rgba(170,190,255,.8)' : null); label('CERRAR', bx + 39, by + 20, 'bold 13px system-ui', '#fff', 'center', 0);
  uiButtons.push({x: bx, y: by, w: 78, h: 30, fn: toggleTree});
  ctx.textAlign = 'left';
}
// ---------- Menú / pausa (v15) ----------
const bgShapes = Array.from({length: 36}, (_, i) => ({x: Math.random(), y: Math.random(), s: 12 + Math.random()*34, sides: [3, 4, 5, 6][i % 4], rot: Math.random()*6.28, vr: (Math.random() - .5)*.012, vx: (Math.random() - .5)*.00025, vy: -.00008 - Math.random()*.00022, col: ['#ffd84a', '#ff5f6d', '#6f8cff', '#b58bff'][i % 4]}));
let _bgT = 0;
const SPC = {stars: null, neb: null, shoot: null, lastPage: null, pageT: 0};
function spaceInit(){
  const R = (a, b) => a + Math.random()*(b - a); SPC.stars = [];
  for (let l = 0; l < 3; l++) for (let i = 0; i < [70, 50, 26][l]; i++) SPC.stars.push({x: Math.random(), y: Math.random(), l, ph: Math.random()*6.28, c: ['#ffffff', '#bfe6ff', '#ffe6bf', '#d6c4ff'][(Math.random()*4)|0]});
  SPC.neb = []; for (const [c1, c2] of [['90,60,255', '30,200,255'], ['255,70,140', '255,170,60']]){ const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
    for (let k = 0; k < 6; k++){ const px = R(120, 392), py = R(120, 392), pr = R(90, 200), gr = g.createRadialGradient(px, py, 0, px, py, pr); gr.addColorStop(0, 'rgba(' + (k % 2 ? c1 : c2) + ',.34)'); gr.addColorStop(1, 'rgba(' + (k % 2 ? c1 : c2) + ',0)'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512); }
    SPC.neb.push(c); }
}
const SPLASH = {t0: performance.now(), done: false};
for (const ev of ['mousedown', 'keydown', 'touchstart']) addEventListener(ev, () => { if (!SPLASH.done && performance.now() - SPLASH.t0 > 500) SPLASH.done = true; }, {passive: true});
function drawSplash(){
  const e = performance.now() - SPLASH.t0, D = 2400; if (SPLASH.done || e > D || state !== 'menu'){ SPLASH.done = true; return; }
  uiButtons.length = 0; const a = e < 1900 ? 1 : 1 - (e - 1900)/500, k = Math.min(1, e/800), ease = 1 - Math.pow(1 - k, 3), cx = W/2, cy = H*.46;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#02040c'; ctx.fillRect(0, 0, W, H);
  const gl = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H)*.5); gl.addColorStop(0, 'rgba(25,198,255,' + (.28*ease) + ')'); gl.addColorStop(1, 'rgba(25,198,255,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
  const R = Math.min(W, H)*.16*(.6 + .4*ease); ctx.globalAlpha = a*ease; logoMark(ctx, cx, cy - R*.25, R);
  ctx.globalAlpha = a*Math.max(0, Math.min(1, (e - 500)/600)); const ts = Math.min(60, W/10); drawTitle(cx, cy + R + ts*1.4, ts, 'center', true);
  const sy = ((e/900) % 1)*H; const sg = ctx.createLinearGradient(0, sy - 30, 0, sy + 30); sg.addColorStop(0, 'rgba(25,198,255,0)'); sg.addColorStop(.5, 'rgba(25,198,255,.12)'); sg.addColorStop(1, 'rgba(25,198,255,0)'); ctx.globalAlpha = a; ctx.fillStyle = sg; ctx.fillRect(0, sy - 30, W, 60);
  const bw = Math.min(260, W*.6); bar(cx - bw/2, H*.8, bw, 8, e/1900, BRAND.cyan, BRAND.orange); label('INICIANDO SISTEMAS…', cx, H*.8 + 28, 'bold 11px system-ui', 'rgba(170,215,255,.7)', 'center', 0); label(VERSION_TAG, cx, H*.8 + 48, 'bold 11px system-ui', 'rgba(170,215,255,.45)', 'center', 0);
  ctx.restore();
}
let _hk = '', _hkNow = '';
function drawMenuBg(){
  if (_hkNow !== _hk){ if (_hkNow) try { sfx('uihover'); } catch(e){} _hk = _hkNow; } _hkNow = '';
  const now = performance.now(); _bgT = now; if (!SPC.stars) spaceInit();
  if (SPC.lastPage !== menuPage + '|' + state){ SPC.lastPage = menuPage + '|' + state; SPC.pageT = now; }
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#02030c'); g.addColorStop(.5, '#070d26'); g.addColorStop(1, '#0d1738'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const t = now/1000, sz = Math.max(W, H)*1.25;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .75; ctx.drawImage(SPC.neb[0], W*.1 - sz*.35 + Math.sin(t*.05)*60, H*.2 - sz*.45 + Math.cos(t*.04)*40, sz, sz); ctx.globalAlpha = .6; ctx.drawImage(SPC.neb[1], W*.8 - sz*.6 + Math.cos(t*.045)*70, H*.8 - sz*.55 + Math.sin(t*.05)*50, sz, sz); ctx.restore();
  // planeta lejano
  { const pr = Math.min(W, H)*.2, px = W*.84, py = H*.2; const pg = ctx.createRadialGradient(px - pr*.35, py - pr*.35, pr*.1, px, py, pr); pg.addColorStop(0, '#5a77d6'); pg.addColorStop(.55, '#25327a'); pg.addColorStop(1, '#070a1f'); ctx.save(); ctx.globalAlpha = .85; ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(px, py, pr, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(120,200,255,.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(px, py, pr*1.55, pr*.35, -.4, 0, 7); ctx.stroke(); ctx.strokeStyle = 'rgba(255,190,110,.3)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(px, py, pr*1.8, pr*.42, -.4, 0, 7); ctx.stroke(); ctx.restore(); }
  // estrellas con paralaje
  for (const s of SPC.stars){ const sp = [.004, .009, .018][s.l], x = ((s.x - t*sp*.1) % 1 + 1) % 1, a = .4 + .6*Math.abs(Math.sin(t*(.6 + s.l*.4) + s.ph)); ctx.globalAlpha = a*(s.l === 0 ? .55 : .9); ctx.fillStyle = s.c; const q = s.l + 1; ctx.fillRect(x*W, s.y*H, q, q); if (s.l === 2 && a > .9){ ctx.globalAlpha = .35; ctx.fillRect(x*W - 3, s.y*H + .3, 7, .8); ctx.fillRect(x*W + .3, s.y*H - 3, .8, 7); } }
  ctx.globalAlpha = 1;
  // estrella fugaz
  if (!SPC.shoot && Math.random() < .004) SPC.shoot = {x: Math.random()*W*.8 + W*.2, y: Math.random()*H*.35, t: 0};
  if (SPC.shoot){ const q = SPC.shoot; q.t += .02; const x = q.x - q.t*W*.5, y = q.y + q.t*H*.3; const lg = ctx.createLinearGradient(x, y, x + 120, y - 72); lg.addColorStop(0, 'rgba(255,255,255,.9)'); lg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.strokeStyle = lg; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 120, y - 72); ctx.stroke(); if (q.t > 1) SPC.shoot = null; }
  // rejilla de horizonte
  { const hy = H*.74, vx = W/2; ctx.save(); const fg = ctx.createLinearGradient(0, hy, 0, H); fg.addColorStop(0, 'rgba(25,198,255,.0)'); fg.addColorStop(1, 'rgba(25,198,255,.14)'); ctx.fillStyle = fg; ctx.fillRect(0, hy, W, H - hy);
    ctx.lineWidth = 1; for (let i = -14; i <= 14; i++){ ctx.strokeStyle = 'rgba(70,200,255,' + (.16 - Math.abs(i)*.007) + ')'; ctx.beginPath(); ctx.moveTo(vx + i*14, hy); ctx.lineTo(vx + i*W*.22, H); ctx.stroke(); }
    for (let k = 0; k < 9; k++){ const f = ((k + (t*.35 % 1))/9), yy = hy + (H - hy)*f*f; ctx.strokeStyle = 'rgba(70,200,255,' + (.05 + f*.16) + ')'; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); }
    ctx.restore(); }
  const vg = ctx.createRadialGradient(W/2, H/2, Math.min(W, H)*.4, W/2, H/2, Math.max(W, H)*.85); vg.addColorStop(0, 'rgba(0,0,10,0)'); vg.addColorStop(1, 'rgba(0,0,12,.6)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}
const pageE = () => { const k = Math.min(1, (performance.now() - SPC.pageT)/260); return 1 - Math.pow(1 - k, 3); };
const hov = (x, y, w, h) => !touchMode && mouse.x >= x && mouse.x <= x + w && mouse.y >= y && mouse.y <= y + h;
function btn(x, y, w, h, text, fn, o = {}){
  const pr = o.primary !== false, col = o.col || UI.green, h0 = hov(x, y, w, h), r = o.r || 12, press = h0 && uiPress, _hv = h0 && (_hkNow = x + ',' + y), f = o.font || 18, now = performance.now(), sc = o.pulse ? 1 + .014*Math.sin(now/350) : 1, dy = press ? 2 : 0, hh = h - 3;
  ctx.save(); if (sc !== 1){ ctx.translate(x + w/2, y + h/2); ctx.scale(sc, sc); ctx.translate(-(x + w/2), -(y + h/2)); }
  const edge = pr ? shade(col, h0 ? .75 : .45) : (h0 ? '#bdf0ff' : 'rgba(96,200,255,.65)');
  ctx.save(); ctx.shadowColor = pr ? col : 'rgba(64,200,255,.8)'; ctx.shadowBlur = h0 ? 24 : pr ? 14 : 5; rr(x, y + dy, w, hh, r); ctx.fillStyle = pr ? shade(col, -.6) : 'rgba(4,10,28,.92)'; ctx.fill(); ctx.restore();
  const g = ctx.createLinearGradient(0, y + dy, 0, y + dy + hh);
  if (pr){ g.addColorStop(0, shade(col, h0 ? .32 : .16)); g.addColorStop(.55, shade(col, -.12)); g.addColorStop(1, shade(col, -.42)); } else { g.addColorStop(0, h0 ? 'rgba(48,96,160,.9)' : 'rgba(26,54,100,.85)'); g.addColorStop(1, 'rgba(6,14,36,.95)'); }
  rr(x, y + dy, w, hh, r); ctx.fillStyle = g; ctx.fill();
  ctx.save(); rr(x, y + dy, w, hh, r); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.13)'; ctx.fillRect(x, y + dy, w, hh*.42); ctx.fillStyle = scanPat(); ctx.fillRect(x, y + dy, w, hh);
  if (h0 || o.pulse){ const px = x - 40 + ((now/(h0 ? 500 : 1400)) % 1)*(w + 80); ctx.fillStyle = 'rgba(255,255,255,' + (h0 ? .28 : .16) + ')'; ctx.beginPath(); ctx.moveTo(px, y + dy); ctx.lineTo(px + 22, y + dy); ctx.lineTo(px - 2, y + dy + hh); ctx.lineTo(px - 24, y + dy + hh); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  rr(x, y + dy, w, hh, r); ctx.lineWidth = h0 ? 2 : 1.5; ctx.strokeStyle = edge; ctx.stroke();
  ctx.font = 'bold ' + f + 'px system-ui'; try { ctx.letterSpacing = f >= 15 ? '1.5px' : '.8px'; } catch(e){} ctx.textAlign = 'center'; const ty = y + dy + hh/2 + f*.34;
  if (pr){ ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillText(text, x + w/2, ty + 1.5); } ctx.fillStyle = pr ? ink(col) : (h0 ? '#fff' : '#d9ecff'); ctx.fillText(text, x + w/2, ty); ctx.textAlign = 'left';
  try { ctx.letterSpacing = '0px'; } catch(e){}
  ctx.restore(); uiButtons.push({x, y, w, h, fn});
}
function keycaps(items, cx, y, maxW){
  ctx.font = 'bold 11px system-ui'; const parts = items.map(([k, t]) => { const kw = ctx.measureText(k).width + 14; ctx.font = '12px system-ui'; const tw = ctx.measureText(t).width; ctx.font = 'bold 11px system-ui'; return {k, t, kw, tw, w: kw + 6 + tw + 16}; });
  const rowsArr = [[]]; let cur = 0; for (const p of parts){ if (cur + p.w > maxW && rowsArr[rowsArr.length - 1].length){ rowsArr.push([]); cur = 0; } rowsArr[rowsArr.length - 1].push(p); cur += p.w; }
  rowsArr.forEach((row, ri) => { let x = cx - row.reduce((a, p) => a + p.w, 0)/2 + 8; const yy = y + ri*26;
    for (const p of row){ rr(x, yy - 13, p.kw, 20, 5); ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fill(); ctx.strokeStyle = 'rgba(170,188,224,.45)'; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(x + 3, yy + 5, p.kw - 6, 2);
      label(p.k, x + p.kw/2, yy + 2, 'bold 11px system-ui', '#fff', 'center', 0); label(p.t, x + p.kw + 6, yy + 2, '12px system-ui', '#b4bfd6', 'left', 0); x += p.w; } });
  return rowsArr.length;
}
function goMenu(){
  if (run.mode !== 'infinito' || !player.dead) settle();
  if (run.mode === 'infinito' && player.score > bestScore){ bestScore = player.score; try { localStorage.setItem('ns_best', bestScore); } catch(e){} }
  const wasLab = run.mode === 'lab'; menuPage = 'main'; run = {mode: 'infinito', t: 0, over: false}; if (wasLab){ WORLD = SIZES[sizeId].w; rebuildWorld(); } respawn(); bullets.length = 0; bosses.length = 0; drones.length = 0; activeEvent = null; mines.length = 0; bossTimer = 60*40; bossWarn = 0; state = 'menu';
}
function drawOverlay(){
  if (state === 'play') return;
  if (state === 'labpick'){ drawLabPick(); return; }
  if (state === 'tree'){ ctx.fillStyle = 'rgba(6,9,22,.985)'; ctx.fillRect(0, 0, W, H); drawTree(); return; }
  const cx = W/2, small = H < 460, ty = small ? 62 : H*.2;
  if (state === 'end' && run.result){
    uiButtons = []; const R = run.result, tt = performance.now() - (run.endT || 0);
    ctx.fillStyle = 'rgba(4,6,18,.76)'; ctx.fillRect(0, 0, W, H);
    const sm = H < 520, pw = Math.min(440, W - 24), ph = sm ? 266 : 482, px = cx - pw/2, py = Math.max(8, H/2 - ph/2), col = R.win ? '#ffd84a' : '#ff5f6d';
    panel(px, py, pw, ph, 18, R.win ? 'rgba(255,216,74,.6)' : 'rgba(255,80,110,.55)');
    label(MODES[run.mode].name.toUpperCase() + ' · ' + MAP.name + ' · ' + SIZES[sizeId].name + ' · ' + DIFFS[diffId].name, cx, py + 24, 'bold 10px system-ui', '#a0adc6', 'center', 0);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowOffsetY = 3; label(R.title, cx, py + (sm ? 58 : 80), 'bold ' + Math.min(sm ? 28 : 36, pw/11) + 'px system-ui', '#fff', 'center', 0); ctx.restore();
    label(R.sub + (sm && run.reward ? '  ·  +' + run.reward.cr + ' créditos' : ''), cx, py + (sm ? 78 : 106), '13px system-ui', '#b4bfd6', 'center', 0);
    const sy = py + (sm ? 106 : 148);
    for (let i = 0; i < 3; i++){ const k = Math.max(0, Math.min(1, (tt - 350 - i*260)/220)), on = i < R.stars, sx = cx + (i - 1)*(sm ? 44 : 58), rd = (sm ? 17 : 23) * (on ? (.5 + .5*k + .25*Math.sin(k*Math.PI)) : 1);
      ctx.save(); if (on && k > 0){ ctx.shadowColor = '#ffd84a'; ctx.shadowBlur = 18; } starPath(sx, sy, rd, rd*.45); ctx.fillStyle = on ? (k > 0 ? '#ffd84a' : 'rgba(255,255,255,.1)') : 'rgba(255,255,255,.1)'; ctx.fill(); ctx.strokeStyle = on && k > 0 ? '#fff3b0' : 'rgba(170,188,224,.35)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
    const qy = sy + (sm ? 46 : 62);
    [['PUNTOS', R.score], ['BAJAS', R.kills], ['NIVEL', R.level], ['TIEMPO', fmtTime(R.time)]].forEach((q, i) => { const qx = px + pw*(i + .5)/4; label(q[0], qx, qy, 'bold 10px system-ui', '#8d9ab4', 'center', 0); label(q[1], qx, qy + 22, 'bold 18px system-ui', '#fff', 'center', 0); });
    if (R.isNew) label('¡NUEVO RÉCORD!', cx, qy + 52, 'bold 14px system-ui', '#ffd84a', 'center', 0);
    if (!sm) rewardLine(cx, qy + 86, 16);
    const by3 = py + ph - (sm ? 62 : 128);
    if (sm){ btn(cx - 150, by3 + 10, 146, 42, NET.mode ? 'SALIR' : 'OTRA VEZ', () => NET.mode ? goMenu() : startGame(run.mode === 'tutorial' ? modeId : run.mode), {font: 15, r: 12, pulse: true}); btn(cx + 4, by3 + 10, 146, 42, 'MENÚ', goMenu, {primary: false, font: 15, r: 12}); }
    else { btn(cx - 130, by3, 260, 50, run.mode === 'tutorial' ? 'JUGAR AHORA' : NET.mode ? 'SALIR DE LA SALA' : 'JUGAR DE NUEVO', () => NET.mode ? goMenu() : startGame(run.mode === 'tutorial' ? modeId : run.mode), {font: 18, r: 14, pulse: true}); btn(cx - 130, by3 + 62, 260, 42, 'MENÚ PRINCIPAL', goMenu, {primary: false, font: 15, r: 12}); }
    if (!touchMode && !sm) label('Enter repetir · Esc menú', cx, py + ph - 12, '11px system-ui', '#76839d', 'center', 0);
    return;
  }
  if (state === 'paused'){
    if (run.td && run.td.help){ tdHelpDraw(); return; }
    uiButtons = [];
    ctx.fillStyle = 'rgba(4,6,18,.7)'; ctx.fillRect(0, 0, W, H);
    const pw = Math.min(380, W - 24), ph = small ? 236 : 430, px = cx - pw/2, py = Math.max(8, H/2 - ph/2);
    panel(px, py, pw, ph, 18, 'rgba(150,172,214,.4)');
    label(VERSION_TAG, W - 12, H - 10, '12px system-ui', 'rgba(190,210,240,.5)', 'right', 0);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowOffsetY = 3; label('PAUSA', cx, py + (small ? 40 : 56), 'bold ' + (small ? 30 : 38) + 'px system-ui', '#fff', 'center', 0); ctx.restore();
    let y = py + (small ? 52 : 76);
    if (!small){
      label(CLASSES[player.cls].name + ' · ' + MAP.name + ' · ' + DIFFS[diffId].name + ' · IA ' + AIS[aiId].name, cx, y + 10, '12px system-ui', '#b4bfd6', 'center', 0);
      const secs = Math.floor(player.time/60), tm = Math.floor(secs/60) + ':' + String(secs%60).padStart(2, '0');
      [['NIVEL', player.level], ['PUNTOS', player.score], ['BAJAS', player.kills], ['TIEMPO', tm]].forEach((q, i) => { const qx = px + pw*(i + .5)/4; label(q[0], qx, y + 44, 'bold 10px system-ui', '#8d9ab4', 'center', 0); label(q[1], qx, y + 68, 'bold 18px system-ui', '#fff', 'center', 0); });
      y += 92;
    }
    btn(cx - 120, y, 240, 52, 'CONTINUAR', togglePause, {pulse: true}); y += 60;
    if (run.td){ btn(cx - 120, y, 76, 40, 'REINICIAR', () => startGame(run.mode), {primary: false, font: 11}); btn(cx - 38, y, 76, 40, 'MENÚ', goMenu, {primary: false, font: 12}); btn(cx + 44, y, 76, 40, 'AYUDA', () => { run.td.help = true; }, {primary: false, font: 12}); }
    else { btn(cx - 120, y, 118, 40, 'REINICIAR', () => startGame(run.mode), {primary: false, font: 14}); btn(cx + 2, y, 118, 40, 'MENÚ', goMenu, {primary: false, font: 14}); }
    y += 52;
    btn(cx - 120, y, 116, 34, 'Sonido: ' + (muted ? 'no' : 'sí'), () => { muted = !muted; saveAudioPrefs(); }, {primary: false, font: 13, r: 10});
    btn(cx + 4, y, 116, 34, 'Música: ' + (musicOn ? 'sí' : 'no'), () => { musicOn = !musicOn; saveAudioPrefs(); }, {primary: false, font: 13, r: 10});
    if (!small){ y += 46; label('VOL', cx - 120, y + 18, 'bold 10px system-ui', UI.dimmer, 'left', 0); volBlocks(cx - 90, y, 210); }
    label(touchMode ? '' : 'P / Esc continuar · Q menú · M sonido · N música', cx, py + ph - 14, '11px system-ui', '#8d9ab4', 'center', 0);
    return;
  }
  // ----- menú principal (v18: 2 páginas) -----
  uiButtons = [];
  drawMenuBg();
  { const e = pageE(); ctx.save(); ctx.globalAlpha = e; ctx.translate(0, (1 - e)*16); menuScreen(cx, small); ctx.restore(); }
  drawSplash();
  label('WebTD ' + VERSION_TAG + ' · build ' + BUILD, W - 12, H - 10, '12px system-ui', 'rgba(190,210,240,.6)', 'right', 0);
  { ctx.font = '12px system-ui'; const vw = ctx.measureText('WebTD ' + VERSION_TAG + ' · build ' + BUILD).width; updBtn(W - 12 - vw - 10 - 92, H - 25, 92, 18); }
}
function coin(x, y, r){
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); const g = ctx.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, '#ffe27a'); g.addColorStop(1, '#e8960f'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#8a5200'; ctx.lineWidth = Math.max(1.5, r*.16); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(1, r*.12); ctx.beginPath(); ctx.arc(x, y, r*.58, 0, 7); ctx.stroke(); ctx.restore();
}
function profChip(x, y, w, h){
  const L = pilotLevel(), r = h/2 - 2;
  panel(x, y, w, h, 12);
  ctx.save(); ctx.shadowColor = '#ffc83d'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(x + h/2, y + h/2, r, 0, 7); ctx.fillStyle = '#0c1630'; ctx.fill(); ctx.strokeStyle = '#ffc83d'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  label(L.n, x + h/2, y + h/2 + 5, 'bold ' + Math.round(h*.4) + 'px system-ui', '#fff', 'center', 0);
  label('PILOTO', x + h + 4, y + h*.4, 'bold 9px system-ui', UI.dimmer, 'left', 0); bar(x + h + 4, y + h*.55, Math.max(30, w - h - 100), 6, L.cur/L.need, '#3ed16b', '#7dff9a');
  coin(x + w - 62, y + h/2, h*.24); label(prof.cr, x + w - 48, y + h/2 + 5, 'bold ' + Math.round(h*.36) + 'px system-ui', '#ffe27a', 'left', 0);
}
function rewardLine(cx, y, size){
  const R = run.reward; if (!R) return;
  const t = '+' + R.cr + '  ·  +' + R.xp + ' XP'; ctx.font = 'bold ' + size + 'px system-ui'; const w = ctx.measureText(t).width;
  coin(cx - w/2 - 14, y - size*.35, size*.55); label(t, cx + 2, y, 'bold ' + size + 'px system-ui', '#ffe27a', 'center', 0);
  if (R.lvl) label('¡NIVEL DE PILOTO ' + R.lvl + '!', cx, y + size + 8, 'bold ' + Math.round(size*.9) + 'px system-ui', '#7dff9a', 'center', 0);
}
function drawToast(){
  const now = performance.now();
  if (!achCur && (achQueue.length || toastQ.length)) achCur = achQueue.length ? {id: achQueue.shift(), t0: now} : {obj: toastQ.shift(), t0: now};
  if (!achCur) return;
  const el = now - achCur.t0, A = achCur.obj || ACH.find(a => a.id === achCur.id); if (!A || el > 4000){ achCur = null; return; }
  const k = Math.min(1, el/300, (4000 - el)/300), w = Math.min(360, W - 24), h = 56, x = W/2 - w/2, y = -h + (h + 86)*(1 - Math.pow(1 - k, 3)), isA = !achCur.obj, col = isA ? '#ffd84a' : '#7dff9a';
  ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 20; panel(x, y, w, h, 14, isA ? 'rgba(255,216,74,.85)' : 'rgba(125,255,154,.8)'); ctx.restore();
  ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 12; if (isA){ starPath(x + 30, y + h/2 + 1, 15, 7); ctx.fillStyle = col; ctx.fill(); } else { coin(x + 30, y + h/2, 14); } ctx.restore();
  label(isA ? 'LOGRO DESBLOQUEADO' : A.title, x + 56, y + 20, 'bold 10px system-ui', col, 'left', 0); label(A.name, x + 56, y + 38, 'bold 15px system-ui', '#fff', 'left', 0); label(A.desc, x + 56, y + 51, '10px system-ui', '#b4bfd6', 'left', 0);
  if (isA){ coin(x + w - 50, y + 16, 6); label('+' + (A.rew || 40), x + w - 40, y + 20, 'bold 12px system-ui', '#ffe27a', 'left', 0); }
}
function recordsPage(cx, y, small){
  label('RÉCORDS E HISTORIAL', cx, y + (small ? 8 : 14), 'bold ' + (small ? 13 : 15) + 'px system-ui', '#ffd84a', 'center', 0); y += small ? 22 : 34;
  const ids = MODE_IDS.filter(i => i !== 'lab'), gap = 8, cols = W >= 700 ? ids.length : 3, cw = Math.min(104, (Math.min(W - 24, 760) - gap*(cols - 1))/cols), chh = small ? 46 : 56, x0 = cx - (cols*cw + (cols - 1)*gap)/2;
  ids.forEach((id, i) => { const M = MODES[id], x = x0 + (i%cols)*(cw + gap), yy = y + Math.floor(i/cols)*(chh + gap); panel(x, yy, cw, chh, 10, M.col + '88'); label(M.name.split(' ')[0], x + cw/2, yy + 17, 'bold 11px system-ui', M.col, 'center', 0); label(recText(id).replace('Récord ', '').replace('Mejor: ', '').replace('Mejor ', ''), x + cw/2, yy + chh - 12, 'bold ' + (small ? 12 : 14) + 'px system-ui', recText(id) === 'Sin récord' ? UI.dimmer : '#fff', 'center', 0); });
  y += Math.ceil(ids.length/cols)*(chh + gap) + 6;
  label('ÚLTIMAS PARTIDAS', cx, y + 8, 'bold 10px system-ui', UI.dimmer, 'center', 0); y += 18;
  const lw = Math.min(W - 24, 640), lx = cx - lw/2, rowH = small ? 30 : 34, rows = Math.max(1, Math.floor((H - y - 66)/rowH));
  if (!hist.length){ wrapText('Aún no has jugado ninguna partida. ¡Tu historial aparecerá aquí!', Math.min(W - 40, 420), '14px system-ui').forEach((l, i) => label(l, cx, y + 24 + i*18, '14px system-ui', UI.dim, 'center', 0)); y += 56; }
  hist.slice(0, rows).forEach((h, i) => { const M = MODES[h.m] || MODES.infinito, yy = y + i*rowH;
    rr(lx, yy, lw, rowH - 4, 8); ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.03)' : 'rgba(255,255,255,.07)'; ctx.fill(); ctx.fillStyle = M.col; ctx.fillRect(lx, yy + 4, 3, rowH - 12);
    const dt = new Date(h.d), ds = dt.getDate() + '/' + (dt.getMonth() + 1);
    label(M.name, lx + 12, yy + rowH/2 + 1, 'bold 12px system-ui', '#fff', 'left', 0); if (h.w) label('★', lx + 12 + ctx.measureText(M.name).width + 6, yy + rowH/2 + 1, 'bold 12px system-ui', '#ffd84a', 'left', 0);
    if (lw > 420) label((CLASSES[h.c] || CLASSES.base).name, lx + 160, yy + rowH/2 + 1, '12px system-ui', UI.dim, 'left', 0);
    label(h.s, lx + lw - (lw > 420 ? 250 : 150), yy + rowH/2 + 1, 'bold 13px system-ui', '#ffd84a', 'right', 0);
    label('Nv ' + h.l + ' · ' + h.k + ' bajas', lx + lw - (lw > 420 ? 240 : 140), yy + rowH/2 + 1, '11px system-ui', UI.dim, 'left', 0);
    label(fmtTime(h.t) + ' · ' + ds, lx + lw - 10, yy + rowH/2 + 1, '11px system-ui', UI.dimmer, 'right', 0); });
  btn(cx - 100, Math.min(y + Math.min(hist.length, rows)*rowH + 8, H - 58), 200, 44, '‹ VOLVER', () => { menuPage = 'logros'; }, {primary: false, font: 15, r: 14});
}
function achievementsPage(cx, y, small){
  if (!(W >= 880 && H >= 640)) btn(12, 10, small ? 120 : 140, 34, 'RÉCORDS ›', () => { menuPage = 'records'; }, {col: '#3b82f6', font: 12, r: 10});
  const n = Object.keys(achDone).length; label('LOGROS · ' + n + '/' + ACH.length, cx, y + (small ? 8 : 14), 'bold ' + (small ? 13 : 15) + 'px system-ui', '#ffd84a', 'center', 0); y += small ? 18 : 30;
  const cols = W >= 720 ? 2 : 1, rowH = 54, rw = cols === 2 ? Math.min((W - 36)/2, 380) : Math.min(W - 24, 460), gap = 10, rows = Math.max(1, Math.floor((H - y - 64)/rowH)), per = rows*cols, pages = Math.ceil(ACH.length/per);
  achPage = Math.max(0, Math.min(pages - 1, achPage));
  const x0 = cx - (cols*rw + (cols - 1)*gap)/2;
  ACH.slice(achPage*per, achPage*per + per).forEach((a, i) => {
    const c = i % cols, r = Math.floor(i/cols), x = x0 + c*(rw + gap), yy = y + r*rowH, done = !!achDone[a.id], pr = a.prog && !done ? a.prog() : null;
    panel(x, yy, rw, rowH - 6, 12, done ? 'rgba(255,216,74,.55)' : undefined);
    ctx.save(); if (done){ ctx.shadowColor = '#ffd84a'; ctx.shadowBlur = 10; } starPath(x + 26, yy + (rowH - 6)/2 + 1, 14, 6.5); ctx.fillStyle = done ? '#ffd84a' : 'rgba(255,255,255,.1)'; ctx.fill(); ctx.strokeStyle = done ? '#fff3b0' : 'rgba(170,188,224,.3)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    label(a.name, x + 52, yy + 20, 'bold 14px system-ui', done ? '#fff' : '#d0d8ea', 'left', 0); label(a.desc, x + 52, yy + 36, '11px system-ui', done ? '#b4bfd6' : '#76839d', 'left', 0);
    coin(x + rw - 44, yy + 40, 5); label('+' + (a.rew || 40), x + rw - 36, yy + 44, 'bold 11px system-ui', done ? '#76839d' : '#ffe27a', 'left', 0);
    if (pr){ label(pr[0] + '/' + pr[1], x + rw - 12, yy + 20, 'bold 11px system-ui', '#a0adc6', 'right', 0); bar(x + rw - 82, yy + 28, 70, 5, pr[0]/pr[1], '#ffd84a', '#ff9f1c'); }
  });
  const by = H - 54 - (small ? -6 : 0);
  btn(cx - 188, by, 120, 42, '‹ VOLVER', () => { menuPage = 'main'; }, {primary: false, font: 15, r: 14});
  if (pages > 1){ btn(cx - 50, by, 44, 42, '◀', () => { achPage = (achPage + pages - 1) % pages; }, {primary: false, font: 15, r: 12}); label((achPage + 1) + '/' + pages, cx + 22, by + 27, 'bold 14px system-ui', '#e3e9f6', 'center', 0); btn(cx + 50, by, 44, 42, '▶', () => { achPage = (achPage + 1) % pages; }, {primary: false, font: 15, r: 12}); }
}
function wrapText(str, maxW, font){ str = tr(String(str)); ctx.font = font; const out = []; let cur = ''; for (const w of str.split(' ')){ const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur){ out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; }
function starPath(x, y, R, r0){ ctx.beginPath(); for (let i = 0; i < 10; i++){ const a = -Math.PI/2 + i*Math.PI/5, q = i % 2 ? r0 : R; ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a)*q, y + Math.sin(a)*q); } ctx.closePath(); }
function modeIcon(id, x, y, r, col){
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 3; ctx.lineCap = ctx.lineJoin = 'round'; 
  if (id === 'infinito'){ ctx.beginPath(); for (let i = 0; i <= 48; i++){ const a = i/48*6.2832; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a)*r*1.35, Math.sin(a)*Math.cos(a)*r*1.25); } ctx.stroke(); }
  else if (id === 'reloj'){ ctx.beginPath(); ctx.arc(0, 1, r, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 1); ctx.lineTo(0, -r*.6); ctx.moveTo(0, 1); ctx.lineTo(r*.5, r*.25); ctx.moveTo(-r*.3, -r - 4); ctx.lineTo(r*.3, -r - 4); ctx.stroke(); }
  else if (id === 'equipos'){ for (const [sx, c] of [[-1, '#35b7ff'], [1, '#ff5f6d']]){ ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(sx*r*.55, -r*.35, r*.32, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(sx*r*.55, r*.75, r*.62, Math.PI*1.1, Math.PI*1.9); ctx.stroke(); } }
  else if (id === 'lab'){ ctx.beginPath(); ctx.moveTo(-r*.35, -r); ctx.lineTo(-r*.35, -r*.2); ctx.lineTo(-r, r*.8); ctx.lineTo(r, r*.8); ctx.lineTo(r*.35, -r*.2); ctx.lineTo(r*.35, -r); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r*.5, -r); ctx.lineTo(r*.5, -r); ctx.moveTo(-r*.6, r*.35); ctx.lineTo(r*.6, r*.35); ctx.stroke(); }
  else if (id === 'td'){ ctx.beginPath(); for (let i = 0; i < 6; i++){ const a = i*Math.PI/3; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a)*r, Math.sin(a)*r); } ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r*.36, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(r*.2, -r*.2); ctx.lineTo(r*1.1, -r*.75); ctx.stroke(); }
  else if (id === 'tdc'){ ctx.beginPath(); ctx.arc(0, 0, r*.8, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r*1.15, 0); ctx.lineTo(-r*.4, 0); ctx.moveTo(r*.4, 0); ctx.lineTo(r*1.15, 0); ctx.moveTo(0, -r*1.15); ctx.lineTo(0, -r*.4); ctx.moveTo(0, r*.4); ctx.lineTo(0, r*1.15); ctx.stroke(); ctx.fillRect(-r*.16, -r*.16, r*.32, r*.32); }
  else if (id === 'oleadas'){ for (let k = 0; k < 3; k++){ ctx.beginPath(); for (let i = 0; i <= 16; i++){ const x = -r*1.2 + i/16*r*2.4; ctx[i ? 'lineTo' : 'moveTo'](x, (k - 1)*r*.65 + Math.sin(i/16*12.5 + k)*r*.22); } ctx.stroke(); } }
  else if (id === 'jefes'){ ctx.beginPath(); ctx.moveTo(-r, r*.7); ctx.lineTo(-r, -r*.6); ctx.lineTo(-r*.5, -r*.05); ctx.lineTo(0, -r*.9); ctx.lineTo(r*.5, -r*.05); ctx.lineTo(r, -r*.6); ctx.lineTo(r, r*.7); ctx.closePath(); ctx.globalAlpha = .22; ctx.fill(); ctx.globalAlpha = 1; ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r*.5, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 2.5, 0, 7); ctx.fill(); ctx.beginPath(); for (let k = 0; k < 4; k++){ const a = k*Math.PI/2; ctx.moveTo(Math.cos(a)*r*.8, Math.sin(a)*r*.8); ctx.lineTo(Math.cos(a)*(r + 6), Math.sin(a)*(r + 6)); } ctx.stroke(); }
  ctx.restore();
}
function recText(id){ if (id === 'infinito') return bestScore ? 'Récord ' + bestScore : 'Sin récord'; const v = records[id]; if (id === 'lab') return 'Sin límites'; if (id === 'oleadas') return v ? 'Mejor: ola ' + v : 'Sin récord'; return v ? (id === 'reloj' ? 'Récord ' + v : 'Mejor ' + fmtTime(v)) : 'Sin récord'; }
function modeCard(id, x, y, w, h, compact, after){
  const M = MODES[id], on = id === modeId, h0 = hov(x, y, w, h);
  panel(x, y, w, h, 14, on ? M.col : h0 ? '#4a5a82' : undefined);
  if (on){ rr(x, y, w, h, 14); ctx.globalAlpha = .1; ctx.fillStyle = M.col; ctx.fill(); ctx.globalAlpha = 1; rr(x, y, w, h, 14); ctx.lineWidth = 3; ctx.strokeStyle = M.col; ctx.stroke(); }
  ctx.save(); rr(x, y, w, h, 14); ctx.clip(); ctx.fillStyle = M.col; ctx.globalAlpha = on ? 1 : .55; ctx.fillRect(x, y, w, 5); ctx.restore();
  const iy = y + (compact ? 28 : 42); ctx.globalAlpha = on ? .22 : .12; ctx.fillStyle = M.col; ctx.beginPath(); ctx.arc(x + w/2, iy, compact ? 20 : 27, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  modeIcon(id, x + w/2, iy, compact ? 11 : 15, M.col);
  label(M.name, x + w/2, y + (compact ? 62 : 86), 'bold ' + (compact ? 11 : 14) + 'px system-ui', on ? '#fff' : UI.text, 'center', 0);
  if (!compact){ wrapText(M.desc, w - 20, '11px system-ui').slice(0, Math.max(0, Math.min(3, Math.floor((h - 30 - 103)/14) + 1))).forEach((l, i) => label(l, x + w/2, y + 103 + i*14, '11px system-ui', UI.dim, 'center', 0)); label(recText(id), x + w/2, y + h - 9, 'bold 11px system-ui', M.col, 'center', 0); }
  uiButtons.push({x, y, w, h, fn: () => { setMode(id); if (after) after(); }});
}
function nameField(x, y, w, h){
  const h0 = hov(x, y, w, h); rr(x, y, w, h, 12); ctx.fillStyle = '#0e1424'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = h0 ? UI.gold : '#3b4a6e'; ctx.stroke();
  if (h >= 44) label('NOMBRE', x + 14, y + 13, 'bold 9px system-ui', UI.dimmer, 'left', 0);
  label(playerName + (Math.floor(performance.now()/500)%2 ? '|' : ' '), x + 14, h >= 44 ? y + h - 12 : y + h/2 + 6, 'bold 18px system-ui', '#fff', 'left', 0);
  label(touchMode ? 'tocar ✎' : '✎', x + w - 12, y + h/2 + 5, '12px system-ui', UI.dimmer, 'right', 0);
  uiButtons.push({x, y, w, h, fn: () => { let v = null; try { v = prompt('Tu nombre (máx. 12)', playerName); } catch(e){} if (v !== null && v !== undefined) playerName = String(v).slice(0, 12); }});
}
function seg(cx, y, ids, nameOf, cur, setFn, colOf, totalW){
  const iw = (totalW - 8)/ids.length, x0 = cx - totalW/2;
  rr(x0, y, totalW, 32, 10); ctx.fillStyle = 'rgba(3,8,22,.85)'; ctx.fill(); ctx.strokeStyle = 'rgba(96,200,255,.35)'; ctx.lineWidth = 1.5; ctx.stroke();
  ids.forEach((id, i) => { const xx = x0 + 4 + i*iw, on = id === cur, h0 = hov(xx, y, iw, 32), col = colOf(id);
    if (on){ ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 12; rr(xx, y + 3, iw, 26, 8); const g = ctx.createLinearGradient(0, y + 3, 0, y + 29); g.addColorStop(0, shade(col, .22)); g.addColorStop(1, shade(col, -.25)); ctx.fillStyle = g; ctx.fill(); ctx.restore(); }
    else if (h0){ rr(xx, y + 3, iw, 26, 8); ctx.fillStyle = 'rgba(100,190,255,.14)'; ctx.fill(); }
    label(nameOf(id), xx + iw/2, y + (on ? 19.5 : 20.5), 'bold ' + (iw < 70 ? 11 : 13) + 'px system-ui', on ? ink(col) : h0 ? '#fff' : UI.dim, 'center', 0); uiButtons.push({x: xx, y, w: iw, h: 32, fn: () => setFn(id)}); });
}
function setupControl(kind, cx, y, w, tight){
  const hd = (t) => label(t, cx - w/2 + 4, y + 10, 'bold 10px system-ui', '#8d9ab4', 'left', 0), dsc = (t) => { if (!tight) label(t, cx, y + 62, '11px system-ui', '#8d9ab4', 'center', 0); };
  const dcol = {facil: '#7dff9a', normal: '#19c6ff', dificil: '#ff6b6b'}, acol = {novato: '#b4bfd6', estandar: '#19c6ff', veterano: '#ffd84a', maestro: '#ff5f9e'};
  if (kind === 'map'){
    hd('MAPA'); const nI = MAP_IDS.indexOf(mapId), my2 = y + 34, ax0 = Math.min(w/2 - 24, 170);
    ctx.font = 'bold 17px system-ui'; const nmW = ctx.measureText(MAP.name).width;
    rr(cx - nmW/2 - 28, my2 - 8, 16, 16, 5); ctx.fillStyle = MAP.bg; ctx.fill(); ctx.strokeStyle = MAP.border; ctx.lineWidth = 2.5; ctx.stroke();
    label(MAP.name, cx + 4, my2 + 6, 'bold 17px system-ui', '#ffd84a', 'center', 0);
    if (!tight) label(MAP.desc, cx, my2 + 26, '11px system-ui', '#8d9ab4', 'center', 0);
    [[cx - ax0, '◀', -1], [cx + ax0, '▶', 1]].forEach(([ax, t, d]) => { const on = hov(ax - 22, my2 - 20, 44, 44); ctx.beginPath(); ctx.arc(ax, my2, 18, 0, 7); ctx.fillStyle = on ? 'rgba(25,198,255,.3)' : 'rgba(255,255,255,.07)'; ctx.fill(); ctx.strokeStyle = on ? '#6fdcff' : 'rgba(150,172,214,.4)'; ctx.lineWidth = 1.5; ctx.stroke(); label(t, ax, my2 + 6, 'bold 16px system-ui', '#19c6ff', 'center', 0); uiButtons.push({x: ax - 22, y: my2 - 22, w: 44, h: 44, fn: () => buildMap(MAP_IDS[(nI + d + MAP_IDS.length) % MAP_IDS.length])}); });
    MAP_IDS.forEach((id, i) => { const dx = cx + (i - (MAP_IDS.length - 1)/2)*16; ctx.fillStyle = id === mapId ? '#ffd84a' : '#3b4676'; ctx.beginPath(); ctx.arc(dx, my2 + (tight ? 28 : 42), id === mapId ? 4 : 3, 0, 7); ctx.fill(); });
    return tight ? 66 : 80;
  }
  if (kind === 'size'){ hd('TAMAÑO DEL MAPA'); seg(cx, y + 16, SIZE_IDS, id => SIZES[id].name, sizeId, setSize, () => '#19c6ff', w); const S = SIZES[sizeId]; dsc(S.desc + ' · ' + Math.round(DIFFS[diffId].bots*S.bots) + ' rivales · ' + shapeTarget() + ' objetos'); return tight ? 54 : 76; }
  if (kind === 'diff'){ hd('DIFICULTAD'); seg(cx, y + 16, DIFF_IDS, id => DIFFS[id].name, diffId, setDiff, id => dcol[id], w); dsc(DIFFS[diffId].desc); return tight ? 54 : 76; }
  hd('IA RIVAL'); seg(cx, y + 16, AI_IDS, id => AIS[id].name, aiId, setAi, id => acol[id], w); dsc(AIS[aiId].desc); return tight ? 54 : 76;
}
const SHOW = ['base', 'duo', 'sniper', 'octo', 'rapaces', 'fulgor', 'titan', 'halo', 'cascada', 'artillera'];
// ---- v60: identidad WebTD ----
const BRAND = {cyan: '#19c6ff', ice: '#bff1ff', orange: '#ff8a1f', gold: '#ffd24a', violet: '#8b5cf6', space: '#060b1e', navy: '#0b1738'};
function logoMark(g, cx, cy, R, o = {}){
  g.save(); g.translate(cx, cy); g.scale(R, R); g.lineJoin = 'miter'; g.lineCap = 'round';
  const hex = (k) => { g.beginPath(); for (let i = 0; i < 6; i++){ const a = -Math.PI/2 + i*Math.PI/3; g[i ? 'lineTo' : 'moveTo'](Math.cos(a)*k, Math.sin(a)*k); } g.closePath(); };
  if (o.glow !== 0){ g.shadowColor = BRAND.cyan; g.shadowBlur = R*(o.glow || .35)*R/R; }
  hex(1); const bg = g.createRadialGradient(0, -.2, .1, 0, 0, 1); bg.addColorStop(0, '#14306b'); bg.addColorStop(1, '#050a1e'); g.fillStyle = bg; g.fill();
  g.shadowBlur = 0; const eg = g.createLinearGradient(-1, -1, 1, 1); eg.addColorStop(0, BRAND.ice); eg.addColorStop(.5, BRAND.cyan); eg.addColorStop(1, '#2457ff'); g.lineWidth = .085; g.strokeStyle = eg; hex(1); g.stroke();
  g.lineWidth = .02; g.strokeStyle = 'rgba(120,215,255,.4)'; hex(.8); g.stroke();
  // arco naranja de órbita
  g.lineWidth = .06; g.strokeStyle = BRAND.orange; g.lineCap = 'butt'; for (const [x1, y1, x2, y2] of [[-.74, -.02, -.6, -.02], [.6, -.02, .74, -.02], [-.07, .72, .07, .72]]){ g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); } g.lineCap = 'round';
  // W angular
  g.lineJoin = 'miter'; g.miterLimit = 6; g.lineWidth = .17; const wg = g.createLinearGradient(0, -.4, 0, .4); wg.addColorStop(0, '#ffffff'); wg.addColorStop(1, BRAND.ice); g.strokeStyle = wg;
  g.beginPath(); g.moveTo(-.56, -.36); g.lineTo(-.29, .3); g.lineTo(0, -.18); g.lineTo(.29, .3); g.lineTo(.56, -.36); g.stroke();
  // objetivo (TD): rombo naranja sobre la W
  g.save(); g.shadowColor = BRAND.orange; g.shadowBlur = R*.2; g.translate(0, -.5); g.rotate(Math.PI/4); g.fillStyle = BRAND.orange; g.fillRect(-.075, -.075, .15, .15); g.restore();
  g.restore();
}
function drawTitle(x, y, size, align, noLogo){
  ctx.save(); ctx.font = '900 ' + size + 'px Orbitron, system-ui'; ctx.lineJoin = 'round'; ctx.textAlign = 'left'; try { ctx.letterSpacing = Math.round(size*.05) + 'px'; } catch(e){}
  const em = noLogo ? 0 : size*.95, gap = (noLogo ? 0 : size*.22), w1 = ctx.measureText('WEB').width, tw0 = w1 + ctx.measureText('TD').width, tw = em + gap + tw0, x0 = align === 'center' ? x - tw/2 : x;
  if (!noLogo) logoMark(ctx, x0 + em/2, y - size*.3, em/2*1.02);
  const tx = x0 + em + gap;
  ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = size*.2; ctx.shadowOffsetY = size*.06;
  for (const [t, px, fill] of [['WEB', tx, 1], ['TD', tx + w1, 0]]){
    ctx.lineWidth = size*.16; ctx.strokeStyle = '#050a1c'; ctx.strokeText(t, px, y);
    const g = ctx.createLinearGradient(0, y - size*.8, 0, y); if (fill){ g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#7fd8ff'); } else { g.addColorStop(0, '#fff1a6'); g.addColorStop(.5, '#ffb52e'); g.addColorStop(1, '#ff6a1a'); } ctx.fillStyle = g;
    ctx.fillText(t, px, y);
  }
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; const ly = y + size*.16; ctx.lineWidth = Math.max(1.5, size*.03);
  const lg = ctx.createLinearGradient(tx, 0, tx + tw0, 0); lg.addColorStop(0, 'rgba(70,210,255,0)'); lg.addColorStop(.2, 'rgba(70,210,255,.95)'); lg.addColorStop(.8, 'rgba(255,170,60,.95)'); lg.addColorStop(1, 'rgba(255,170,60,0)'); ctx.strokeStyle = lg; ctx.beginPath(); ctx.moveTo(tx, ly); ctx.lineTo(tx + tw0, ly); ctx.stroke();
  ctx.restore(); return tw;
}
function showcase(x, y, k){
  const now = performance.now(), cls = SHOW[Math.floor(now/2600) % SHOW.length];
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 34*k, 84*k, 17*k, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,200,110,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y + 30*k, 78*k, 15*k, 0, 0, 7); ctx.stroke();
  const t = {x: 0, y: 0, r: 26, angle: touchMode ? Math.sin(now/1500)*.5 : Math.atan2(mouse.y - y, mouse.x - x), cls, color: paintCol(), pv: 1, vx: 3, vy: 0, recoil: 0, hp: 1, maxHp: 1, hit: 0, shield: 0, name: ''};
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); drawTank(t); ctx.restore();
  label(CLASSES[cls].name.toUpperCase(), x, y + 62*k, 'bold 15px system-ui', UI.gold, 'center', 0);
}
function modeRow(id, x, y, w, h){
  const M = MODES[id], on = id === modeId, h0 = hov(x, y, w, h);
  panel(x, y, w, h, 14, on ? M.col : h0 ? '#4a5a82' : undefined);
  if (on){ rr(x, y, w, h, 14); ctx.globalAlpha = .1; ctx.fillStyle = M.col; ctx.fill(); ctx.globalAlpha = 1; rr(x, y, w, h, 14); ctx.lineWidth = 3; ctx.strokeStyle = M.col; ctx.stroke(); }
  ctx.globalAlpha = on ? .24 : .12; ctx.fillStyle = M.col; ctx.beginPath(); ctx.arc(x + h/2, y + h/2, h*.36, 0, 7); ctx.fill(); ctx.globalAlpha = 1; modeIcon(id, x + h/2, y + h/2, h*.18, M.col);
  const ls = wrapText(M.desc, w - h - 140, '12px system-ui').slice(0, 2), ty = y + h/2 - (ls.length - 1)*8 - 2;
  label(M.name, x + h + 4, ty, 'bold 17px system-ui', on ? '#fff' : UI.text, 'left', 0); ls.forEach((l, i) => label(l, x + h + 4, ty + 19 + i*15, '12px system-ui', UI.dim, 'left', 0));
  label(recText(id), x + w - 16, y + h/2 + 5, 'bold 12px system-ui', M.col, 'right', 0);
  uiButtons.push({x, y, w, h, fn: () => setMode(id)});
}
const lerp = (a, b, k) => a + (b - a)*k;
let TAB_S = 1;
function lobbyTab(x, y, txt, on, fn, dot){
  ctx.font = 'bold ' + (14*TAB_S).toFixed(1) + 'px system-ui'; try { ctx.letterSpacing = (1.2*TAB_S).toFixed(2) + 'px'; } catch(e){} const w = ctx.measureText(txt).width + 26*TAB_S, h = touchMode ? 46 : 38, h0 = hov(x, y, w, h);
  if (on){ ctx.save(); ctx.shadowColor = '#19c6ff'; ctx.shadowBlur = 16; rr(x, y, w, h, 10); const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#d9f6ff'); g.addColorStop(1, '#5fd0ff'); ctx.fillStyle = g; ctx.fill(); ctx.restore(); }
  else if (h0){ rr(x, y, w, h, 10); ctx.fillStyle = 'rgba(60,160,255,.18)'; ctx.fill(); ctx.strokeStyle = 'rgba(120,220,255,.6)'; ctx.lineWidth = 1.5; ctx.stroke(); }
  ctx.textAlign = 'center'; ctx.fillStyle = on ? '#05122a' : h0 ? '#fff' : '#b7d6f2'; ctx.fillText(txt, x + w/2, y + h/2 + 5); ctx.textAlign = 'left'; try { ctx.letterSpacing = '0px'; } catch(e){}
  if (!on){ ctx.fillStyle = h0 ? '#7fe3ff' : 'rgba(110,190,255,.28)'; ctx.fillRect(x + w*.2, y + h - 3, w*.6, 2); }
  if (dot){ ctx.fillStyle = '#ff5a5f'; ctx.beginPath(); ctx.arc(x + w - 9, y + 9, 5, 0, 7); ctx.fill(); ctx.strokeStyle = '#0b1020'; ctx.lineWidth = 2; ctx.stroke(); }
  if (fn) uiButtons.push({x, y, w, h, fn}); return w;
}
function ringBadge(x, y, w, h, f, col, big, small, fn){
  const h0 = fn && hov(x, y, w, h); panel(x, y, w, h, 16, h0 ? col : undefined);
  const cx = x + w/2, cy = y + h/2 - 6, r = Math.min(w, h)*.34;
  ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,.1)'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
  ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI/2, -Math.PI/2 + Math.PI*2*Math.max(.02, f)); ctx.stroke(); ctx.shadowBlur = 0; ctx.lineCap = 'butt';
  label(big, cx, cy + 8, 'bold ' + (String(big).length > 3 ? 18 : 26) + 'px system-ui', '#fff', 'center', 0); label(small, cx, y + h - 10, 'bold 10px system-ui', UI.dim, 'center', 0);
  if (fn) uiButtons.push({x, y, w, h, fn});
}
function heroShip(x, y, k, M){
  const now = performance.now(), cls = shipsOwn[selShip] ? selShip : 'base', col = M.col;
  // haz de luz
  ctx.save(); const bg = ctx.createLinearGradient(0, y - 300*k, 0, y + 40*k); bg.addColorStop(0, 'rgba(255,255,255,0)'); bg.addColorStop(1, 'rgba(160,220,255,.16)');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(x - 40*k, y - 300*k); ctx.lineTo(x + 40*k, y - 300*k); ctx.lineTo(x + 120*k, y + 34*k); ctx.lineTo(x - 120*k, y + 34*k); ctx.closePath(); ctx.fill(); ctx.restore();
  // plataforma
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const pg = ctx.createRadialGradient(x, y + 34*k, 4, x, y + 34*k, 130*k); pg.addColorStop(0, col + 'aa'); pg.addColorStop(1, col + '00'); ctx.fillStyle = pg; ctx.beginPath(); ctx.ellipse(x, y + 34*k, 130*k, 30*k, 0, 0, 7); ctx.fill(); ctx.restore();
  for (const [rx, ry, c, lw, a] of [[112, 24, 'rgba(255,255,255,.28)', 2, 0], [92, 19, col, 3, 1], [70, 14, '#ffc83d', 2, 2]]){ ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash(a === 2 ? [10, 8] : []); ctx.lineDashOffset = -now/40*(a === 2 ? 1 : 0); ctx.beginPath(); ctx.ellipse(x, y + 34*k, rx*k, ry*k, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 34*k, 56*k, 10*k, 0, 0, 7); ctx.fill();
  const bob = Math.sin(now/750)*5*k;
  const t = {x: 0, y: 0, r: 26, angle: touchMode ? Math.sin(now/1500)*.5 : Math.atan2(mouse.y - (y + bob), mouse.x - x), cls, color: paintCol(), pv: 1, vx: 3, vy: 0, recoil: 0, hp: 1, maxHp: 1, hit: 0, shield: 0, name: ''};
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(k, k); drawTank(t); ctx.restore();
  // partículas subiendo
  for (let i = 0; i < 12; i++){ const ph = ((now/2600) + i/12) % 1, px = x + Math.sin(i*7.3)*100*k, py = y + 30*k - ph*180*k; ctx.globalAlpha = (1 - ph)*.5; ctx.fillStyle = i % 3 ? col : '#ffc83d'; ctx.beginPath(); ctx.arc(px, py, 1.6 + (i % 3), 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
  return cls;
}
function lobbyBar(act){
  const L = pilotLevel(), dd = dailyEnsure(), dn = dd.list.filter(q => q.done).length;
  // ---- barra superior ----
  const tb = 66; ctx.fillStyle = 'rgba(5,8,22,.78)'; ctx.fillRect(0, 0, W, tb); g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(255,200,61,0)'); g.addColorStop(.2, 'rgba(255,200,61,.55)'); g.addColorStop(.8, 'rgba(25,198,255,.5)'); g.addColorStop(1, 'rgba(25,198,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, tb - 1.5, W, 1.5);
  const tw0 = drawTitle(36, 42, 28, 'left'); let tx = 36 + tw0 + 38; const ty = touchMode ? 10 : 14;
  { const names = ['JUGAR', 'NAVES', 'HANGAR', 'DESAFÍOS', 'LOGROS', 'RÉCORDS', tutDone ? 'TUTORIAL' : 'TUTORIAL ★', 'AJUSTES'], avail = (W - 36 - 48 - 104 - 12 - 8 - 58) - 14 - tx;
    TAB_S = 1; let tot = 0; ctx.font = 'bold 14px system-ui'; try { ctx.letterSpacing = '1.2px'; } catch(e){} for (const nm of names) tot += ctx.measureText(nm).width + 26 + 5; try { ctx.letterSpacing = '0px'; } catch(e){}
    TAB_S = Math.max(.6, Math.min(1, avail/tot)); }
  tx += lobbyTab(tx, ty, 'JUGAR', act === 'main', act === 'main' ? null : () => { menuPage = 'main'; }) + 2;
  tx += lobbyTab(tx, ty, 'NAVES', act === 'naves', () => { menuPage = 'naves'; navPage = 0; navMsg = null; }) + 6;
  tx += lobbyTab(tx, ty, 'HANGAR', act === 'hangar', () => { menuPage = 'hangar'; hangarMsg = null; }) + 6;
  tx += lobbyTab(tx, ty, 'DESAFÍOS', act === 'desafios', () => { menuPage = 'desafios'; }, dn < 3) + 6;
  tx += lobbyTab(tx, ty, 'LOGROS', act === 'logros', () => { menuPage = 'logros'; achPage = 0; }) + 6;
  tx += lobbyTab(tx, ty, 'RÉCORDS', act === 'records', () => { menuPage = 'records'; }) + 6;
  tx += lobbyTab(tx, ty, tutDone ? 'TUTORIAL' : 'TUTORIAL ★', false, startTutorial) + 2;
  lobbyTab(tx, ty, 'AJUSTES', act === 'ajustes', () => { menuPage = 'ajustes'; });
  btn(W - 36 - 48 - 104 - 12 - 8 - 58, 16, 58, 34, lang === 'en' ? 'EN' : 'ES', () => setLang(lang === 'en' ? 'es' : 'en'), {primary: false, font: 13, r: 17});
  { const cw = 104, cx0 = W - 36 - 48 - cw - 12; rr(cx0, 16, cw, 34, 17); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 1.5; ctx.stroke(); coin(cx0 + 20, 33, 10); label(prof.cr, cx0 + 38, 39, 'bold 16px system-ui', '#ffe27a', 'left', 0);
    const ax = W - 36 - 24, ay = 33; ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(ax, ay, 20, 0, 7); ctx.stroke(); ctx.strokeStyle = '#3ed16b'; ctx.beginPath(); ctx.arc(ax, ay, 20, -Math.PI/2, -Math.PI/2 + Math.PI*2*L.cur/L.need); ctx.stroke();
    ctx.fillStyle = '#1c2540'; ctx.beginPath(); ctx.arc(ax, ay, 15, 0, 7); ctx.fill(); label(L.n, ax, ay + 5, 'bold 14px system-ui', '#fff', 'center', 0); }
}
function menuLobby(){
  const M = MODES[modeId], now = performance.now(), L = pilotLevel(), dd = dailyEnsure(), dn = dd.list.filter(q => q.done).length;
  let g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(3,6,18,.82)'); g.addColorStop(.42, 'rgba(3,6,18,.22)'); g.addColorStop(1, 'rgba(3,6,18,.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createLinearGradient(0, H*.55, 0, H); g.addColorStop(0, 'rgba(3,6,18,0)'); g.addColorStop(1, 'rgba(3,6,18,.7)'); ctx.fillStyle = g; ctx.fillRect(0, H*.55, W, H*.45);
  lobbyBar('main');
  const tb = 66;
  // ---- columna izquierda ----
  const lx = 40, lw = Math.min(390, W*.3), bottom = H - 30;
  const jh = 84, jy = bottom - jh; btn(lx, jy, lw, jh, 'JUGAR', () => startGame(), {font: 36, r: 18, pulse: true, col: '#ffc83d'});
  const sy = jy - 10 - 42; btn(lx, sy, lw, 42, MAP.name + ' · ' + SIZES[sizeId].name + ' · ' + DIFFS[diffId].name + ' · IA ' + AIS[aiId].name + '  ›', () => { menuPage = 'setup'; }, {primary: false, font: 11, r: 12});
  const mh = 196, my = sy - 12 - mh; panel(lx, my, lw, mh, 18, M.col + 'cc');
  ctx.save(); rr(lx, my, lw, mh, 18); ctx.clip(); const mg = ctx.createLinearGradient(lx, my, lx + lw, my + 120); mg.addColorStop(0, shade(M.col, -.55)); mg.addColorStop(1, shade(M.col, -.15)); ctx.fillStyle = mg; ctx.fillRect(lx, my, lw, 124);
  ctx.globalAlpha = .12; ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; for (let i = -2; i < 9; i++){ ctx.beginPath(); ctx.moveTo(lx + i*52 + (now/60)%52, my + 124); ctx.lineTo(lx + i*52 + 90 + (now/60)%52, my); ctx.stroke(); } ctx.globalAlpha = 1;
  const rg = ctx.createRadialGradient(lx + lw*.72, my + 62, 4, lx + lw*.72, my + 62, 90); rg.addColorStop(0, M.col + '88'); rg.addColorStop(1, M.col + '00'); ctx.fillStyle = rg; ctx.fillRect(lx, my, lw, 124); ctx.restore();
  ctx.save(); ctx.translate(lx + lw*.72, my + 62); ctx.scale(2.6, 2.6); modeIcon(modeId, 0, 0, 16, '#fff'); ctx.restore();
  label('MODO DE JUEGO', lx + 18, my + 28, 'bold 10px system-ui', 'rgba(255,255,255,.7)', 'left', 0);
  label(M.name.toUpperCase(), lx + 18, my + 62, 'bold 26px system-ui', '#fff', 'left', 2);
  wrapText(M.desc, lw*.5, '12px system-ui').slice(0, 3).forEach((l, i) => label(l, lx + 18, my + 82 + i*15, '12px system-ui', 'rgba(255,255,255,.85)', 'left', 0));
  label(recText(modeId), lx + 18, my + 112, 'bold 11px system-ui', '#ffe27a', 'left', 0);
  btn(lx + 14, my + mh - 12 - 40, lw - 28, 40, 'CAMBIAR MODO', () => { menuPage = 'modos'; }, {col: '#2d9dff', font: 15, r: 12});
  // desafío diario
  const dy0 = tb + 26, dh = 118; panel(lx, dy0, lw, dh, 16, dn < 3 ? 'rgba(255,200,61,.45)' : 'rgba(61,209,107,.5)');
  label('DESAFÍO DIARIO', lx + 18, dy0 + 26, 'bold 11px system-ui', UI.gold, 'left', 0); label(dn + '/3', lx + lw - 18, dy0 + 26, 'bold 12px system-ui', dn < 3 ? '#fff' : UI.green, 'right', 0);
  const q = dd.list.find(z => !z.done);
  if (q){ const pv = Math.min(q.tgt, dd.prog[q.stat] || 0); wrapText(q.txt, lw - 36, 'bold 15px system-ui').slice(0, 2).forEach((l, i) => label(l, lx + 18, dy0 + 52 + i*19, 'bold 15px system-ui', '#fff', 'left', 0));
    bar(lx + 18, dy0 + dh - 30, lw - 36 - 70, 8, pv/q.tgt, '#ffc83d', '#ffe27a'); coin(lx + lw - 70, dy0 + dh - 26, 9); label('+' + q.rew, lx + lw - 56, dy0 + dh - 21, 'bold 14px system-ui', '#ffe27a', 'left', 0); }
  else { label('¡TODOS COMPLETADOS!', lx + 18, dy0 + 62, 'bold 17px system-ui', UI.green, 'left', 0); label('Racha de ' + (dd.streak || 0) + ' día(s). Vuelve mañana.', lx + 18, dy0 + 86, '13px system-ui', UI.dim, 'left', 0); }
  uiButtons.push({x: lx, y: dy0, w: lw, h: dh, fn: () => { menuPage = 'desafios'; }});
  { const ty0 = dy0 + dh + 16, th = my - 16 - ty0; if (th >= 86){ const TIPS = ['Alcanza el nivel 4 para evolucionar tu nave. ¡Hay ' + (Object.keys(CLASSES).length - 1) + ' clases distintas!', 'Con todas las mejoras al máximo se desbloquea la Maestría dorada (tecla 7).', 'Las naves eléctricas lanzan rayos automáticos que saltan entre enemigos.', 'Torreta, Fortín y Artillera llevan torretas que apuntan y disparan solas.', 'En el Laboratorio puedes probar cualquier nave y su habilidad.', 'El escudo de energía se regenera si pasas unos segundos sin recibir daño.', 'Completa los 3 desafíos diarios para mantener tu racha.'], tip = TIPS[Math.floor(now/7000) % TIPS.length];
      panel(lx, ty0, lw, Math.min(th, 120), 16, 'rgba(25,198,255,.35)'); label('CONSEJO', lx + 18, ty0 + 26, 'bold 11px system-ui', '#4fd8ff', 'left', 0);
      wrapText(tip, lw - 36, '14px system-ui').slice(0, 3).forEach((l, i) => label(l, lx + 18, ty0 + 52 + i*19, '14px system-ui', '#e6ebff', 'left', 0)); } }
  // ---- columna derecha ----
  const rw = 118, rx = W - 36 - rw, nA = Object.keys(achDone).length, ry = Math.max(tb + 30, H*.5 - 150);
  ringBadge(rx, ry, rw, 128, L.cur/L.need, '#3ed16b', 'N' + L.n, 'PILOTO', null);
  ringBadge(rx, ry + 140, rw, 128, nA/ACH.length, '#ffc83d', nA + '/' + ACH.length, 'LOGROS', () => { menuPage = 'logros'; achPage = 0; });
  btn(rx - 52 - 110, bottom - 40, 100, 40, 'ONLINE', () => { menuPage = 'online'; }, {col: '#19a8e6', font: 12, r: 12});
  btn(rx - 52, bottom - 40, rw + 52, 40, 'LABORATORIO', () => { setMode('lab'); startGame(); }, {col: '#ff9d4a', font: 12, r: 12});
  // ---- héroe ----
  const hx0 = lx + lw + 40, hx1 = rx - 30, hx = (hx0 + hx1)/2, k = Math.max(1.3, Math.min(2.8, H/380, (hx1 - hx0)/340)), hy = Math.max(tb + 150*k, H*.42);
  const cls = heroShip(hx, hy, k, M);
  const nm = playerName || 'Piloto'; ctx.font = 'bold 18px system-ui'; const nw = ctx.measureText(nm).width + 64, nx = hx - nw/2, ny = hy - 62*k - 34;
  rr(nx, ny, nw, 36, 18); ctx.fillStyle = 'rgba(8,12,30,.78)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#ffc83d'; ctx.beginPath(); ctx.arc(nx + 18, ny + 18, 13, 0, 7); ctx.fill(); label(L.n, nx + 18, ny + 23, 'bold 13px system-ui', '#1a1204', 'center', 0); label(nm, nx + 38, ny + 24, 'bold 18px system-ui', '#fff', 'left', 0);
  label(CLASSES[cls].name.toUpperCase(), hx, hy + 66*k, 'bold 15px system-ui', shipCol(cls), 'center', 0);
  { const own = Object.keys(shipsOwn).filter(q => CLASSES[q]).length, tot = Object.keys(CLASSES).length, ay = hy + 4;
    label(own + '/' + tot + ' naves', hx, hy + 66*k + 17, '11px system-ui', UI.dim, 'center', 0);
    btn(hx - 150*k*.62 - 22, ay - 18, 44, 44, '◀', () => cycleShip(-1), {primary: false, font: 18, r: 22}); btn(hx + 150*k*.62 - 22, ay - 18, 44, 44, '▶', () => cycleShip(1), {primary: false, font: 18, r: 22});
    uiButtons.push({x: hx - 60*k, y: hy - 50*k, w: 120*k, h: 100*k, fn: () => { menuPage = 'naves'; navPage = 0; navMsg = null; }}); }
  // ranuras de cosméticos
  const slots = ['paint', 'trail', 'fx', 'badge'];
  for (let si = 0; si < 4; si++){ const kind = slots[si], px = hx + (si - 1.5)*92, py = Math.min(hy + 78*k + 62, H - 30 - 46 - 76), it = cosmItem(kind, prof.eq[kind]), h0 = hov(px - 34, py - 34, 68, 68);
    ctx.fillStyle = h0 ? 'rgba(255,255,255,.16)' : 'rgba(8,12,30,.6)'; ctx.beginPath(); ctx.arc(px, py, 32, 0, 7); ctx.fill(); ctx.strokeStyle = h0 ? '#fff' : 'rgba(255,255,255,.28)'; ctx.lineWidth = 2; ctx.stroke();
    cosmThumb(kind, it, px - 34, py - 34, 68, 68); label(COSM_TABS.find(z => z[0] === kind)[1], px, py + 50, 'bold 9px system-ui', UI.dim, 'center', 0);
    uiButtons.push({x: px - 34, y: py - 34, w: 68, h: 68, fn: () => { menuPage = 'hangar'; hangarMsg = null; }}); }
  { const fw = Math.max(150, Math.min(270, (rx - 52 - 110) - (lx + lw) - 60)), fy = H - 30 - 46, fx = Math.max(lx + lw + 20, Math.min(hx - fw/2, rx - 52 - 110 - 14 - fw)); nameField(fx, fy, fw, 46); }
}
let dataMsg = '', navPage = 0, navMsg = null;
const shipOrder = () => labList().filter(k => shipsOwn[k]);
function cycleShip(d){ const l = shipOrder(); if (!l.length) return; const i = Math.max(0, l.indexOf(selShip)); selectShip(l[(i + d + l.length) % l.length]); }
function navesPageUI(cx, y, small){
  const L = labList(), own = L.filter(k => shipsOwn[k]).length;
  label('NAVES', cx, y + (small ? 8 : 16), 'bold ' + (small ? 14 : 20) + 'px system-ui', UI.text, 'center', 0);
  label(own + '/' + L.length + ' desbloqueadas · derrota a una nave rival para conseguirla', cx, y + (small ? 22 : 36), '12px system-ui', UI.dim, 'center', 0); y += small ? 30 : 48;
  const cols = W >= 760 ? 5 : W >= 560 ? 4 : W >= 400 ? 3 : 2, gap = 8, cw = Math.min(150, (Math.min(W - 24, 800) - gap*(cols - 1))/cols), ch = small ? 84 : 104;
  const rows = Math.max(1, Math.floor((H - y - 76)/(ch + gap))), per = rows*cols, pages = Math.ceil(L.length/per); navPage = Math.max(0, Math.min(pages - 1, navPage));
  const x0 = cx - (cols*cw + (cols - 1)*gap)/2;
  L.slice(navPage*per, navPage*per + per).forEach((k, i) => {
    const c = i % cols, r = Math.floor(i/cols), x = x0 + c*(cw + gap), yy = y + r*(ch + gap), have = !!shipsOwn[k], sel = k === selShip, h0 = hov(x, yy, cw, ch), col = shipCol(k);
    panel(x, yy, cw, ch, 12, sel ? 'rgba(62,209,107,.9)' : h0 && have ? '#6b7fb0' : have ? col + '66' : null);
    ctx.save(); if (!have) ctx.globalAlpha = .35; drawTankIcon(x + cw/2, yy + ch*.38, Math.min(24, ch*.26), k, have ? col : '#59627e'); ctx.restore();
    if (!have){ label('🔒', x + cw/2, yy + ch*.38 + 6, '20px system-ui', '#e3e9f6', 'center', 0); }
    label(have ? CLASSES[k].name : '???', x + cw/2, yy + ch - 22, 'bold 12px system-ui', have ? '#fff' : UI.dim, 'center', 0);
    label(sel ? 'EN USO' : have ? 'ELEGIR' : 'BLOQUEADA', x + cw/2, yy + ch - 7, 'bold 10px system-ui', sel ? UI.green : have ? col : UI.dim, 'center', 0);
    if (have) uiButtons.push({x, y: yy, w: cw, h: ch, fn: () => { selectShip(k); navMsg = {t: performance.now(), txt: CLASSES[k].name + ': ' + (POWER[k] || '')}; }});
  });
  const by = H - 54;
  btn(cx - 188, by, 120, 42, '‹ VOLVER', () => { menuPage = 'main'; }, {primary: false, font: 15, r: 14});
  if (pages > 1){ btn(cx - 50, by, 44, 42, '◀', () => { navPage = (navPage + pages - 1) % pages; }, {primary: false, font: 15, r: 12}); label((navPage + 1) + '/' + pages, cx + 22, by + 27, 'bold 14px system-ui', '#e3e9f6', 'center', 0); btn(cx + 50, by, 44, 42, '▶', () => { navPage = (navPage + 1) % pages; }, {primary: false, font: 15, r: 12}); }
  if (navMsg && performance.now() - navMsg.t < 4000) label(navMsg.txt, cx, by - 8, 'bold 13px system-ui', UI.green, 'center', 3);
}
const NS_KEYS = () => { const o = {}; try { for (let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i); if (k && k.startsWith('ns_')) o[k] = localStorage.getItem(k); } } catch(e){} return o; };
function exportProgress(){
  const txt = JSON.stringify({game: 'webtd', v: 1, date: new Date().toISOString(), data: NS_KEYS()});
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], {type: 'application/json'})); a.download = 'webtd-progreso.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); dataMsg = 'Archivo neon-siege-progreso.json generado.'; } catch(e){ dataMsg = 'No se pudo crear el archivo.'; }
  try { if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => { dataMsg += ' También copiado al portapapeles.'; }, () => {}); } catch(e){}
}
function applyImport(txt){
  let j; try { j = JSON.parse(txt); } catch(e){ dataMsg = 'El archivo no es válido.'; return; }
  if (!j || (j.game !== 'webtd' && j.game !== 'neon-siege') || !j.data || typeof j.data !== 'object'){ dataMsg = 'Ese archivo no es un progreso de WebTD.'; return; }
  let n = 0; try { for (const k in j.data) if (/^ns_[a-z0-9_]+$/.test(k) && typeof j.data[k] === 'string'){ localStorage.setItem(k, j.data[k]); n++; } } catch(e){ dataMsg = 'No se pudo guardar.'; return; }
  dataMsg = 'Importado (' + n + ' datos). Recargando…'; setTimeout(() => location.reload(), 700);
}
function importProgress(){
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json,text/plain'; inp.style.display = 'none';
  inp.onchange = () => { const f = inp.files && inp.files[0]; if (!f){ return; } const r = new FileReader(); r.onload = () => applyImport(String(r.result)); r.readAsText(f); inp.remove(); };
  document.body.appendChild(inp); inp.click();
}
function pasteImport(){ let v = null; try { v = prompt('Pega aquí el progreso copiado:'); } catch(e){} if (v) applyImport(v); else dataMsg = 'Pegado cancelado (o bloqueado por el navegador).'; }
function dataPage(cx, y, small){
  label('DATOS Y RENDIMIENTO', cx, y + (small ? 8 : 16), 'bold ' + (small ? 14 : 20) + 'px system-ui', UI.text, 'center', 0); y += small ? 20 : 34;
  const w = Math.min(W - 24, 480), rh = small ? 44 : 56, x0 = cx - w/2, rows = 5;
  panel(x0, y, w, rows*rh + 12, 16);
  const row = (i, name, sub, fn2) => { const yy = y + 6 + i*rh; label(name, x0 + 18, yy + rh/2 - 2, 'bold 14px system-ui', UI.text, 'left', 0); label(sub, x0 + 18, yy + rh/2 + 14, '11px system-ui', UI.dimmer, 'left', 0); fn2(yy, x0 + w - 18); if (i < rows - 1){ ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(x0 + 14, yy + rh - 1, w - 28, 1); } };
  row(4, 'Idioma · Language', 'Español / English', (yy, rx2) => seg(rx2 - 105, yy + rh/2 - 16, ['es', 'en'], id => id === 'es' ? 'Español' : 'English', lang, setLang, () => UI.gold, 210));
  row(0, 'Calidad gráfica', 'Auto baja los efectos si va lento', (yy, rx2) => seg(rx2 - 105, yy + rh/2 - 16, ['auto', 'high', 'low'], id => ({auto: 'Auto', high: 'Alta', low: 'Baja'})[id], qSet, setQuality, () => UI.gold, 210));
  row(1, 'Copia de seguridad', 'Guarda tu progreso en un archivo', (yy, rx2) => btn(rx2 - 170, yy + rh/2 - 17, 170, 34, 'EXPORTAR', exportProgress, {col: UI.green, font: 12, r: 10}));
  row(2, 'Restaurar copia', 'Desde archivo o pegando el texto', (yy, rx2) => { btn(rx2 - 170, yy + rh/2 - 17, 108, 34, 'ARCHIVO', importProgress, {col: '#3b82f6', font: 12, r: 10}); btn(rx2 - 56, yy + rh/2 - 17, 56, 34, 'PEGAR', pasteImport, {col: '#3b82f6', font: 11, r: 10}); });
  row(3, 'Borrar progreso', 'Récords, logros, naves, estadísticas', (yy, rx2) => { const armed = resetArm > 0 && performance.now() - resetArm < 3000; btn(rx2 - 170, yy + rh/2 - 17, 170, 34, armed ? '¿SEGURO? PULSA OTRA VEZ' : 'BORRAR PROGRESO', () => { if (armed){ achDone = {}; lstats = {}; records = {}; hist = []; bestScore = 0; tutDone = false; adapt = 0; shipsOwn = {base: 1}; selShip = 'base'; for (const k of ['ns_ach', 'ns_stats', 'ns_rec', 'ns_best', 'ns_tut', 'ns_adapt', 'ns_hist', 'ns_ships', 'ns_selship']) try { localStorage.removeItem(k); } catch(e){} resetArm = 0; dataMsg = 'Progreso borrado.'; } else resetArm = performance.now(); }, {col: UI.red, font: armed ? 10 : 12, r: 10}); });
  y += rows*rh + 12 + 12;
  if (dataMsg){ wrapText(dataMsg, w, '12px system-ui').slice(0, 2).forEach((l, i) => label(l, cx, y + 10 + i*16, '12px system-ui', '#ffc83d', 'center', 0)); y += 36; }
  btn(cx - 100, Math.min(y + 8, H - 62), 200, 46, '‹ VOLVER', () => { menuPage = 'ajustes'; }, {primary: false, font: 16, r: 14});
}
function accPage(cx, y, small){
  label('ACCESIBILIDAD', cx, y + (small ? 8 : 16), 'bold ' + (small ? 14 : 20) + 'px system-ui', UI.text, 'center', 0); y += small ? 20 : 34;
  const w = Math.min(W - 24, 480), rh = small ? 44 : 56, x0 = cx - w/2, rows = 4;
  panel(x0, y, w, rows*rh + 12, 16);
  const row = (i, name, sub, fn2) => { const yy = y + 6 + i*rh; label(name, x0 + 18, yy + rh/2 - 2, 'bold 14px system-ui', UI.text, 'left', 0); label(sub, x0 + 18, yy + rh/2 + 14, '11px system-ui', UI.dimmer, 'left', 0); fn2(yy, x0 + w - 18); if (i < rows - 1){ ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(x0 + 14, yy + rh - 1, w - 28, 1); } };
  const yn = (k, good) => (yy, rx2) => seg(rx2 - 75, yy + rh/2 - 16, ['si', 'no'], id => id === 'si' ? 'Sí' : 'No', ACC[k] ? 'si' : 'no', id => setAcc(k, id === 'si'), id => id === 'si' ? UI.green : '#6b7a99', 150);
  row(0, 'Tamaño de texto', 'Agranda los textos del juego', (yy, rx2) => seg(rx2 - 105, yy + rh/2 - 16, ['1', '1.25', '1.5'], id => Math.round(+id*100) + '%', String(ACC.text), id => setAcc('text', +id), () => UI.gold, 210));
  row(1, 'Modo daltónico', 'Aro naranja en enemigos y vida azul', yn('cb'));
  row(2, 'Temblor de pantalla', 'Desactívalo si te marea', yn('shake'));
  row(3, 'Destellos de daño', 'Viñeta roja al recibir golpes', yn('flash'));
  y += rows*rh + 12 + 14;
  label('Vista previa', cx, y + 4, 'bold 10px system-ui', UI.dimmer, 'center', 0);
  label('Así se verán los textos', cx, y + 28, 'bold 16px system-ui', UI.text, 'center', 0);
  if (ACC.cb){ const px0 = cx - 60; ctx.strokeStyle = '#ffa31a'; ctx.lineWidth = 3; ctx.setLineDash([9, 7]); ctx.beginPath(); ctx.arc(px0 + 120, y + 70, 24, 0, 7); ctx.stroke(); ctx.setLineDash([]); drawTankIcon(px0 + 120, y + 70, 16, 'rapaces', '#ff5f6d'); drawTankIcon(px0, y + 70, 16, 'base', '#19c6ff'); label('Tú', px0, y + 106, '11px system-ui', UI.dim, 'center', 0); label('Enemigo', px0 + 120, y + 106, '11px system-ui', UI.dim, 'center', 0); y += 100; }
  btn(cx - 100, Math.min(y + 60, H - 62), 200, 46, '‹ VOLVER', () => { menuPage = 'ajustes'; }, {primary: false, font: 16, r: 14});
}
function controlsPage(cx, y, small){
  label('CONTROLES', cx, y + (small ? 8 : 16), 'bold ' + (small ? 14 : 20) + 'px system-ui', UI.text, 'center', 0); y += small ? 20 : 34;
  const w = Math.min(W - 24, 480), rh = small ? 30 : 38, x0 = cx - w/2, n = BIND_IDS.length;
  panel(x0, y, w, n*rh + 12, 16);
  BIND_IDS.forEach((a, i) => { const yy = y + 6 + i*rh, on = rebinding === a; label(BIND_DEF[a][1], x0 + 18, yy + rh/2 + 5, 'bold 14px system-ui', UI.text, 'left', 0);
    btn(x0 + w - 18 - 140, yy + 3, 140, rh - 6, on ? 'Pulsa una tecla…' : keyName(BIND[a]), () => { rebinding = on ? null : a; rebindMsg = ''; }, {col: on ? '#ffc83d' : '#3b82f6', primary: on, font: 13, r: 9}); });
  y += n*rh + 12 + 8;
  if (rebindMsg){ label(rebindMsg, cx, y + 12, '12px system-ui', '#ffc83d', 'center', 0); y += 20; }
  if (!small){
    const tx = touchMode ? 'Pantalla táctil: joystick izquierdo mueve, derecho apunta y dispara.' : 'Fijas: 1-7 mejoras · Z X C V B G clase · M sonido · N música · F rendimiento · L laboratorio';
    label(tx, cx, y + 14, '11px system-ui', UI.dimmer, 'center', 0); y += 26;
    label(pad.on ? 'MANDO: ' + pad.name : 'MANDO (conecta uno y pulsa un botón)', cx, y + 10, 'bold 10px system-ui', pad.on ? UI.green : UI.dimmer, 'center', 0);
    [['Stick izq.', 'mover'], ['Stick der.', 'apuntar+disparar'], ['R2 / R1', 'disparar'], ['A', 'habilidad'], ['X', 'mejora'], ['D-pad ↑↓', 'elegir mejora'], ['Y', 'árbol'], ['Start', 'pausa']].forEach((q, i) => { const nc = W >= 480 ? 4 : 2, cwd = W >= 480 ? 140 : Math.min(170, (W - 24)/2), col = i % nc, row = Math.floor(i/nc), qx = cx - (nc*cwd)/2 + 10 + col*cwd; label(q[0], qx, y + 32 + row*30, 'bold 11px system-ui', UI.gold, 'left', 0); label(q[1], qx, y + 46 + row*30, '11px system-ui', UI.dim, 'left', 0); });
    y += W >= 480 ? 96 : 156;
  }
  const cbw = Math.min(200, (W - 36)/2);
  btn(cx - cbw - 8, Math.min(y, H - 62), cbw, 46, 'RESTABLECER', () => { for (const k of BIND_IDS) BIND[k] = BIND_DEF[k][0]; saveBind(); rebinding = null; rebindMsg = 'Teclas restablecidas.'; }, {primary: false, font: 14, r: 14});
  btn(cx + 8, Math.min(y, H - 62), cbw, 46, '‹ VOLVER', () => { menuPage = 'ajustes'; rebinding = null; }, {primary: false, font: 16, r: 14});
}
function modesPage(cx, y, small){
  label('ELEGIR MODO DE JUEGO', cx, y + (small ? 8 : 16), 'bold ' + (small ? 14 : 20) + 'px system-ui', UI.text, 'center', 0); y += small ? 22 : 40;
  const gap = 12, cols = W >= 1000 ? 4 : W >= 640 ? 3 : 2, cw = Math.min(210, (W - 24 - gap*(cols - 1))/cols), rowsN0 = Math.ceil(MODE_IDS.length/cols), ch = small ? 74 : Math.max(84, Math.min(156, (H - y - 80)/rowsN0 - gap)), x0 = cx - (cols*cw + (cols - 1)*gap)/2, back = () => { menuPage = 'main'; };
  MODE_IDS.forEach((id, i) => modeCard(id, x0 + (i%cols)*(cw + gap), y + Math.floor(i/cols)*(ch + gap), cw, ch, small, back));
  const rowsN = Math.ceil(MODE_IDS.length/cols); y += rowsN*(ch + gap) + 8;
  btn(cx - 100, Math.min(y, H - 62), 200, 46, '‹ VOLVER', back, {primary: false, font: 16, r: 14});
}
function menuWide(){
  const lx = W*.05, lw = W*.42 - lx, lcx = lx + lw/2, rx = Math.round(W*.52), rw = Math.min(540, W - rx - W*.05);
  drawTitle(lcx, H*.17, Math.min(76, lw/5.4), 'center'); label('Destruye asteroides · Evoluciona · Derrota jefes', lcx, H*.17 + 32, '15px system-ui', UI.dim, 'center', 0);
  showcase(lcx, H*.47, Math.min(2.6, lw/180, H/320));
  const pw = Math.min(lw, 440), ph = 84, px = lcx - pw/2, py = H - ph - 28, nA = Object.keys(achDone).length;
  profChip(px, py - 50, pw, 40);
  panel(px, py, pw, ph, 14);
  [['MEJOR PUNTUACIÓN', bestScore], ['PARTIDAS', lstats.games || 0], ['LOGROS', nA + '/' + ACH.length]].forEach((q, i) => { const qx = px + pw*(i + .5)/3; label(q[0], qx, py + 28, 'bold 9px system-ui', UI.dimmer, 'center', 0); label(q[1], qx, py + 52, 'bold 20px system-ui', i === 0 ? UI.gold : '#fff', 'center', 0); });
  bar(px + 16, py + ph - 14, pw - 32, 6, nA/ACH.length, '#ffc83d', '#ff9d1c');
  let y = Math.max(22, H*.05);
  nameField(rx, y, rw - 108, 48); btn(rx + rw - 100, y, 100, 48, 'AJUSTES', () => { menuPage = 'ajustes'; }, {primary: false, font: 13, r: 12}); y += 48 + 22;
  label('MODO DE JUEGO', rx + 2, y, 'bold 11px system-ui', UI.dimmer, 'left', 0); y += 10;
  const rh = Math.max(40, Math.min(76, (H - y - 268)/7 - 8));
  MODE_IDS.forEach(id => { modeRow(id, rx, y, rw, rh); y += rh + 8; });
  btn(rx, y, rw, 42, 'Personalizar · ' + MAP.name + ' · ' + SIZES[sizeId].name + ' · ' + DIFFS[diffId].name + ' · IA ' + AIS[aiId].name + '  ›', () => { menuPage = 'setup'; }, {primary: false, font: 12, r: 12}); y += 42 + 12;
  btn(rx, y, rw, 64, 'JUGAR', () => startGame(), {font: 28, r: 16, pulse: true}); y += 64 + 12;
  const dd = dailyEnsure(), dn = dd.list.filter(q => q.done).length, b2 = (rw - 10)/2;
  btn(rx, y, b2, 42, 'DESAFÍOS ' + dn + '/3' + (dn < 3 ? ' •' : ''), () => { menuPage = 'desafios'; }, {col: dn < 3 ? '#3b82f6' : '#35435f', font: 13, r: 12}); btn(rx + b2 + 10, y, b2, 42, 'HANGAR', () => { menuPage = 'hangar'; hangarMsg = null; }, {col: UI.gold, font: 13, r: 12}); y += 42 + 10;
  btn(rx, y, b2, 42, tutDone ? 'TUTORIAL' : 'TUTORIAL ★', startTutorial, {col: UI.green, primary: !tutDone, font: 13, r: 12}); btn(rx + b2 + 10, y, b2, 42, 'LOGROS ' + Object.keys(achDone).length + '/' + ACH.length, () => { menuPage = 'logros'; achPage = 0; }, {primary: false, font: 13, r: 12});
}
function cosmThumb(kind, it, x, y, w, h){
  const cx = x + w/2, cy = y + h*.38;
  if (kind === 'paint'){ drawTankIcon(cx, cy, Math.min(26, h*.3), 'base', it.col); }
  else if (kind === 'trail'){ const col = it.col === 'rainbow' ? null : it.col; for (let i = 0; i < 9; i++){ ctx.globalAlpha = .25 + i*.08; ctx.fillStyle = col || 'hsl(' + (i*40 + performance.now()/8 | 0) % 360 + ',95%,62%)'; ctx.beginPath(); ctx.arc(cx - 26 + i*6.5, cy + Math.sin(i*.9)*3, 2 + i*.45, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
  else if (kind === 'fx'){ ctx.strokeStyle = it.col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, 7); ctx.stroke(); ctx.globalAlpha = .5; ctx.beginPath(); ctx.arc(cx, cy, 22, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = it.col; for (let i = 0; i < 8; i++){ const a = i/8*6.28 + .3; ctx.beginPath(); ctx.arc(cx + Math.cos(a)*9, cy + Math.sin(a)*9, 2, 0, 7); ctx.fill(); } }
  else { if (it.sym) label(it.sym, cx, cy + 10, 'bold 28px system-ui', '#ffd84a', 'center', 0); else label('—', cx, cy + 8, 'bold 22px system-ui', UI.dimmer, 'center', 0); }
}
function hangarPageUI(cx, y, small){
  label('HANGAR', cx, y + (small ? 8 : 16), 'bold ' + (small ? 14 : 20) + 'px system-ui', UI.text, 'center', 0);
  { const bx = W - 92; coin(bx, y + (small ? 4 : 10), 9); label(prof.cr, bx + 16, y + (small ? 9 : 16), 'bold 16px system-ui', '#ffe27a', 'left', 0); }
  y += small ? 18 : 32;
  // vista previa de la nave
  const prev = !small && H >= 560, pvH = prev ? 118 : 0;
  if (prev){ const t = {x: 0, y: 0, r: 26, angle: -.25, cls: SHOW[Math.floor(performance.now()/2600) % SHOW.length], color: paintCol(), pv: 1, vx: 5, vy: 0, recoil: 0, hp: 1, maxHp: 1, hit: 0, shield: 0, name: ''};
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(cx, y + 80, 70, 13, 0, 0, 7); ctx.fill(); ctx.save(); ctx.translate(cx, y + 54); ctx.scale(1.5, 1.5); drawTank(t); ctx.restore();
    label((badgeSym() ? badgeSym() + ' ' : '') + player.name, cx, y + 108, 'bold 13px system-ui', '#fff', 'center', 0); y += pvH + 4; }
  const tw = Math.min(W - 24, 520); seg(cx, y + 16, COSM_TABS.map(q => q[0]), id => COSM_TABS.find(q => q[0] === id)[1], hangarTab, id => { hangarTab = id; hangarPage = 0; }, () => '#ffc83d', tw); y += 50;
  const list = COSM[hangarTab], cols = W >= 700 ? 4 : W >= 480 ? 3 : 2, gap = 8, cw = Math.min(150, (Math.min(W - 24, 640) - gap*(cols - 1))/cols), ch = small ? 70 : 88;
  const rows = Math.max(1, Math.floor((H - y - 76)/(ch + gap))), per = rows*cols, pages = Math.ceil(list.length/per); hangarPage = Math.max(0, Math.min(pages - 1, hangarPage));
  const x0 = cx - (cols*cw + (cols - 1)*gap)/2;
  list.slice(hangarPage*per, hangarPage*per + per).forEach((it, i) => {
    const c = i % cols, r = Math.floor(i/cols), x = x0 + c*(cw + gap), yy = y + r*(ch + gap), eq = prof.eq[hangarTab] === it.id, own = isOwned(hangarTab, it.id), h0 = hov(x, yy, cw, ch), afford = prof.cr >= it.price;
    panel(x, yy, cw, ch, 12, eq ? 'rgba(62,209,107,.9)' : h0 ? '#6b7fb0' : own ? undefined : undefined);
    cosmThumb(hangarTab, it, x, yy, cw, ch);
    label(it.name, x + cw/2, yy + ch - 22, 'bold 12px system-ui', '#fff', 'center', 0);
    if (eq) label('EQUIPADO', x + cw/2, yy + ch - 7, 'bold 10px system-ui', UI.green, 'center', 0);
    else if (own) label('USAR', x + cw/2, yy + ch - 7, 'bold 10px system-ui', UI.dim, 'center', 0);
    else { coin(x + cw/2 - 18, yy + ch - 10, 5); label(it.price, x + cw/2 - 10, yy + ch - 6, 'bold 11px system-ui', afford ? '#ffe27a' : UI.red, 'left', 0); }
    uiButtons.push({x, y: yy, w: cw, h: ch, fn: () => cosmAct(hangarTab, it.id)});
  });
  const by = H - 54;
  btn(cx - 188, by, 120, 42, '‹ VOLVER', () => { menuPage = 'main'; }, {primary: false, font: 15, r: 14});
  if (pages > 1){ btn(cx - 50, by, 44, 42, '◀', () => { hangarPage = (hangarPage + pages - 1) % pages; }, {primary: false, font: 15, r: 12}); label((hangarPage + 1) + '/' + pages, cx + 22, by + 27, 'bold 14px system-ui', '#e3e9f6', 'center', 0); btn(cx + 50, by, 44, 42, '▶', () => { hangarPage = (hangarPage + 1) % pages; }, {primary: false, font: 15, r: 12}); }
  if (hangarMsg && performance.now() - hangarMsg.t < 2200) label(hangarMsg.txt, cx, by - 8, 'bold 14px system-ui', hangarMsg.bad ? UI.red : UI.green, 'center', 3);
}
function dailyPageUI(cx, y, small){
  const d = dailyEnsure(), done = d.list.filter(q => q.done).length;
  label('DESAFÍOS DIARIOS', cx, y + (small ? 8 : 16), 'bold ' + (small ? 14 : 20) + 'px system-ui', UI.text, 'center', 0); y += small ? 20 : 30;
  const now = new Date(), end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1), ms = end - now, hh = Math.floor(ms/3600000), mm = Math.floor(ms/60000) % 60;
  label('Racha: ' + (d.last === ymd() || (() => { const t = new Date(); t.setDate(t.getDate() - 1); return d.last === ymd(t); })() ? d.streak : 0) + ' días   ·   Se renueva en ' + hh + ' h ' + mm + ' min', cx, y + 8, '12px system-ui', UI.dim, 'center', 0); y += small ? 18 : 26;
  const w = Math.min(W - 24, 460), x0 = cx - w/2, rh = small ? 54 : 74;
  d.list.forEach((q, i) => {
    const yy = y + i*(rh + 8), val = Math.min(d.prog[q.stat] || 0, q.tgt), shown = q.stat === 'time' ? Math.floor(val/60) + '/' + (q.tgt/60) + ' min' : val + '/' + q.tgt;
    panel(x0, yy, w, rh, 14, q.done ? 'rgba(62,209,107,.8)' : undefined);
    ctx.beginPath(); ctx.arc(x0 + 28, yy + rh/2, 15, 0, 7); ctx.fillStyle = q.done ? UI.green : '#2b3752'; ctx.fill();
    if (q.done){ ctx.strokeStyle = '#06210f'; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0 + 21, yy + rh/2); ctx.lineTo(x0 + 26, yy + rh/2 + 6); ctx.lineTo(x0 + 36, yy + rh/2 - 6); ctx.stroke(); } else label(i + 1, x0 + 28, yy + rh/2 + 5, 'bold 14px system-ui', UI.dim, 'center', 0);
    label(q.txt, x0 + 56, yy + (small ? 22 : 28), 'bold ' + (small ? 13 : 15) + 'px system-ui', q.done ? UI.dim : '#fff', 'left', 0);
    bar(x0 + 56, yy + rh - (small ? 18 : 24), w - 150, 7, val/q.tgt, '#3ed16b', '#7dff9a'); label(shown, x0 + 56 + w - 150 + 8, yy + rh - (small ? 11 : 17), 'bold 11px system-ui', UI.dim, 'left', 0);
    coin(x0 + w - 56, yy + (small ? 20 : 26), 8); label('+' + q.rew, x0 + w - 44, yy + (small ? 25 : 31), 'bold 14px system-ui', '#ffe27a', 'left', 0);
  });
  y += 3*(rh + 8) + 4;
  label(done === 3 ? '¡Completados! Bonificación de racha cobrada.' : 'Completa los 3 para ganar +' + 50*Math.min((d.streak || 0) + 1, 6) + ' créditos de racha', cx, y + 10, '12px system-ui', done === 3 ? UI.green : UI.gold, 'center', 0);
  btn(cx - 100, Math.min(H - 62, y + 26), 200, 46, '‹ VOLVER', () => { menuPage = 'main'; }, {primary: false, font: 16, r: 14});
}
function volBlocks(x, y, w){
  const n = 10, bw = (w - (n - 1)*4)/n;
  for (let i = 0; i < n; i++){ const bx = x + i*(bw + 4), hh = 10 + i*2.4, on = volume*10 > i + .01 && !muted; rr(bx, y + 28 - hh, bw, hh, 3); ctx.fillStyle = on ? UI.gold : '#2b3752'; ctx.fill(); uiButtons.push({x: bx, y: y - 4, w: bw + 4, h: 36, fn: () => setVolume((i + 1)/10)}); }
}
let resetArm = 0;
let updMsg = '';
async function forceUpdate(){
  if (updMsg === 'Actualizando…') return; updMsg = 'Actualizando…';
  try {
    if ('serviceWorker' in navigator){ for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); }
    if (window.caches){ for (const k of await caches.keys()) await caches.delete(k); }
    await Promise.all(['./', 'index.html', 'game.js', 'td.js', 'i18n_en.js', 'net.js', 'sw.js', 'manifest.webmanifest'].map(f => fetch(f, {cache: 'reload'}).catch(() => null)));
  } catch(e){}
  location.reload();
}
function updBtn(x, y, w, h){ const h0 = hov(x, y, w, h); rr(x, y, w, h, h/2); ctx.fillStyle = h0 ? 'rgba(60,200,255,.3)' : 'rgba(60,160,255,.16)'; ctx.fill(); ctx.strokeStyle = 'rgba(120,220,255,.55)'; ctx.lineWidth = 1; ctx.stroke(); label(updMsg || '⟳ ACTUALIZAR', x + w/2, y + h/2 + 4, 'bold 10px system-ui', '#bfeaff', 'center', 0); uiButtons.push({x, y, w, h, fn: forceUpdate}); }
function settingsPage(cx, y, small){
  label('AJUSTES', cx, y + (small ? 8 : 16), 'bold ' + (small ? 14 : 20) + 'px system-ui', UI.text, 'center', 0); y += small ? 18 : 34;
  const w = Math.min(W - 24, 440), rh = small ? 38 : 52, rows = 8, x0 = cx - w/2;
  panel(x0, y, w, rows*rh + 12, 16);
  const row = (i, name, fn2) => { const yy = y + 6 + i*rh; label(name, x0 + 18, yy + rh/2 + 5, 'bold 14px system-ui', UI.text, 'left', 0); fn2(yy, x0 + w - 18); if (i < rows - 1){ ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(x0 + 14, yy + rh - 1, w - 28, 1); } };
  row(0, 'Volumen', (yy, rx2) => volBlocks(rx2 - 170, yy + rh/2 - 14, 170));
  row(1, 'Efectos de sonido', (yy, rx2) => seg(rx2 - 75, yy + rh/2 - 16, ['si', 'no'], id => id === 'si' ? 'Sí' : 'No', muted ? 'no' : 'si', id => { muted = id === 'no'; saveAudioPrefs(); }, id => id === 'si' ? UI.green : UI.red, 150));
  row(2, 'Música', (yy, rx2) => seg(rx2 - 75, yy + rh/2 - 16, ['si', 'no'], id => id === 'si' ? 'Sí' : 'No', musicOn ? 'si' : 'no', id => { musicOn = id === 'si'; saveAudioPrefs(); }, id => id === 'si' ? UI.green : UI.red, 150));
  row(3, 'Dificultad adaptativa' + (adaptOn && adapt ? ' (' + (adapt > 0 ? '+' : '') + adapt + ')' : ''), (yy, rx2) => seg(rx2 - 75, yy + rh/2 - 16, ['si', 'no'], id => id === 'si' ? 'Sí' : 'No', adaptOn ? 'si' : 'no', id => setAdaptOn(id === 'si'), id => id === 'si' ? UI.green : UI.red, 150));
  row(4, 'Datos y rendimiento', (yy, rx2) => btn(rx2 - 170, yy + rh/2 - 17, 170, 34, 'CALIDAD · COPIA  ›', () => { menuPage = 'datos'; dataMsg = ''; }, {col: '#14b8a6', font: 12, r: 10}));
  row(5, 'Controles' + (pad.on ? ' · mando conectado' : ''), (yy, rx2) => btn(rx2 - 170, yy + rh/2 - 17, 170, 34, 'TECLAS Y MANDO  ›', () => { menuPage = 'controles'; rebinding = null; rebindMsg = ''; }, {col: '#3b82f6', font: 12, r: 10}));
  row(6, 'Accesibilidad', (yy, rx2) => btn(rx2 - 170, yy + rh/2 - 17, 170, 34, 'OPCIONES  ›', () => { menuPage = 'acces'; }, {col: '#8b5cf6', font: 12, r: 10}));
  row(7, 'Versión ' + VERSION_TAG + ' · build ' + BUILD, (yy, rx2) => btn(rx2 - 170, yy + rh/2 - 17, 170, 34, updMsg || '⟳ ACTUALIZAR APP', forceUpdate, {col: '#22c55e', font: 12, r: 10}));
  y += rows*rh + 12 + 14;
  if (!small && !touchMode && y + 130 < H){ label('CONTROLES', cx, y + 6, 'bold 10px system-ui', UI.dimmer, 'center', 0); keycaps([['WASD', 'mover'], ['Ratón', 'apuntar'], ['Clic', 'disparar'], ['1-6', 'mejoras'], ['Z-G', 'clase'], ['E', 'habilidad'], ['T', 'árbol'], ['P', 'pausa'], ['M', 'sonido'], ['N', 'música'], ['F', 'rendimiento']], cx, y + 32, Math.min(W - 24, 520)); y += 100; }
  btn(cx - 100, Math.min(y, H - 62), 200, 46, '‹ VOLVER', () => { menuPage = 'main'; }, {primary: false, font: 16, r: 14});
}
function menuScreen(cx, small){
  const _r = menuScreen2(cx, small); installHint(); return _r;
}
function menuScreen2(cx, small){
  const wide = W >= 880 && H >= 640;
  if (menuPage === 'main' && wide){ menuLobby(); return; }
  const WIDEH = wide && menuPage !== 'main';
  if (WIDEH){
    let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(3,6,18,.55)'); g.addColorStop(1, 'rgba(3,6,18,.7)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const act = {naves: 'naves', hangar: 'hangar', desafios: 'desafios', logros: 'logros', records: 'records', ajustes: 'ajustes', acces: 'ajustes', controles: 'ajustes', datos: 'ajustes', setup: 'main', modos: 'main', online: 'main'}[menuPage] || '';
    lobbyBar(act);
    const yy = 84;
    ({ajustes: settingsPage, modos: modesPage, controles: controlsPage, datos: dataPage, acces: accPage, hangar: hangarPageUI, naves: navesPageUI, desafios: dailyPageUI, logros: achievementsPage, records: recordsPage})[menuPage] ? ({ajustes: settingsPage, modos: modesPage, controles: controlsPage, datos: dataPage, acces: accPage, hangar: hangarPageUI, naves: navesPageUI, desafios: dailyPageUI, logros: achievementsPage, records: recordsPage})[menuPage](cx, yy, small) : (menuPage === 'online' ? NET.page(cx, yy, small) : 0);
    if (menuPage !== 'setup') return;
  }
  const compactH = H < 700;
  const tsize = small ? 30 : Math.min(compactH ? 52 : 70, W/9), ty = small ? 40 : compactH ? 62 : Math.max(80, H*.13);
  const tw = WIDEH ? 0 : drawTitle(cx, ty, tsize, 'center');
  if (!WIDEH && W > tw + 220){ const er = small ? 20 : compactH ? 28 : 34; drawTankIcon(cx - tw/2 - er - 24, ty - tsize*.3, er, 'base', '#19c6ff'); ctx.save(); ctx.scale(-1, 1); drawTankIcon(-(cx + tw/2 + er + 24), ty - tsize*.3, er, 'rapaces', '#ff5f6d'); ctx.restore(); }
  let y = WIDEH ? 84 : ty + (small ? 12 : compactH ? 16 : 24);
  if (menuPage === 'main'){
    btn(W - 108, 10, 98, 34, 'AJUSTES', () => { menuPage = 'ajustes'; }, {primary: false, font: 12, r: 10}); if (W >= 380) btn(170, 10, 86, 34, 'NAVES', () => { menuPage = 'naves'; navPage = 0; navMsg = null; }, {primary: false, font: 12, r: 10}); btn(10, 10, 58, 34, lang === 'en' ? 'EN' : 'ES', () => setLang(lang === 'en' ? 'es' : 'en'), {primary: false, font: 12, r: 10}); btn(76, 10, 86, 34, 'ONLINE', () => { menuPage = 'online'; }, {col: '#19a8e6', font: 12, r: 10});  if (W >= 640 && !small) profChip(264, 10, Math.min(190, W - 264 - 116), 32);
    if (!small){ const tg = 'Destruye asteroides · Evoluciona tu nave · Derrota a los jefes'; let fs = compactH ? 13 : 16; ctx.font = fs + 'px system-ui'; while (fs > 9 && ctx.measureText(tg).width > W - 24){ fs--; ctx.font = fs + 'px system-ui'; } label(tg, cx, y + 8, fs + 'px system-ui', UI.dim, 'center', 0); y += 32; }
    const nw = Math.min(320, W - 40), nh = small ? 38 : 48; y += small ? 4 : 8;
    nameField(cx - nw/2, y, nw, nh); y += nh + (small ? 10 : 18);
    const row = W >= 620, gap = 10, cols = row ? 5 : 2, cw = row ? Math.min(158, (W - 24 - gap*(cols - 1))/cols) : Math.min(170, (W - 24 - gap)/2), cmp = small || (!row && H < 900), ch = cmp ? 74 : 152, rowsN = Math.ceil(MODE_IDS.length/cols), x0 = cx - (cols*cw + (cols - 1)*gap)/2;
    MODE_IDS.forEach((id, i) => modeCard(id, x0 + (i%cols)*(cw + gap), y + Math.floor(i/cols)*(ch + gap), cw, ch, cmp));
    y += rowsN*ch + (rowsN - 1)*gap + (cmp ? 10 : 16);
    const chipW = Math.min(W - 24, 470);
    btn(cx - chipW/2, y, chipW, 36, 'Personalizar · ' + MAP.name + ' · ' + SIZES[sizeId].name + ' · ' + DIFFS[diffId].name + ' · IA ' + AIS[aiId].name + '  ›', () => { menuPage = 'setup'; }, {primary: false, font: 12, r: 12}); y += 36 + (small ? 10 : 14);
    const bh = small ? 46 : 58, jw = small ? 200 : 260, nA = Object.keys(achDone).length, tcol = {col: UI.gold, primary: !tutDone, font: small ? 12 : 13, r: 10};
    btn(cx - jw/2, y, jw, bh, 'JUGAR', () => startGame(), {font: small ? 20 : 24, r: 16, pulse: true});
    if (small && W >= 460){ btn(cx - jw/2 - 112, y + (bh - 36)/2, 104, 36, 'Tutorial', startTutorial, tcol); btn(cx + jw/2 + 8, y + (bh - 36)/2, 104, 36, 'Logros ' + nA + '/' + ACH.length, () => { menuPage = 'logros'; achPage = 0; }, {primary: false, font: 10, r: 10});
      if (W >= 760){ btn(cx - jw/2 - 112 - 100, y + (bh - 36)/2, 92, 36, 'Diarios', () => { menuPage = 'desafios'; }, {col: '#3b82f6', font: 12, r: 10}); btn(cx + jw/2 + 8 + 112, y + (bh - 36)/2, 92, 36, 'Hangar', () => { menuPage = 'hangar'; hangarMsg = null; }, {font: 12, r: 10, col: UI.gold}); } else { btn(cx - jw/2 - 112 - 100, y + (bh - 36)/2, 92, 36, 'Hangar', () => { menuPage = 'hangar'; hangarMsg = null; }, {font: 12, r: 10, col: UI.gold}); }
      y += bh + 14; }
    else { y += bh + 10; const bw4 = Math.min(112, (W - 40)/4), tot = bw4*4 + 18, bx = cx - tot/2, dn = dailyEnsure().list.filter(q => q.done).length; btn(bx, y, bw4, 36, tutDone ? 'Tutorial' : 'Tutorial ★', startTutorial, tcol); btn(bx + bw4 + 6, y, bw4, 36, 'Logros', () => { menuPage = 'logros'; achPage = 0; }, {primary: false, font: 12, r: 10}); btn(bx + 2*(bw4 + 6), y, bw4, 36, 'Diarios ' + dn + '/3', () => { menuPage = 'desafios'; }, {primary: dn < 3, col: '#3b82f6', font: 12, r: 10}); btn(bx + 3*(bw4 + 6), y, bw4, 36, 'Hangar', () => { menuPage = 'hangar'; hangarMsg = null; }, {col: UI.gold, font: 12, r: 10}); y += 36 + 12; }
    return;
  }
  if (menuPage === 'ajustes'){ settingsPage(cx, y, small); return; }
  if (menuPage === 'modos'){ modesPage(cx, y, small); return; }
  if (menuPage === 'controles'){ controlsPage(cx, y, small); return; }
  if (menuPage === 'datos'){ dataPage(cx, y, small); return; }
  if (menuPage === 'online'){ NET.page(cx, y, small); return; }
  if (menuPage === 'acces'){ accPage(cx, y, small); return; }
  if (menuPage === 'hangar'){ hangarPageUI(cx, y, small); return; }
  if (menuPage === 'naves'){ navesPageUI(cx, y, small); return; }
  if (menuPage === 'desafios'){ dailyPageUI(cx, y, small); return; }
  if (menuPage === 'logros'){ achievementsPage(cx, y, small); return; }
  if (menuPage === 'records'){ recordsPage(cx, y, small); return; }
  // ---- página de personalización ----
  label('PERSONALIZAR PARTIDA', cx, y + (small ? 8 : 14), 'bold ' + (small ? 13 : 15) + 'px system-ui', UI.text, 'center', 0); y += small ? 18 : 30;
  const two = small && W >= 560, tight = H < 600, kinds = ['map', 'size', 'diff', 'ai'];
  let yEnd = y;
  if (two){ const cw2 = Math.min(W/2 - 24, 330); [0, 1].forEach(ci => { let yy = y; [kinds[ci*2], kinds[ci*2 + 1]].forEach(k => { yy += setupControl(k, ci ? W*.75 : W*.25, yy, cw2, true) + 4; }); yEnd = Math.max(yEnd, yy); }); }
  else { const cw1 = Math.min(W - 40, 460); kinds.forEach(k => { y += setupControl(k, cx, y, cw1, tight) + 6; }); yEnd = y; }
  const by2 = yEnd + 6, bh = small ? 42 : 52;
  btn(cx - 188, by2, 120, bh, '‹ VOLVER', () => { menuPage = 'main'; }, {primary: false, font: 15, r: 14}); btn(cx - 56, by2, 244, bh, 'JUGAR', () => startGame(), {font: small ? 19 : 22, r: 16, pulse: true});
  if (!small && !touchMode && by2 + bh + 28 < H) label('←→ mapa · ↑↓ dificultad · +/- tamaño · Tab IA · Esc volver', cx, by2 + bh + 24, '11px system-ui', UI.dimmer, 'center', 0);
}
// Paso fijo de 60 actualizaciones/s: la velocidad del juego ya no depende de los Hz del monitor.
const STEP = 1000/60;
let lastT = 0, acc = 0, emaMs = 8, slowFrames = 0, fpsEma = 60, lastCost = {u:0, d:0};
function loop(now){
  requestAnimationFrame(loop);
  now = now || performance.now(); padPoll();
  const dt = Math.min(100, now - (lastT || now)); lastT = now;
  fpsEma += ((1000 / Math.max(1, dt)) - fpsEma) * .08;
  acc += dt;
  const t0 = performance.now(); let steps = 0;
  while (acc >= STEP && steps < 4){ update(); acc -= STEP; steps++; }
  if (steps === 4) acc = 0;
  NET.tick();
  const t1 = performance.now();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw(); drawSticks(); drawOverlay(); drawToast(); NET.hud();
  if (showStats) drawStats();
  const t2 = performance.now();
  lastCost.u = t1 - t0; lastCost.d = t2 - t1;
  // calidad adaptativa: si el coste sostenido supera ~22 ms, baja resolución y efectos
  emaMs += ((t2 - t0) - emaMs) * .05;
  if (qSet === 'auto' && quality >= 2 && emaMs > 22){ if (++slowFrames > 90){ quality = 1; resize(); slowFrames = 0; } } else slowFrames = 0;
}
function drawStats(){
  const lines = ['FPS ' + fpsEma.toFixed(0) + ' · upd ' + lastCost.u.toFixed(1) + ' ms · dib ' + lastCost.d.toFixed(1) + ' ms', 'balas ' + bullets.length + ' · drones ' + drones.length + ' · formas ' + shapes.length, 'partíc. ' + particles.length + ' · anillos ' + rings.length, 'calidad ' + (quality >= 2 ? 'alta' : 'baja') + ' · dpr ' + dpr.toFixed(1)];
  ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(12, 108, 290, 74);
  ctx.fillStyle = '#7dff9a'; ctx.font = '12px ui-monospace, monospace'; ctx.textAlign = 'left';
  lines.forEach((l, i) => ctx.fillText(l, 20, 127 + i*16));
}
document.addEventListener('visibilitychange', () => { if (document.hidden){ if (state === 'play' && !NET.mode) state = 'paused'; for (const k in keys) keys[k] = false; mouse.down = false; lastT = 0; } });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouse.down = false; });
buildMap(mapId);
resize();
requestAnimationFrame(loop);
