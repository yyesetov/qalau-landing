# Stage 1: Build the Next.js application
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy all files, including non-ignored ones
COPY . .

# Debugging: Check files in the container
RUN ls -la /app
RUN ls -la /app/src

# Build the application
RUN npm run build

# Stage 2: Create a minimal production image
FROM node:18-alpine

WORKDIR /app

# Copy the standalone output
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

# Handle the public directory
# RUN mkdir -p ./public && if [ -d "/app/public" ]; then cp -r /app/public ./public; fi

# Create a non-root user for security
RUN adduser -D eqalau
USER eqalau

# Expose the application port
EXPOSE 3000

# Add health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/ || exit 1

# Start the application
CMD ["node", "server.js"]
