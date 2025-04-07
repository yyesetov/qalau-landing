# Stage 1: Build the Next.js application
FROM node:18-alpine AS builder

WORKDIR /app

# Install optional build tools
RUN apk add --no-cache libc6-compat

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy source files
COPY . .

# Build the application
RUN npm run build

# Stage 2: Minimal production image
FROM node:18-alpine

WORKDIR /app

# Install curl
RUN apk update && apk add --no-cache curl

# Create a non-root user and set permissions
RUN adduser -D eqalau \
  && mkdir -p /app/.next/cache \
  && chown -R eqalau:eqalau /app

# Copy build output from builder stage
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./
COPY --from=builder /app/next.config.js ./
COPY --from=builder /app/node_modules ./node_modules

# Switch to non-root user
USER eqalau

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/ || exit 1

# Start app
CMD ["node", "server.js"]
