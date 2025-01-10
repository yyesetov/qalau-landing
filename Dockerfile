# Stage 1: Build the Next.js application
FROM node:19 AS builder

# Set the working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --production --no-optional && \
    npm cache clean --force && \
    chmod -R go-rwx /app/node_modules

# Copy application source code
COPY . .

# Build the Next.js application
RUN npm run build:dev && \
    chmod -R go-rwx /app/.next

# Export the Next.js static files
RUN npm run export

# Stage 2: Serve with Nginx
FROM nginx:stable-alpine

# Install security-related packages and perform cleanup
RUN apk add --no-cache --update bash curl && \
    rm -rf /var/cache/apk/*

# Add a non-root user for runtime
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Copy the built application to Nginx's default serving directory
COPY --from=builder /app/.next /usr/share/nginx/html/.next

# Copy and secure the Nginx configuration file
COPY nginx.conf /etc/nginx/conf.d/default.conf
RUN chmod 640 /etc/nginx/conf.d/default.conf && \
    chown -R appuser:appgroup /usr/share/nginx/html

# Switch to non-root user
USER appuser

# Expose HTTP port
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]


