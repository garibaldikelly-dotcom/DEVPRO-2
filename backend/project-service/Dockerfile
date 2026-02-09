# Usar Node.js oficial
FROM node:20-alpine

# Crear directorio de la app
WORKDIR /app

# Copiar los archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install --production

# Copiar todo el código
COPY . .

# 6. Exponer el puerto del servicio
EXPOSE 3001

# 7. Comando para iniciar la app
CMD ["node", "server.js"]
