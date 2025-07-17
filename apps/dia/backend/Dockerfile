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
COPY apps/dia/backend/package.json ./apps/dia/backend/
COPY blueprint/shared/package.json ./blueprint/shared/
# (repeat for any other workspace packages)

# Copy source code
COPY apps/dia/backend/ ./apps/dia/backend/
COPY apps/dia/backend/.env.production ./apps/dia/backend/.env.production
COPY blueprint/ ./blueprint/
COPY packages/ ./packages/

# Install dependencies
RUN npm install -g pnpm
RUN pnpm install

# Build the app
WORKDIR /app/apps/dia/backend
RUN pnpm run build

# Copy backend templates to dist
RUN mkdir -p dist/apps/dia/backend && cp -r templates dist/apps/dia/backend/ || true

# Copy shared templates to dist
RUN mkdir -p dist/blueprint/shared && cp -r ../../../blueprint/shared/templates dist/blueprint/shared/ || true

# Debug: List contents of the templates directory
RUN ls -lR dist/apps/dia/backend/templates || true
RUN ls -lR dist/blueprint/shared/templates || true

# Set working directory to dist for runtime
WORKDIR /app/apps/dia/backend/dist

EXPOSE 4001
CMD ["pnpm", "start"] 