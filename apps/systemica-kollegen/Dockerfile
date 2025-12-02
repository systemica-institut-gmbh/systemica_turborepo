FROM node:20-alpine AS base

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

# Copy the entire repository (Docker context should be repo root)
COPY . .

# Install workspace dependencies
RUN pnpm install

# Build the project (includes dependencies via turbo graph)
ENV NODE_OPTIONS="--network-family-autoselection-attempt-timeout=500"
RUN pnpm --filter systemica-kollegen build

# Expose the app port
EXPOSE 3000

# Start the specific app
CMD ["pnpm", "--filter", "systemica-kollegen", "start"]
