FROM node:20-alpine AS base

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

COPY . .

# Copy workspace configuration
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Copy workspace packages
COPY packages/analytics ./packages/analytics/
COPY packages/systemica-components ./packages/systemica-components/
COPY packages/seo ./packages/seo/
COPY packages/typescript-config ./packages/typescript-config/
COPY packages/eslint-config ./packages/eslint-config/

# Copy app package.json
COPY apps/systemica-institut/package.json ./apps/systemica-institut/

# Install all dependencies
RUN pnpm install --filter systemica-institut

# ===== Builder Stage =====
FROM deps AS builder

# Build workspace packages (required before app build)
WORKDIR /app/packages/analytics/plausible
RUN pnpm run build

WORKDIR /app/packages/systemica-components
RUN pnpm run build

WORKDIR /app/packages/seo
RUN pnpm run build

# Copy app source and build
WORKDIR /app
COPY apps/systemica-institut ./apps/systemica-institut/
RUN pnpm build --filter systemica-institut

# ===== Runner Stage =====
FROM base AS runner

# Copy workspace configuration
COPY --from=deps /app/package.json /app/pnpm-workspace.yaml /app/pnpm-lock.yaml ./

# Copy built workspace packages (from builder stage - includes dist/)
COPY --from=builder /app/packages/analytics ./packages/analytics/
COPY --from=builder /app/packages/systemica-components ./packages/systemica-components/
COPY --from=builder /app/packages/seo ./packages/seo/
COPY --from=deps /app/packages/typescript-config ./packages/typescript-config/
COPY --from=deps /app/packages/eslint-config ./packages/eslint-config/

# Copy app configuration and install production dependencies
COPY --from=deps /app/apps/systemica-institut/package.json ./apps/systemica-institut/
RUN pnpm install --prod --filter systemica-institut --ignore-scripts

# Copy built app artifacts
COPY --from=builder /app/apps/systemica-institut/.next ./apps/systemica-institut/.next/
COPY --from=builder /app/apps/systemica-institut/public ./apps/systemica-institut/public/

WORKDIR /app/apps/systemica-institut

# Expose port
EXPOSE 3000

# Start the specific app
CMD ["pnpm", "--filter", "systemica-institut", "start"]
