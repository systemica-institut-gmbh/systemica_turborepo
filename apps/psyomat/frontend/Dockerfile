# syntax=docker/dockerfile:1.4
# ===== Base Stage =====
FROM node:20.8.1-alpine AS base

# Install pnpm
RUN npm install -g pnpm

WORKDIR /app

# ===== Dependencies Stage =====
FROM base AS deps

# Copy only dependency files first (better caching)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Copy workspace packages
COPY packages/analytics ./packages/analytics/
COPY packages/ui-mui ./packages/ui-mui/
COPY packages/typescript-config ./packages/typescript-config/
COPY packages/eslint-config ./packages/eslint-config/
COPY packages/tailwind-config ./packages/tailwind-config/

# Copy frontend package.json first
COPY apps/psyomat/frontend/package.json ./apps/psyomat/frontend/

# Install dependencies (cached if package.json unchanged)
RUN pnpm install

# Set PATH globally for all subsequent stages
ENV PATH="/app/node_modules/.bin:$PATH"

# ===== Builder Stage =====
FROM deps AS builder

# Build workspace packages before app build
WORKDIR /app/packages/analytics/plausible
RUN pnpm run build

# Copy source code
WORKDIR /app
COPY apps/psyomat/frontend/src ./apps/psyomat/frontend/src/
COPY apps/psyomat/frontend/public ./apps/psyomat/frontend/public/
COPY apps/psyomat/frontend/*.config.* ./apps/psyomat/frontend/
COPY apps/psyomat/frontend/tsconfig.json ./apps/psyomat/frontend/

# Build the application
WORKDIR /app/apps/psyomat/frontend
RUN pnpm run build

# ===== Production Runner =====
FROM node:20.8.1-alpine AS runner

# Install only runtime dependencies
RUN npm install -g pnpm

WORKDIR /app

# Copy only necessary files for production
COPY --from=deps /app/package.json /app/pnpm-workspace.yaml /app/pnpm-lock.yaml ./
COPY --from=builder /app/packages/analytics ./packages/analytics/
COPY --from=deps /app/packages/ui-mui ./packages/ui-mui/
COPY --from=deps /app/packages/typescript-config ./packages/typescript-config/
COPY --from=deps /app/packages/eslint-config ./packages/eslint-config/
COPY --from=deps /app/apps/psyomat/frontend/package.json ./apps/psyomat/frontend/

# Install only production dependencies for the frontend workspace
RUN pnpm install --production --ignore-scripts --filter psyomat-frontend...

# Copy built application
COPY --from=builder /app/apps/psyomat/frontend/.next ./apps/psyomat/frontend/.next/
COPY --from=builder /app/apps/psyomat/frontend/public ./apps/psyomat/frontend/public/

# Set working directory
WORKDIR /app/apps/psyomat/frontend

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy entrypoint script and adjust permissions before switching user
COPY apps/psyomat/frontend/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh && \
    chown -R nextjs:nodejs .next

# Switch to non-root user
USER nextjs

# Expose port
EXPOSE 3000

# Start the application
ENTRYPOINT ["/entrypoint.sh"]
CMD ["pnpm", "start"] 
