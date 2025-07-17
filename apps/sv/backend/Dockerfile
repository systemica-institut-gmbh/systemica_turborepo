FROM node:22-alpine

# Install git for submodule operations
RUN apk add --no-cache git

WORKDIR /app

# Copy root config files
COPY package*.json ./
COPY pnpm-lock.yaml ./
COPY pnpm-workspace.yaml ./
COPY turbo.json ./

# Copy git files for submodule handling
COPY .git/ ./.git/
COPY .gitmodules ./

# Initialize and update submodules
RUN git submodule init && git submodule update

# Copy all workspace package.json files (for correct dependency linking)
COPY apps/sv/backend/package.json ./apps/sv/backend/
COPY blueprint/shared/package.json ./blueprint/shared/
# (repeat for any other workspace packages)

# Copy source code
COPY apps/sv/backend/ ./apps/sv/backend/
COPY apps/sv/backend/.env.production ./apps/sv/backend/.env.production
COPY blueprint/ ./blueprint/
COPY packages/ ./packages/

# Install dependencies
RUN npm install -g pnpm
RUN pnpm install

# Build the app
WORKDIR /app/apps/sv/backend
RUN pnpm run build

# Copy backend templates to dist
RUN mkdir -p dist/apps/sv/backend && cp -r templates dist/apps/sv/backend/ || true

# Copy shared templates to dist
RUN mkdir -p dist/blueprint/shared && cp -r ../../../blueprint/shared/templates dist/blueprint/shared/ || true

# Debug: List contents of the templates directory
RUN ls -lR dist/blueprint/shared/templates || true

# Set working directory to dist for runtime
WORKDIR /app/apps/sv/backend/dist

EXPOSE 4002
CMD ["pnpm", "start"]