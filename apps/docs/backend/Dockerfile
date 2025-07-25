# syntax=docker/dockerfile:1.4
# ===== Base Stage =====
FROM arm64v8/node:20.8.1-alpine AS base

# Install system dependencies for Puppeteer and other tools
RUN apk add --no-cache \
    ttf-freefont \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    libstdc++ \
    libc6-compat \
    git

# Set Puppeteer environment variables
ENV CHROMIUM_PATH=/usr/bin/chromium-browser
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true

# Install pnpm globally
RUN npm install -g pnpm

WORKDIR /app

# ===== Dependencies Stage =====
FROM base AS deps

# Copy only dependency files first (better caching)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY .npmrc ./

# Copy git files for submodules
COPY .gitmodules ./
COPY .git ./.git/

# Initialize submodules (cached if no changes)
RUN git submodule init && git submodule update --depth 1

# Copy only necessary workspace packages
COPY blueprint/shared ./blueprint/shared/
COPY packages/utils ./packages/utils/
COPY packages/typescript-config ./packages/typescript-config/
COPY packages/eslint-config ./packages/eslint-config/

# Copy backend package.json first
COPY apps/docs/backend/package.json ./apps/docs/backend/

# Install dependencies (cached if package.json unchanged)
RUN pnpm install

# ===== Builder Stage =====
FROM deps AS builder

# Copy entire backend folder (excluding files via .dockerignore)
COPY apps/docs/backend/ ./apps/docs/backend/

# Build the application
WORKDIR /app/apps/docs/backend
RUN pnpm run build

# Copy templates to the correct locations in dist
RUN mkdir -p dist/apps/docs/backend && cp -r templates dist/apps/docs/backend/ || true
RUN mkdir -p dist/blueprint/shared && cp -r ../../../blueprint/shared/templates dist/blueprint/shared/ || true

# ===== Production Runner =====
FROM arm64v8/node:20.8.1-alpine AS runner

# Install minimal runtime dependencies
RUN apk add --no-cache \
    ttf-freefont \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    libstdc++ \
    libc6-compat \
    git && \
    npm install -g pnpm

# Set Puppeteer environment variables
ENV CHROMIUM_PATH=/usr/bin/chromium-browser
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true

WORKDIR /app

# Copy only necessary files for production
COPY --from=deps /app/package.json /app/pnpm-workspace.yaml ./
COPY --from=deps /app/blueprint/shared ./blueprint/shared/
COPY --from=deps /app/packages/utils ./packages/utils/
COPY --from=deps /app/packages/typescript-config ./packages/typescript-config/
COPY --from=deps /app/packages/eslint-config ./packages/eslint-config/
COPY --from=deps /app/apps/docs/backend/package.json ./apps/docs/backend/

# Install only production dependencies
RUN pnpm install --production --ignore-scripts

# Copy built application
COPY --from=builder /app/apps/docs/backend/dist ./apps/docs/backend/dist/

# Set working directory to the built application
WORKDIR /app/apps/docs/backend/dist/apps/docs/backend

# Copy package.json to final location for pnpm start
COPY --from=builder /app/apps/docs/backend/package.json ./

# Copy environment file to the runtime directory and make production ready
COPY apps/docs/backend/.env.production ./.env.production
RUN sed -i 's/NODE_ENV=development/NODE_ENV=production/g' ./.env.production

# Create non-root user for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 backend

# Set ownership
RUN chown -R backend:nodejs /app

# Switch to non-root user
USER backend

# Expose port
EXPOSE 4003

# Start the application
CMD ["pnpm", "start"] 