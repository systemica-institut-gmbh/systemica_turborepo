# syntax=docker/dockerfile:1.4

# ===== Base Stage =====
FROM node:20.8.1-slim AS base

# Set environment variables first (for better caching)
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV CHROMIUM_PATH=/usr/bin/chromium
ENV PNPM_DISABLE_UPDATE_CHECK=true
ENV PNPM_HOME=/app/.local/share/pnpm

# Install system dependencies and pnpm
RUN apt-get update && apt-get install -y \
    fonts-liberation \
    libnss3 \
    libxss1 \
    libxtst6 \
    libxrandr2 \
    libasound2 \
    libatk-bridge2.0-0 \
    libdrm2 \
    libgtk-3-0 \
    ca-certificates \
    libgbm1 \
    chromium \
    && npm install -g pnpm@9.0.0 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# ===== Dependencies Stage =====
FROM base AS deps

# Install git for submodule operations (only needed in deps stage)
RUN apt-get update && apt-get install -y git && rm -rf /var/lib/apt/lists/*

# Copy workspace configuration
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY .npmrc ./

# Initialize git submodules
COPY .gitmodules ./
COPY .git ./.git/
RUN git submodule init && git submodule update --depth 1

# Copy workspace packages
COPY blueprint/shared ./blueprint/shared/
COPY packages/utils ./packages/utils/
COPY packages/typescript-config ./packages/typescript-config/
COPY packages/eslint-config ./packages/eslint-config/

# Copy backend configuration
COPY apps/psyomat/backend/package.json ./apps/psyomat/backend/

# Install all dependencies
RUN pnpm install

# Copy shared packages (no build needed - using tsconfig paths)

# ===== Builder Stage =====
FROM deps AS builder

# Copy backend source code
COPY apps/psyomat/backend/ ./apps/psyomat/backend/

# Build the application
WORKDIR /app/apps/psyomat/backend
RUN pnpm run build

# Copy templates to dist
RUN mkdir -p dist/apps/psyomat/backend && \
    cp -r templates dist/apps/psyomat/backend/ || true && \
    mkdir -p dist/blueprint/shared && \
    cp -r ../../../blueprint/shared/templates dist/blueprint/shared/ || true

# ===== Production Stage =====
FROM base AS runner

# Set working directory
WORKDIR /app

# Copy workspace configuration and dependencies
COPY --from=deps /app/package.json /app/pnpm-workspace.yaml ./
COPY --from=deps /app/blueprint/shared ./blueprint/shared/
COPY --from=deps /app/packages/ ./packages/
COPY --from=deps /app/apps/psyomat/backend/package.json ./apps/psyomat/backend/

# Install production dependencies
RUN pnpm install --production --ignore-scripts && \
    cd packages/utils && pnpm install --production --ignore-scripts

# Copy built application
COPY --from=builder /app/apps/psyomat/backend/dist ./apps/psyomat/backend/dist/

# Set working directory to built application
WORKDIR /app/apps/psyomat/backend/dist/apps/psyomat/backend

# Copy runtime configuration
COPY --from=builder /app/apps/psyomat/backend/package.json ./
COPY apps/psyomat/backend/.env.production ./.env.production

# Set up path aliases and production environment
RUN mkdir -p /app/node_modules/@blueprint && \
    ln -sf /app/blueprint/shared /app/node_modules/@blueprint/shared && \
    mkdir -p /app/node_modules/@package && \
    ln -sf /app/packages /app/node_modules/@package && \
    sed -i 's/NODE_ENV=development/NODE_ENV=production/g' ./.env.production

# Install Playwright browsers (as root)
RUN npx playwright install chromium

# Create non-root user for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 --home /app backend && \
    chown -R backend:nodejs /app

# Switch to non-root user
USER backend

# Expose port
EXPOSE 4006

# Start the application
CMD ["pnpm", "start"] 