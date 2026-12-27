FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --omit=dev
COPY server.js index.html game.js td.js net.js i18n_en.js sw.js manifest.webmanifest ./
COPY icons ./icons
COPY fonts ./fonts
ENV PORT=8080
EXPOSE 8080
HEALTHCHECK CMD wget -qO- http://localhost:8080/health || exit 1
CMD ["node", "server.js"]
