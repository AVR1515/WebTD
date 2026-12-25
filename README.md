# Neon Siege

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
