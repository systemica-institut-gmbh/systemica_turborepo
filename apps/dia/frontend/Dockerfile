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
COPY apps/dia/frontend/package.json ./apps/dia/frontend/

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
COPY apps/dia/frontend/src ./apps/dia/frontend/src/
COPY apps/dia/frontend/public ./apps/dia/frontend/public/
COPY apps/dia/frontend/*.config.* ./apps/dia/frontend/
COPY apps/dia/frontend/tsconfig.json ./apps/dia/frontend/

# Build the application
WORKDIR /app/apps/dia/frontend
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
COPY --from=deps /app/apps/dia/frontend/package.json ./apps/dia/frontend/

# Install only production dependencies for the frontend workspace
RUN pnpm install --production --ignore-scripts --filter dia-frontend...

# Copy built application
COPY --from=builder /app/apps/dia/frontend/.next ./apps/dia/frontend/.next/
COPY --from=builder /app/apps/dia/frontend/public ./apps/dia/frontend/public/

# Set working directory
WORKDIR /app/apps/dia/frontend

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy entrypoint script and make it executable before switching user
COPY apps/dia/frontend/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh && \
    chown -R nextjs:nodejs .next

# Switch to non-root user
USER nextjs

# Expose port
EXPOSE 3000

# Start the application
ENTRYPOINT ["/entrypoint.sh"]
CMD ["pnpm", "start"] 
