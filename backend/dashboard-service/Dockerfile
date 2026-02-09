FROM node:20-alpine

WORKDIR /app

# Copiar dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install --production

# Copiar código restante
COPY . .

EXPOSE 3004

CMD ["node", "server.js"]
