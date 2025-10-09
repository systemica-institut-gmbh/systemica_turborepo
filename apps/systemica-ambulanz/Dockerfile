FROM node:20-alpine AS base

WORKDIR /app

# Enable Corepack and pin pnpm so the layer stays cacheable
RUN corepack enable && corepack prepare pnpm@9.12.2 --activate

# Copy dependency manifests first to maximize Docker layer reuse
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY packages ./packages
COPY apps/systemica-ambulanz/package.json apps/systemica-ambulanz/

# Pre-fetch dependencies without copying the entire workspace yet
RUN pnpm fetch --filter systemica-ambulanz

# Bring in the remaining project files
COPY . .

# Install dependencies using the previously fetched store
RUN pnpm install --filter systemica-ambulanz

#  Build the project
#RUN pnpm build --filter systemica-ambulanz
ENV NODE_OPTIONS="--network-family-autoselection-attempt-timeout=500"
RUN pnpm build:systemica-ambulanz

#  Expose the port used by systemica-ambulanz
EXPOSE 3000

# Start the specific app
CMD ["pnpm", "--filter", "systemica-ambulanz", "start"]
