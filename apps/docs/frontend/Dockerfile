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

# Copy git files for submodules
COPY .gitmodules ./
COPY .git ./.git/

# Initialize submodules (cached if no changes)  
RUN git submodule init && git submodule update --depth 1

# Copy only packages that are workspace dependencies
COPY packages/ui-mui ./packages/ui-mui/
COPY packages/typescript-config ./packages/typescript-config/
COPY packages/eslint-config ./packages/eslint-config/
COPY packages/tailwind-config ./packages/tailwind-config/

# Copy frontend package.json first
COPY apps/docs/frontend/package.json ./apps/docs/frontend/

# Install dependencies (cached if package.json unchanged)
RUN pnpm install

# Set PATH globally for all subsequent stages
ENV PATH="/app/node_modules/.bin:$PATH"

# ===== Builder Stage =====
FROM deps AS builder

# Copy source code
COPY apps/docs/frontend/src ./apps/docs/frontend/src/
COPY apps/docs/frontend/public ./apps/docs/frontend/public/
COPY apps/docs/frontend/*.config.* ./apps/docs/frontend/
COPY apps/docs/frontend/tsconfig.json ./apps/docs/frontend/

# Build the application
WORKDIR /app/apps/docs/frontend
RUN pnpm run build

# ===== Production Runner =====
FROM arm64v8/node:20.8.1-alpine AS runner

# Install only runtime dependencies
RUN apk add --no-cache git && npm install -g pnpm

WORKDIR /app

# Copy only necessary files for production
COPY --from=deps /app/package.json /app/pnpm-workspace.yaml ./
COPY --from=deps /app/packages/ui-mui ./packages/ui-mui/
COPY --from=deps /app/packages/typescript-config ./packages/typescript-config/
COPY --from=deps /app/packages/eslint-config ./packages/eslint-config/
COPY --from=deps /app/apps/docs/frontend/package.json ./apps/docs/frontend/

# Install only production dependencies
RUN pnpm install --production --ignore-scripts

# Copy built application
COPY --from=builder /app/apps/docs/frontend/.next ./apps/docs/frontend/.next/
COPY --from=builder /app/apps/docs/frontend/public ./apps/docs/frontend/public/

# Set working directory
WORKDIR /app/apps/docs/frontend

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