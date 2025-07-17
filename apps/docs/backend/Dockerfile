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
COPY apps/docs/backend/package.json ./apps/docs/backend/
COPY blueprint/shared/package.json ./blueprint/shared/
# (repeat for any other workspace packages)

# Copy source code
COPY apps/docs/backend/ ./apps/docs/backend/
COPY apps/docs/backend/.env.production ./apps/docs/backend/.env.production
COPY blueprint/ ./blueprint/
COPY packages/ ./packages/

# Install dependencies
RUN npm install -g pnpm
RUN pnpm install

# Build the app
WORKDIR /app/apps/docs/backend
RUN pnpm run build

# Copy backend templates to dist
RUN mkdir -p dist/apps/docs/backend && cp -r templates dist/apps/docs/backend/ || true

# Copy shared templates to dist
RUN mkdir -p dist/blueprint/shared && cp -r ../../../blueprint/shared/templates dist/blueprint/shared/ || true

# Debug: List contents of the templates directory
RUN ls -lR dist/apps/docs/backend/templates || true
RUN ls -lR dist/blueprint/shared/templates || true

# Set working directory to dist for runtime
WORKDIR /app/apps/docs/backend/dist

EXPOSE 4003
CMD ["pnpm", "start"] 