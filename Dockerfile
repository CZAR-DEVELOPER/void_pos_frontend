# void-frontend/Dockerfile
FROM node:20-alpine

WORKDIR /app

# Copiar definiciones de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el código fuente
COPY . .

# Exponer puerto (documentación)
EXPOSE 5173

# Comando dev
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]