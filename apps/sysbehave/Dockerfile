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

# Copy all packages required by sysbehave
COPY packages/shared ./packages/shared/
COPY packages/analytics ./packages/analytics/
COPY packages/ui-shadcn ./packages/ui-shadcn/
COPY packages/utils ./packages/utils/
COPY packages/eslint-config ./packages/eslint-config/
COPY packages/typescript-config ./packages/typescript-config/
COPY packages/tailwind-config ./packages/tailwind-config/

# Copy sysbehave package.json
COPY apps/sysbehave/package.json ./apps/sysbehave/

# Install dependencies
RUN pnpm install

# Build packages in dependency order
WORKDIR /app/packages/shared
RUN pnpm run build

WORKDIR /app/packages/analytics/plausible
RUN pnpm run build

WORKDIR /app/packages/utils
RUN pnpm run build

WORKDIR /app/packages/ui-shadcn
RUN pnpm run build

# Reset working directory
WORKDIR /app

# Set PATH globally for all subsequent stages
ENV PATH="/app/node_modules/.bin:$PATH"

# ===== Builder Stage =====
FROM deps AS builder

# Copy source code
COPY apps/sysbehave/src ./apps/sysbehave/src/
COPY apps/sysbehave/public ./apps/sysbehave/public/
COPY apps/sysbehave/*.config.* ./apps/sysbehave/
COPY apps/sysbehave/tsconfig.json ./apps/sysbehave/
COPY apps/sysbehave/next.config.ts ./apps/sysbehave/

# Build the application
WORKDIR /app/apps/sysbehave
RUN pnpm run build

# ===== Production Runner =====
FROM node:20.8.1-alpine AS runner

# Install only runtime dependencies
RUN npm install -g pnpm

WORKDIR /app

# Copy only necessary files for production
COPY --from=deps /app/package.json /app/pnpm-workspace.yaml ./
COPY --from=deps /app/packages/shared ./packages/shared/
COPY --from=deps /app/packages/analytics ./packages/analytics/
COPY --from=deps /app/packages/ui-shadcn ./packages/ui-shadcn/
COPY --from=deps /app/packages/utils ./packages/utils/
COPY --from=deps /app/packages/eslint-config ./packages/eslint-config/
COPY --from=deps /app/packages/typescript-config ./packages/typescript-config/
COPY --from=deps /app/packages/tailwind-config ./packages/tailwind-config/
COPY --from=deps /app/apps/sysbehave/package.json ./apps/sysbehave/

# Install only production dependencies
RUN pnpm install --production --ignore-scripts

# Copy built application
COPY --from=builder /app/apps/sysbehave/.next ./apps/sysbehave/.next/
COPY --from=builder /app/apps/sysbehave/public ./apps/sysbehave/public/

# Set working directory
WORKDIR /app/apps/sysbehave

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy entrypoint script and adjust permissions before switching user
COPY apps/sysbehave/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh && \
    chown -R nextjs:nodejs .next

# Switch to non-root user
USER nextjs

# Expose port
EXPOSE 3000

# Start the application
ENTRYPOINT ["/entrypoint.sh"]
CMD ["pnpm", "start"]
