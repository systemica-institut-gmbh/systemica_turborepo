# syntax=docker/dockerfile:1.4
# ===== Base Stage =====
FROM arm64v8/node:20.8.1-alpine AS base

# Install git and pnpm
RUN apk add --no-cache git && npm install -g pnpm

WORKDIR /app

# ===== Dependencies Stage =====
FROM base AS deps

# Copy only dependency files first (better caching)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY .npmrc ./

# Copy only packages that are workspace dependencies
COPY packages/systemica-components ./packages/systemica-components/
COPY packages/typescript-config ./packages/typescript-config/
COPY packages/eslint-config ./packages/eslint-config/
COPY packages/tailwind-config ./packages/tailwind-config/

# Copy frontend package.json first
COPY apps/systemicaambulanzwebsite/frontend/package.json ./apps/systemicaambulanzwebsite/frontend/

# Install dependencies (cached if package.json unchanged)
RUN pnpm install

# Build systemica-components package
WORKDIR /app/packages/systemica-components
RUN pnpm run build

# Reset working directory
WORKDIR /app

# Set PATH globally for all subsequent stages
ENV PATH="/app/node_modules/.bin:$PATH"

# ===== Builder Stage =====
FROM deps AS builder

# Copy source code
COPY apps/systemicaambulanzwebsite/frontend/app ./apps/systemicaambulanzwebsite/frontend/app/
COPY apps/systemicaambulanzwebsite/frontend/components ./apps/systemicaambulanzwebsite/frontend/components/
COPY apps/systemicaambulanzwebsite/frontend/public ./apps/systemicaambulanzwebsite/frontend/public/
COPY apps/systemicaambulanzwebsite/frontend/*.config.* ./apps/systemicaambulanzwebsite/frontend/
COPY apps/systemicaambulanzwebsite/frontend/tsconfig.json ./apps/systemicaambulanzwebsite/frontend/
COPY apps/systemicaambulanzwebsite/frontend/declarations.d.ts ./apps/systemicaambulanzwebsite/frontend/
COPY apps/systemicaambulanzwebsite/frontend/interfaces ./apps/systemicaambulanzwebsite/frontend/interfaces/
COPY apps/systemicaambulanzwebsite/frontend/utils ./apps/systemicaambulanzwebsite/frontend/utils/

# Build the application
WORKDIR /app/apps/systemicaambulanzwebsite/frontend
RUN pnpm run build

# ===== Production Runner =====
FROM arm64v8/node:20.8.1-alpine AS runner

# Install only runtime dependencies
RUN apk add --no-cache git && npm install -g pnpm

WORKDIR /app

# Copy only necessary files for production
COPY --from=deps /app/package.json /app/pnpm-workspace.yaml ./
COPY --from=deps /app/packages/systemica-components ./packages/systemica-components/
COPY --from=deps /app/packages/typescript-config ./packages/typescript-config/
COPY --from=deps /app/packages/eslint-config ./packages/eslint-config/
COPY --from=deps /app/apps/systemicaambulanzwebsite/frontend/package.json ./apps/systemicaambulanzwebsite/frontend/

# Install only production dependencies
RUN pnpm install --production --ignore-scripts

# Copy built application
COPY --from=builder /app/apps/systemicaambulanzwebsite/frontend/.next ./apps/systemicaambulanzwebsite/frontend/.next/
COPY --from=builder /app/apps/systemicaambulanzwebsite/frontend/public ./apps/systemicaambulanzwebsite/frontend/public/

# Set working directory
WORKDIR /app/apps/systemicaambulanzwebsite/frontend

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Set ownership
RUN chown -R nextjs:nodejs .next

# Switch to non-root user
USER nextjs

# Expose port
EXPOSE 3000

# Start the application
CMD ["pnpm", "start"]
