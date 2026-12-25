# Arquitectura de WebTD

## Archivos
| Archivo | Papel |
|---|---|
| `index.html` | Lienzo único + `@font-face` (Rajdhani/Orbitron en `fonts/`). Carga `i18n_en.js`, `net.js`, `game.js` |
| `game.js` | Todo el juego (~3500 líneas): simulación, IA, dibujo, interfaz, sonido, guardado |
| `net.js` | Multijugador en el cliente (anfitrión autoritativo, invitados predicen) |
| `server.js` | Node + `ws`: sirve los archivos estáticos y retransmite salas de 4 letras (no simula) |
| `i18n_en.js` | Traducción al inglés: `EN_EXACT` (frases), `EN_FRAG` (fragmentos), `EN_RE` (regex); `tr()` se engancha a `fillText/measureText` |
| `sw.js` | Service worker (offline). **Sube `CACHE` y añade a `FILES` cada archivo nuevo** |
| `manifest.webmanifest`, `icons/` | PWA, iconos y `banner.png` (generados con `logoMark()`) |
| `Dockerfile`, `render.yaml`, `fly.toml` | Despliegue del servidor (si añades carpetas públicas, cópialas en el Dockerfile y permítelas en `server.js`) |

## Conceptos clave de `game.js`
- **Bucle de paso fijo** a 60 Hz: `update()` (simulación) y `draw()`. Los `let/const` de nivel superior son accesibles desde `page.evaluate` en las pruebas.
- **Estado**: `state` = `menu | play | paused | tree | end | labpick`; `menuPage` = página del menú; `modeId`, `MODES`.
- **Naves**: `CLASSES` (stats), `NEXT` (árbol), `ABIL` (habilidades), `DEPTH/PARENT`, `BAL` (multiplicadores de equilibrio, se aplican tras definir todas las clases), `KIND`, `NS` (cascos dibujados), `SHIP_COL` (color/poder), `POWER` (texto). Para añadir una nave hay que tocar todos esos mapas + `i18n_en.js`.
- **Desbloqueo**: `shipsOwn` (`ns_ships`), `selShip`, `unlockShip()` al matar un rival con esa nave; `freeShips()` abre todo en laboratorio/tutorial/online.
- **Efectos de estado**: `chill/frozen` (glacial), `marked` (marcador), `thorns` (espinas), `push` (impacto), etc.
- **IA**: A* + `pref` (distancia preferida por nave) + dificultades `AIS`.
- **Interfaz** (v59–v61): primitivas `rr` (polígono biselado), `panel`, `bar`, `btn`, `seg`, `lobbyTab`, `drawTitle`, `logoMark`, `drawMenuBg` (escena espacial), `lobbyBar(act)` (barra superior común), `menuLobby` (menú principal ancho) y `menuScreen2` (resto de páginas y móviles). `ctx.font` está interceptado para usar Rajdhani. Los botones se registran en `uiButtons` cada fotograma. Sonidos de interfaz: `uihover`, `uiclick`.
- **Guardado**: `localStorage` claves `ns_*` (se conserva el prefijo por compatibilidad). Exportar/importar en Ajustes > Datos (`game: 'webtd'`, acepta también `neon-siege`).
- **Identidad**: `BRAND` (colores), `logoMark()`, pantalla de inicio `drawSplash()`.

## Online
El anfitrión ejecuta la simulación y emite instantáneas (~20 Hz: tanques, balas, `tk/tg/ov` en equipos); el servidor solo reenvía. Si el anfitrión sale, la sala termina. Servidor por defecto: `NET.defaultUrl()` en `net.js` (`neon-siege-wgwp.onrender.com`; el nombre del servicio en Render no se cambió para no romper la URL).

## Convenciones de trabajo seguidas
- **Versionado semántico** MAYOR.MENOR.PARCHE. Cada cambio: sube `VERSION` y `BUILD` (arriba de `game.js`), `version` en `package.json`/`package-lock.json`, `CACHE` en `sw.js` (`webtd-X.Y.Z`), añade entrada en `CHANGELOG.md`, commit, etiqueta `git tag vX.Y.Z` y push a `main`.
- Comprobar siempre `node --check game.js net.js i18n_en.js` y los scripts de `tests/`.
