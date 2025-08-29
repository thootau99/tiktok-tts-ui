# Multi-stage Dockerfile for building the TypeScript backend once and reusing the image
FROM node:18-alpine AS builder
WORKDIR /usr/src/app

# Install build dependencies
COPY package*.json ./
RUN npm install
RUN npm install typescript -g
# Copy sources and build
COPY . .
COPY index.d.ts node_modules/tiktok-tts/
RUN npm run build
FROM node:18-alpine
WORKDIR /usr/src/app

# Copy package.json and node_modules from builder
COPY --from=builder /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/proto ./proto

# Expose gRPC and proxy ports
EXPOSE 50052 50053

#Default command runs gRPC server; docker-compose can override to run proxy
CMD ["node", "dist/grpc/server.js"]
