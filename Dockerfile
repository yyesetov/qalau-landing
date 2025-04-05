# Stage 1: Build the Next.js application
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy all files
COPY . .

# Build the application
RUN npm run build:dev

# Stage 2: Create a minimal production image
FROM node:18-alpine

WORKDIR /app

# Install curl before changing user
RUN apk update && apk add --no-cache curl

# Copy the standalone output from the builder stage
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Create and set ownership for the .next/cache directory
RUN mkdir -p /app/.next/cache && chown -R eqalau:eqalau /app/.next

# Create a non-root user and switch to it
RUN adduser -D eqalau
RUN chown -R eqalau:eqalau /app

# Switch to non-root user
USER eqalau

# Expose the application port
EXPOSE 3000

# Add health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/ || exit 1

# Start the application
CMD ["node", "server.js"]
