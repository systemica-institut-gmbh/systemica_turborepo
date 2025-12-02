FROM node:20-alpine AS base

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

# ===== Dependencies Stage =====
FROM base AS deps

# Copy workspace manifests
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Copy workspace packages required to build the app
COPY packages/ui-shadcn ./packages/ui-shadcn/
COPY packages/ui-shadcnblocks ./packages/ui-shadcnblocks/
COPY packages/tailwind-config ./packages/tailwind-config/
COPY packages/typescript-config ./packages/typescript-config/
COPY packages/eslint-config ./packages/eslint-config/
COPY packages/shared ./packages/shared/
COPY packages/utils ./packages/utils/
COPY packages/seo ./packages/seo/

# Copy app manifest
COPY apps/systemica-kollegen/package.json ./apps/systemica-kollegen/

# Install dependencies for the workspace filtered to the app
RUN pnpm install --filter systemica-kollegen

# ===== Builder Stage =====
FROM deps AS builder

# Copy app source
COPY apps/systemica-kollegen ./apps/systemica-kollegen/

# Build shared packages used by the app
RUN pnpm --filter @repo/shared run build && \
    pnpm --filter @repo/utils run build && \
    pnpm --filter @repo/ui-shadcn run build && \
    pnpm --filter @repo/ui-shadcnblocks run build && \
    pnpm --filter @repo/seo run build

# Build the application
WORKDIR /app
RUN pnpm build --filter systemica-kollegen

# ===== Runner Stage =====
FROM base AS runner

WORKDIR /app

# Copy workspace manifests
COPY --from=deps /app/package.json /app/pnpm-workspace.yaml /app/pnpm-lock.yaml ./

# Copy required workspace packages and app manifest
COPY --from=builder /app/packages/ui-shadcn ./packages/ui-shadcn/
COPY --from=builder /app/packages/ui-shadcnblocks ./packages/ui-shadcnblocks/
COPY --from=deps /app/packages/tailwind-config ./packages/tailwind-config/
COPY --from=deps /app/packages/typescript-config ./packages/typescript-config/
COPY --from=deps /app/packages/eslint-config ./packages/eslint-config/
COPY --from=builder /app/packages/shared ./packages/shared/
COPY --from=builder /app/packages/utils ./packages/utils/
COPY --from=builder /app/packages/seo ./packages/seo/
COPY --from=deps /app/apps/systemica-kollegen/package.json ./apps/systemica-kollegen/

# Install production dependencies for the app
RUN pnpm install --prod --filter systemica-kollegen --ignore-scripts

# Copy built app artifacts
COPY --from=builder /app/apps/systemica-kollegen/.next ./apps/systemica-kollegen/.next/
COPY --from=builder /app/apps/systemica-kollegen/public ./apps/systemica-kollegen/public/

WORKDIR /app/apps/systemica-kollegen

# Expose port
EXPOSE 3000

# Start the app
CMD ["pnpm", "start"]
