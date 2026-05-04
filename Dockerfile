# Étape 1 : Build de l'application
FROM node:20-alpine AS builder

WORKDIR /app

# Copie des fichiers de dépendances
COPY package*.json ./

# Installation des dépendances
RUN npm install

# Copie du reste des fichiers
COPY . .

# Configuration de la variable d'environnement pour l'API (à définir depuis le docker-compose)
ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL

# Build de l'application
RUN npm run build

# Étape 2 : Service Nginx
FROM nginx:alpine

# Copie du build depuis l'étape 1
COPY --from=builder /app/build /usr/share/nginx/html

# Copier une configuration Nginx personnalisée si nécessaire
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exposition du port
EXPOSE 80

# Lancement de Nginx
CMD ["nginx", "-g", "daemon off;"]
