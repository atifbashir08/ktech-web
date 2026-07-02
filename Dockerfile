# ---- Stage 1: Build ----
FROM node:20-alpine AS build

WORKDIR /app

# Dependencies pehle copy karo (Docker caching ka fayda)
COPY package*.json ./
RUN npm install

# Baaki saara code copy karo
COPY . .

# Production build banao
RUN npm run build

# ---- Stage 2: Serve ----
FROM nginx:stable-alpine

# Build stage se sirf 'build' folder copy karo
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
