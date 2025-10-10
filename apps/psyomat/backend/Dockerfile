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

# Copy workspace configuration
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Copy workspace packages
COPY packages/shared ./packages/shared/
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

# Build packages/shared first
WORKDIR /app/packages/shared
RUN pnpm run build

# Copy backend source code
WORKDIR /app
COPY apps/psyomat/backend/ ./apps/psyomat/backend/

# Build the application
WORKDIR /app/apps/psyomat/backend
RUN pnpm run build

# Copy templates to dist
RUN cp -r templates dist/ || true

# ===== Production Stage =====
FROM base AS runner

# Set working directory
WORKDIR /app

# Copy workspace configuration and dependencies
COPY --from=deps /app/package.json /app/pnpm-workspace.yaml ./
COPY --from=deps /app/packages/ ./packages/
COPY --from=builder /app/packages/shared/dist ./packages/shared/dist
COPY --from=deps /app/apps/psyomat/backend/package.json ./apps/psyomat/backend/

# Install production dependencies
RUN pnpm install --production --ignore-scripts && \
    cd packages/utils && pnpm install --production --ignore-scripts

# Copy built application
COPY --from=builder /app/apps/psyomat/backend/dist ./apps/psyomat/backend/dist/

# Set working directory to the built application
WORKDIR /app/apps/psyomat/backend/dist/apps/psyomat/backend

# Copy runtime configuration
COPY --from=builder /app/apps/psyomat/backend/package.json ./
COPY --from=builder /app/apps/psyomat/backend/templates ./templates/
COPY apps/psyomat/backend/.env.production ./.env.production

# Ensure runtime NODE_ENV is production for configuration loading
ENV NODE_ENV=production

# Set up path aliases and production environment
RUN mkdir -p /app/node_modules/@repo && \
    ln -sf /app/packages/shared /app/node_modules/@repo/shared && \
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
