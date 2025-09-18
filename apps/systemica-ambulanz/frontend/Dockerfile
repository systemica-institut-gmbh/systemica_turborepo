FROM node:20-alpine AS base

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

COPY . .

# Copy environment file for production
COPY apps/systemica-ambulanz/frontend/.env.production /app/apps/systemica-ambulanz/frontend/.env.production

# Install all workspace dependencies
RUN pnpm install --filter systemica-ambulanz

# Build only the specific app
ENV NODE_ENV=production
ENV NODE_OPTIONS="--network-family-autoselection-attempt-timeout=500"
RUN pnpm build --filter systemica-ambulanz

# Expose port
EXPOSE 3000

# Start the specific app
CMD ["pnpm", "--filter", "systemica-ambulanz", "start"]
