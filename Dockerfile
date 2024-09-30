# Install dependencies only when needed
FROM node:19-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* yarn.lock* ./ 
RUN npm install --frozen-lockfile || yarn install --frozen-lockfile

# Rebuild the source code only when needed
FROM node:19-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production stage using Nginx
FROM nginx:stable-alpine AS production
COPY --from=builder /app/.next /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
