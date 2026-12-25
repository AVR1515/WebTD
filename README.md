# WebTD

![WebTD](icons/banner.png)


Juego io de naves (HTML5 Canvas, sin dependencias). Abre `index.html` o sirve la carpeta con cualquier servidor estático.

## Instalar como app (PWA) en iPhone / iPad
1. Publica la carpeta con HTTPS (p. ej. GitHub Pages: Settings > Pages > Deploy from branch `main` / root).
2. Abre la URL en **Safari** > botón **Compartir** > **Añadir a pantalla de inicio**.
3. Se abre a pantalla completa, funciona sin conexión y guarda el progreso en el dispositivo.

Todo el juego se controla con táctil: joystick izquierdo = mover, derecho = apuntar y disparar, botones en pantalla para mejoras, habilidad, árbol y pausa.


## Multijugador online (v47)
```bash
npm install
node server.js        # http://localhost:8080  (PORT=3000 node server.js para otro puerto)
```
Abre esa dirección en dos navegadores (o en dispositivos de la misma red usando la IP del equipo), pulsa **ONLINE**,
uno crea la sala (**anfitrión**, ejecuta la partida) y los demás escriben el código de 4 letras. Si el juego está en
GitHub Pages, escribe en «Servidor» la dirección de tu servidor desplegado (por ejemplo `mi-servidor.com`; se usa `wss://`).
El servidor es solo un relé: si el anfitrión cierra, la sala termina.

### Desplegar el servidor (para jugar por internet)
El servidor es un único proceso Node (`server.js`) que sirve el juego y las salas por el mismo puerto. Se usa `wss://` automáticamente si la web va por https.
- **Render (gratis):** *New > Blueprint*, elige este repositorio (usa `render.yaml`). Tu juego quedará en `https://TU-APP.onrender.com`; abre esa URL, pulsa ONLINE y el servidor ya viene rellenado. (El plan gratis se duerme tras unos minutos sin uso: la primera conexión tarda ~30 s.)
- **Fly.io:** `fly launch --copy-config --no-deploy` y `fly deploy` (usa `fly.toml`).
- **Docker / VPS:** `docker build -t neon-siege . && docker run -p 8080:8080 neon-siege`.
- **Jugar desde GitHub Pages:** abre ONLINE y escribe en *Servidor* `TU-APP.onrender.com`. Para que solo tu web pueda conectarse, define `ALLOWED_ORIGINS=https://avr1515.github.io`.
- Comprobación: `GET /health` devuelve `{"ok":true,"rooms":N}`.

**Servidor desplegado:** https://neon-siege-wgwp.onrender.com (Render, plan gratuito, se despliega solo con cada push a `main`). Abre esa URL, pulsa ONLINE y juega; desde GitHub Pages escribe `neon-siege-wgwp.onrender.com` en *Servidor*.

### Equipos online (v56)
Al crear una sala se puede elegir *Equipos*: azul contra rojo, los jugadores humanos sustituyen a bots de su equipo, reaparecen en su base y la partida termina para todos cuando un equipo llega a la meta de bajas.

### Interfaz (v59)
Rediseño total: paneles y botones angulares con neón y escaneo, tipografías Rajdhani (interfaz) y Orbitron (título) incluidas en `fonts/` para funcionar sin conexión, fondo espacial animado (nebulosas, estrellas con paralaje, planeta, rejilla de horizonte, estrellas fugaces), transiciones de página y sonidos de interfaz.

### Identidad (v60)
El juego se llama **WebTD**. Logotipo: hexágono (escudo) con una **W** angular y un rombo naranja de «objetivo». Paleta: espacio `#060b1e`, cian `#19c6ff`, hielo `#bff1ff`, naranja `#ff8a1f`, oro `#ffd24a`, violeta `#8b5cf6`. Tipografías: Orbitron (título) y Rajdhani (interfaz). Los iconos y el banner se generan con el propio `logoMark()` del juego (`icons/`).
