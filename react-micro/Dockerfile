# Stage 1: Build
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Serve
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
# We can use the same nginx config from the root context if we copy it correctly, 
# or creating a simple inline one. For simplicity in docker-compose, we'll assume we pass it or create it.
# Here we will assume a local nginx config or use default. 
# BUT, we need SPA routing. Let's copy a local config.
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
