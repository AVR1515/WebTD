# Pruebas (Playwright, sin framework)

Scripts sueltos que abren `../index.html` en Chromium sin interfaz y escriben `errors []` / `[]` si todo va bien.
Requisitos: `npm i -D playwright` (y `npx playwright install chromium`). Ejecutar **desde esta carpeta**: `node qa1.js`.

| Script | Qué comprueba |
|---|---|
| `qa1.js` | Todas las páginas del menú en 4 pantallas (escritorio, iPad vertical, móvil H/V). Capturas en `qa/` |
| `qa2.js` | Partida, evolución, árbol, pausa y muerte en 4 pantallas |
| `qa3.js` | Las 27 naves con su habilidad + todos los modos; detecta NaN |
| `qa5.js` | Laboratorio, tutorial, jefe, oleadas, reloj, equipos, victoria/derrota |
| `play60.js` | Piloto automático en 6 modos (~14.000 pasos), mide fin de partida y rendimiento |
| `m18, a19, u20, t34, l31, o30` | Regresión histórica (mecánicas, logros, interfaz, tutorial, laboratorio, modos) |
| `on47.js`, `tm56.js` | Online y equipos online (requieren `PORT=8099 node ../server.js` en marcha y URL `http://localhost:8099`) |
| `td_sim.js` | Simula partidas de TD Comandante con un bot de construcción en 3 dificultades (fin de partida, oleada alcanzada) |
| `bal52b.js` | Duelos 1v1 con semilla para equilibrar naves (escribe `bal_M.json`) |

Nota: el piloto automático es torpe (muere mucho); sirve para detectar errores, no para medir diversión.
