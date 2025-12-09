# syntax=docker/dockerfile:1.4

# ===== Base Stage =====
FROM node:20.8.1-alpine AS base

# Install a deterministic pnpm version for all following stages
RUN npm install -g pnpm@9.0.0

WORKDIR /app

# ===== Dependencies Stage =====
FROM base AS deps

# Copy dependency manifests first (better caching)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Copy workspace packages required during build/runtime
COPY packages/ui-shadcn ./packages/ui-shadcn/
COPY packages/ui-shadcnblocks ./packages/ui-shadcnblocks/
COPY packages/tailwind-config ./packages/tailwind-config/
COPY packages/typescript-config ./packages/typescript-config/
COPY packages/eslint-config ./packages/eslint-config/
COPY packages/shared ./packages/shared/
COPY packages/utils ./packages/utils/
COPY packages/seo ./packages/seo/

# Copy app package manifest
COPY apps/rotter-kollegen/package.json ./apps/rotter-kollegen/

# Install dependencies (cached if manifests unchanged)
RUN pnpm install

# Ensure binaries from node_modules are on PATH for subsequent stages
ENV PATH="/app/node_modules/.bin:$PATH"

# ===== Builder Stage =====
FROM deps AS builder

# Copy application source
COPY apps/rotter-kollegen/src ./apps/rotter-kollegen/src/
COPY apps/rotter-kollegen/public ./apps/rotter-kollegen/public/
COPY apps/rotter-kollegen/*.config.* ./apps/rotter-kollegen/
COPY apps/rotter-kollegen/tsconfig.json ./apps/rotter-kollegen/
COPY apps/rotter-kollegen/next.config.* ./apps/rotter-kollegen/

# Ensure workspace dependencies for the app are linked
RUN pnpm install --filter ./apps/rotter-kollegen --prod=false --frozen-lockfile

# Build shared packages consumed by the application
RUN pnpm --filter @repo/shared run build && \
    pnpm --filter @repo/utils run build && \
    pnpm --filter @repo/ui-shadcn exec -- tsup --no-dts && \
    pnpm --filter @repo/ui-shadcnblocks exec -- tsup --no-dts

# Build the application
WORKDIR /app/apps/rotter-kollegen
RUN pnpm run build

# ===== Production Runner =====
FROM node:20.8.1-alpine AS runner

# Install pnpm for runtime dependency installation
RUN npm install -g pnpm@9.0.0

WORKDIR /app

# Copy only required files for production runtime
COPY --from=deps /app/package.json /app/pnpm-workspace.yaml /app/pnpm-lock.yaml ./
COPY --from=deps /app/packages/ui-shadcn ./packages/ui-shadcn/
COPY --from=deps /app/packages/ui-shadcnblocks ./packages/ui-shadcnblocks/
COPY --from=deps /app/packages/tailwind-config ./packages/tailwind-config/
COPY --from=deps /app/packages/typescript-config ./packages/typescript-config/
COPY --from=deps /app/packages/eslint-config ./packages/eslint-config/
COPY --from=deps /app/packages/shared ./packages/shared/
COPY --from=deps /app/packages/utils ./packages/utils/
COPY --from=deps /app/packages/seo ./packages/seo/
COPY --from=deps /app/apps/rotter-kollegen/package.json ./apps/rotter-kollegen/

# Install only production dependencies
RUN pnpm install --production --ignore-scripts

# Copy the built artefacts
COPY --from=builder /app/apps/rotter-kollegen/.next ./apps/rotter-kollegen/.next/
COPY --from=builder /app/apps/rotter-kollegen/public ./apps/rotter-kollegen/public/

# Set working directory to the app
WORKDIR /app/apps/rotter-kollegen

# Create non-root user for runtime
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Ensure Next.js build directories are owned by runtime user
RUN chown -R nextjs:nodejs .next

# Switch to the non-root user
USER nextjs

# Expose the app port
EXPOSE 3000

# Launch the application
CMD ["pnpm", "start"]
