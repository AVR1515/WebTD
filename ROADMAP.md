# WebTD — Plan por fases

> **Estado v61:** todas las fases 1–6 completadas; fase 7 (online) jugable y desplegada; interfaz y identidad rediseñadas. Ideas futuras y pendientes: ver [`docs/CONTINUAR.md`](docs/CONTINUAR.md).

Estado actual: v35 (Fases 1, 2 y 3 completas). Extras hechos: IA con navegación (v29), cascos únicos por clase (v29), modo Laboratorio (v31).
Regla de trabajo: cada fase = una o más versiones, cada una subida a `main` con capturas de progreso.

## Fase 1 — Coherencia visual (v23–v25) ✅ HECHA
- v23 Jefes como naves capitales (5 diseños, piezas destruibles, fases de ataque visibles).
- v24 Enemigos menores como cazas (aplastadores, drones) y explosiones con restos del casco.
- v25 Fondo espacial en capas (nebulosas, planetas lejanos, paralaje) y estelas/motores por rama del árbol.
Criterio de cierre: no queda ningún elemento con el diseño antiguo; 60 FPS estables.

## Fase 2 — Progresión y recompensas (v26–v28) ✅ HECHA
- v26 Créditos al final de cada partida + nivel de piloto.
- v27 Tienda y hangar: skins (pintura), estelas, efectos de explosión, insignias.
- v28 Desafíos diarios + ampliar logros de 17 a ~40 con recompensas.
Criterio: el jugador siempre tiene una meta corta (siguiente skin, desafío del día).

## Fase 3 — Jugabilidad y contenido (v30–v35) ✅ HECHA
Hecho: Oleadas (v30), Laboratorio (v31), eventos minas/agujero negro/mercader + botín de jefes (v32), escudo y daño por partes (v33), Equipos (v34), dificultad adaptativa + equilibrio (v35). Pendiente de esta fase: portales y enemigos nuevos.
- v29 Modo Oleadas (descansos entre oleadas, dificultad creciente).
- v30 Nuevos eventos y enemigos: minas en cadena, portales, agujeros negros, mercader; botín de jefes.
- v31 Daño por partes y escudos visibles.
- v32 Modo por equipos (2 bandos, base que defender, bots aliados).
- v33 Segunda pasada de equilibrio (clases débiles: Égida, Halo, Octeto, Rampart) + dificultad adaptativa.
Criterio: tabla de victorias de clases entre 30 % y 70 %.

## Fase 4 — Interfaz, accesibilidad y control ✅ (v41–v43)
- Árbol ajustado a móviles + historial de récords ✅ (v43)
- v35 Rebindeo de teclas y soporte de mando (gamepad). ✅ HECHO (v41)
- Accesibilidad: modo daltónico, tamaño de texto, sin temblor ni destellos ✅ (v42). Pendiente: repetición de la última partida (el juego no es determinista).

## Fase 5 — Sonido ✅ (v44)
- v37 Música por modo y por jefe.
- v38 Sonidos por tipo de arma/casco y avisos cortos ("jefe cerca", "zona cerrándose").

## Fase 6 — Técnico y distribución ✅ (v40, v45, v46)
- v39 Calidad gráfica automática en móviles flojos.
- v40 Instalable (PWA) y funcionamiento sin conexión; exportar/importar progreso.
- v41 Más idiomas (español + inglés como mínimo).

## Fase 7 — Multijugador en línea 🟡 (v47-v49: jugable; despliegue preparado)
Hecho en v47: `server.js` (salas de 4 letras, hasta 8 jugadores, sirve también los archivos del juego) y `net.js`.
Arquitectura: el **anfitrión** ejecuta la simulación (los invitados son naves controladas por entradas); el servidor solo
retransmite. Los invitados reciben instantáneas a ~20 Hz, predicen su propio movimiento y dibujan con el motor normal.
Pendiente: servidor autoritativo propio (anti-trampas real), tabla de clasificación global, modos por equipos online,
sonido de disparos ajenos, reconexión, y probar con jugadores y redes reales (solo probado en local con 2 navegadores).

## Orden recomendado
Fase 1 → 2 → 3 → 4 → 5 → 6 → 7. Las fases 4 y 5 pueden intercambiarse sin problema.
