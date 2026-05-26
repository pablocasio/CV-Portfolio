# syntax=docker/dockerfile:1
FROM node:20-alpine

# Compatibilidad para binarios nativos en Alpine
RUN apk add --no-cache libc6-compat

WORKDIR /app

# Copiamos absolutamente todo el proyecto de golpe
COPY . .

# Instalamos todas las dependencias directo aquí
RUN npm install

# Desactivamos telemetría y compilamos en caliente
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# Configuramos entorno de producción
ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

# Encendemos la app usando el comando directo del package.json
CMD ["npm", "run", "start"]