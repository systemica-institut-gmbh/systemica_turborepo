# syntax=docker/dockerfile:1.4

# ===== Base Stage =====
FROM node:20.8.1-alpine AS base

# Install pnpm for use in every subsequent stage
RUN npm install -g pnpm

WORKDIR /app

# ===== Dependencies Stage =====
FROM base AS deps

# Copy dependency manifests first for better layer caching
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Copy workspace packages that the app depends on
COPY packages/systemica-components ./packages/systemica-components/
COPY packages/seo ./packages/seo/
COPY packages/typescript-config ./packages/typescript-config/
COPY packages/eslint-config ./packages/eslint-config/
COPY packages/tailwind-config ./packages/tailwind-config/
COPY packages/utils ./packages/utils/
COPY packages/shared ./packages/shared/

# Copy app package manifest
COPY apps/systemica-ambulanz/package.json ./apps/systemica-ambulanz/

# Install workspace dependencies (cached while manifests unchanged)
RUN pnpm install

# Ensure node binaries are available in subsequent stages
ENV PATH="/app/node_modules/.bin:$PATH"

# ===== Builder Stage =====
FROM deps AS builder

# Copy application source code and configs
COPY apps/systemica-ambulanz/app ./apps/systemica-ambulanz/app/
COPY apps/systemica-ambulanz/components ./apps/systemica-ambulanz/components/
COPY apps/systemica-ambulanz/interfaces ./apps/systemica-ambulanz/interfaces/
COPY apps/systemica-ambulanz/utils ./apps/systemica-ambulanz/utils/
COPY apps/systemica-ambulanz/public ./apps/systemica-ambulanz/public/
COPY apps/systemica-ambulanz/*.config.* ./apps/systemica-ambulanz/
COPY apps/systemica-ambulanz/tsconfig.json ./apps/systemica-ambulanz/
COPY apps/systemica-ambulanz/declarations.d.ts ./apps/systemica-ambulanz/

# Build the Next.js application
WORKDIR /app/apps/systemica-ambulanz
ENV NODE_OPTIONS="--network-family-autoselection-attempt-timeout=500"
RUN pnpm run build

# ===== Production Runner =====
FROM node:20.8.1-alpine AS runner

# Install pnpm for installing runtime dependencies
RUN npm install -g pnpm

WORKDIR /app

# Copy only what is needed at runtime
COPY --from=deps /app/package.json /app/pnpm-workspace.yaml ./
COPY --from=deps /app/packages/systemica-components ./packages/systemica-components/
COPY --from=deps /app/packages/seo ./packages/seo/
COPY --from=deps /app/packages/typescript-config ./packages/typescript-config/
COPY --from=deps /app/packages/eslint-config ./packages/eslint-config/
COPY --from=deps /app/packages/tailwind-config ./packages/tailwind-config/
COPY --from=deps /app/packages/utils ./packages/utils/
COPY --from=deps /app/packages/shared ./packages/shared/
COPY --from=deps /app/apps/systemica-ambulanz/package.json ./apps/systemica-ambulanz/

# Install production-only dependencies
RUN pnpm install --production --ignore-scripts

# Copy built artefacts from builder
COPY --from=builder /app/apps/systemica-ambulanz/.next ./apps/systemica-ambulanz/.next/
COPY --from=builder /app/apps/systemica-ambulanz/public ./apps/systemica-ambulanz/public/

# Switch to app directory
WORKDIR /app/apps/systemica-ambulanz

# Create and switch to a non-root user
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
RUN chown -R nextjs:nodejs .next
USER nextjs

# Expose service port and start
EXPOSE 3000
CMD ["pnpm", "start"]
