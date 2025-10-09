FROM node:20-alpine AS base

WORKDIR /app

# Enable Corepack and pin pnpm so the layer stays cacheable abc
RUN corepack enable && corepack prepare pnpm@9.12.2 --activate

# Copy dependency manifests first to maximize Docker layer reuse
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY packages ./packages
COPY apps/rotter-kollegen/package.json apps/rotter-kollegen/

# Pre-fetch dependencies without copying the entire workspace yet
RUN pnpm fetch --filter rotter-kollegen

# Bring in the remaining project files
COPY . .

# Install dependencies using the previously fetched store
RUN pnpm install --filter rotter-kollegen

#  Build the project
#RUN pnpm build --filter rotter-kollegen
ENV NODE_OPTIONS="--network-family-autoselection-attempt-timeout=500"
RUN pnpm build:rotter-kollegen

#  Expose the port used by rotter-kollegen
EXPOSE 3000

# Start the specific app
CMD ["pnpm", "--filter", "rotter-kollegen", "start"]