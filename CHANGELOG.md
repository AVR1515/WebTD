# Changelog

Formato de versión: **MAYOR.MENOR.PARCHE** (p. ej. `v2.0.0`).
- **MAYOR**: cambio grande de producto (rediseño completo, nueva identidad, cambio incompatible).
- **MENOR**: función o contenido nuevo (modo, naves, online…).
- **PARCHE**: correcciones y ajustes pequeños.

La versión se ve en el juego (esquina inferior derecha del menú, pausa y pantalla de inicio: `WebTD v2.0.0 · build 61`) y en `GET /health` del servidor. «build» es el número de compilación interna histórico (v1–v61) anterior a este versionado; a partir de ahora cada cambio sube la versión semántica y el build.

Para saber si corres la última versión: compara el número del juego con el de este archivo / `package.json`. Si es menor, recarga con Ctrl+F5 (o cierra y reabre la app instalada: el service worker se actualiza solo al detectar un `CACHE` nuevo).

## [2.3.0] — build 70 — 2026-12-28
Pulido previo al lanzamiento.
- Tower Defense / TD Comandante: guía «CÓMO SE JUEGA» que aparece sola la primera vez (pausa la partida) y botón AYUDA en la pausa.
- Menú principal: con 9 modos, la última fila de tarjetas se salía y se pisaba con los botones de abajo en móvil apaisado; ahora usa 5 columnas y cabe en 2 filas. El botón «Logros» ya no desborda su texto.
- Lobby ancho (≈1000 px, tablet): el campo de nombre ya no tapa el botón ONLINE.
- Tower Defense táctil: las mejoras pasan a una tira horizontal sobre la barra de vida, las cartas de evolución ya no quedan bajo la barra superior ni bajo el menú de construcción, y la barra superior ya no tapa el botón ÁRBOL en pantallas estrechas.

## [2.2.2] — build 69 — 2026-12-27
- Táctil: el HUD de la partida (tarjeta de piloto, barras de vida/escudo/XP, ranking y bajas) se reduce ~25 % en móvil (~14 % en tablet); los botones y joysticks conservan su tamaño.
- Táctil en móvil: la cámara se aleja un 15 % para ver más mapa.

## [2.2.1] — build 68 — 2026-12-27
- Infinito: la pantalla «Has sido destruido» tiene ahora el botón MENÚ PRINCIPAL (Esc en teclado), además de REAPARECER.

## [2.2.0] — build 67 — 2026-12-27
Sonido, retroceso y alcance.
- Sonido: cada tipo de efecto tiene un intervalo mínimo mayor (disparos, impactos, drones, rayos…), máximo 6 sonidos nuevos cada 120 ms y, en ráfagas largas, el sonido se vuelve más suave y constante en lugar de apilarse.
- Retroceso: ahora es proporcional a la cadencia (antes era fijo por disparo, así que las armas rápidas como Inferno te frenaban casi por completo). La fuerza media de retroceso es similar en todas las naves.
- Alcance: Inferno ~2×, Minador ~4× (las minas salen lanzadas mucho más lejos), Horizonte ~4×, Espinas +35 %, Láser 560→700, y las armas lentas (Bastión, Ráfaga…) ya no tienen menos alcance que el resto. Las preferencias de distancia de la IA se ajustaron a los nuevos alcances.

## [2.1.0] — build 66 — 2026-12-27
Nuevos modos **Tower Defense** y **TD Comandante** (archivo nuevo `td.js`).
- Tu **Nodo de mando** (abajo-izquierda) contra la **Nodriza** enemiga (arriba-derecha). Gana quien destruya la base rival.
- Energía ⚡ (+7/s, más con mejoras y por cada enemigo abatido) para: enviar naves (Caza, Dúo, Franco, Bastión, Colmena, Titán), construir torretas en 8 plataformas (Torreta, Ráfaga, Cañón; clic en una torreta para mejorarla hasta nv 3), mejorar la flota y la base, y reparar.
- La flota tiene dos posturas: **DEFENSA** (aguanta en la línea) y **ATAQUE** (avanza hacia la Nodriza).
- Oleadas enemigas crecientes con un Dreadnought cada 5; la Nodriza enemiga construye torretas con el tiempo.
- **Tower Defense**: tú pilotas (reapareces en la base si caes) y además construyes: botones a la izquierda, modo construcción, Shift+1…9/Q/R/H/V.
- **TD Comandante**: sin nave; cámara libre (WASD, arrastrar, rueda/±, minimapa clicable), atajos 1…9, 0/Q, R, H, V.
- En Tower Defense todas las naves están disponibles para evolucionar; las bajas de naves de TD no desbloquean naves.

## [2.0.4] — build 65 — 2026-12-27
- Infinito: el evento «Colapso» (círculo que se encoge) ya no aparece; no encaja en un modo sin final. Al reaparecer se cancela cualquier colapso activo.

## [2.0.3] — build 64 — 2026-12-27
- Corregido: al iniciar una partida (Equipos, Último, Jefes, Oleadas) se volvía a poner la nave elegida en el lobby. Ahora solo Infinito la usa; el resto empieza con la nave base.

## [2.0.2] — build 63 — 2026-12-27
- Todos los modos de competición (salvo Infinito y Laboratorio) empiezan con la nave inicial para todos; ya no se usa la nave elegida en el lobby.
- Equipos: al reaparecer conservas el 50 % de tu nivel (nunca menos que el inicial), con la nave base y mejoras reiniciadas.
- Barra superior del lobby: las pestañas se ajustan al ancho disponible y ya no se montan sobre el idioma, créditos y nivel.
- Botón **ACTUALIZAR** (en el menú y en Ajustes): borra la caché y recarga la última versión.
- El service worker ahora busca primero en la red (4 s) para que las versiones nuevas lleguen en la siguiente apertura.

## [2.0.1] — build 62 — 2026-12-27
- Equipos: al reaparecer vuelves con la nave base (conservas nivel y mejoras) para poder elegir otra clase.
- Las formas duras (violetas) se empujan mucho menos al dispararles y frenan solas, para poder destruirlas.

## [2.0.0] — build 61 — 2026-12-25
Rediseño completo y nueva identidad.
- Nombre **WebTD**, logotipo, paleta, iconos, banner y pantalla de inicio (build 60).
- Interfaz futurista: paneles/botones angulares con neón, tipografías Rajdhani/Orbitron, fondo espacial animado, sonidos de interfaz (build 59).
- Barra superior y fondo uniformes en todas las páginas y en el laboratorio (build 61).
- Versión visible en el juego y versionado semántico.

## [1.2.1] — build 58
- Revisión general (QA): corregidos solapes de menús en móvil/iPad, selector de evolución inalcanzable en móvil vertical, «Borrar progreso» ahora borra también naves.

## [1.2.0] — builds 51–57
- Árbol reducido a 27 naves con poderes únicos; 10 poderes nuevos (vampiro, bumerán, sombra, inferno, minador, láser, glacial, espinas, marcador, impacto).
- Cascos propios, equilibrio por duelos con semilla, descripciones de poderes.
- Naves bloqueadas: se desbloquean al derrotar rivales; selector de nave en el lobby; color por nave.
- Equipos online.

## [1.1.0] — builds 47–50
- Multijugador online (anfitrión autoritativo + servidor relé), reconexión, despliegue en Render.

## [1.0.0] — builds 1–46
- Juego completo para un jugador: clases y evolución, jefes, mapas y eventos, 7 modos, IA con dificultades, logros, desafíos diarios, tutorial, hangar de cosméticos, sonido y música, controles móviles/mando, accesibilidad, PWA offline (iPad), inglés, exportar/importar progreso.
