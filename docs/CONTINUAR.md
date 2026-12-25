# Guía para continuar WebTD

Estado: **v2.0.0** (build 61), rama `main`. El juego está completo y estable según las pruebas automáticas; **nunca lo ha jugado una persona de principio a fin** (ver «Sin verificar»).

## Primeros pasos
1. `git clone https://github.com/AVR1515/WebTD && cd WebTD && npm install && node server.js` → http://localhost:8080
2. Lee `docs/ARQUITECTURA.md` y el final de `ROADMAP.md`.
3. Antes de cada cambio: `node --check game.js`; después, `tests/` (ver `tests/README.md`).
4. Al publicar: sigue el versionado de `CHANGELOG.md` (sube `VERSION`/`BUILD` en `game.js`, `package.json`, `CACHE` en `sw.js`, añade entrada al changelog), commit, `git tag vX.Y.Z` y `git push origin main --tags`. GitHub Pages sirve el cliente; Render redespliega el servidor solo con cada push.

## Sin verificar (hazlo primero si puedes)
- Audio real (solo comprobado que no lanza errores), mando físico, iPad/iPhone reales (solo emulados), online con personas reales y latencia real.
- **Equilibrio y diversión con jugadores humanos**: el equilibrio entre naves se midió con duelos de IA (tasas de victoria ~20–61 %, ruidoso); la dificultad real es desconocida.
- Instalación PWA en iOS y actualización del service worker tras un despliegue.

## Ideas / pendientes (ordenadas por valor)
1. Probar con personas y recoger feedback: dificultad, ritmo de desbloqueo de naves, legibilidad en móvil.
2. Servidor online autoritativo (anti-trampas), clasificación global, sonido de disparos ajenos, reconexión más robusta.
3. Más contenido: naves nivel III, jefes, mapas y eventos; modo cooperativo.
4. Repetición de partida (el juego no es determinista: requeriría semilla y registro de entradas).
5. Refactor: dividir `game.js` (3500 líneas) en módulos (`ships.js`, `ai.js`, `ui.js`, `audio.js`) y usar un bundler; añadir CI con los scripts de `tests/`.
6. Más idiomas (la infraestructura `i18n_en.js` es extensible).
7. Renombrar el servicio de Render a `webtd` (actualizar `NET.defaultUrl()`, README y `render.yaml`) y las claves `ns_*` con migración.

## Trampas conocidas
- Las clases se definen antes del bucle `BAL`; los multiplicadores de equilibrio deben aplicarse **después** de definir todas.
- TDZ: no uses un `let/const` global antes de su declaración al arrancar.
- `sw.js`: si olvidas subir `CACHE`, los usuarios verán la versión vieja; si añades archivos, inclúyelos en `FILES`.
- Los textos nuevos en español necesitan entrada en `i18n_en.js` (si llevan números dinámicos usa `EN_FRAG`).
- Node plano ignora el proxy del entorno de desarrollo; para probar hosts externos usa Playwright.
- Render gratis duerme el servicio tras inactividad: la primera conexión tarda.

## Historial resumido
v1–v46 base, modos, jefes, PWA, accesibilidad · v47–v50 online y Render · v51–v57 árbol de 27 naves, poderes, cascos y desbloqueo · v56 equipos online · v58 revisión QA · v59 rediseño de interfaz · v60 identidad WebTD · v61 interfaz uniforme (= v2.0.0). Detalle por versión: mensajes de commit y `ANALISIS_NAVES.md`.
