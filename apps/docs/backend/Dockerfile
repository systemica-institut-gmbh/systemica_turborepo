FROM arm64v8/node:20.8.1-alpine

# Add Chromium and dependencies for Puppeteer
RUN apk add --no-cache \
    ttf-freefont \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    libstdc++ \
    libc6-compat \
    git

ENV CHROMIUM_PATH=/usr/bin/chromium-browser
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true

WORKDIR /app

# Copy root config files first for better layer caching
COPY package*.json ./
COPY pnpm-lock.yaml ./
COPY pnpm-workspace.yaml ./
COPY turbo.json ./

# Copy git files for submodule handling
COPY .git/ ./.git/
COPY .gitmodules ./

# Initialize and update submodules
RUN git submodule init && git submodule update

# Copy all source code needed for the build
COPY apps/docs/backend/ ./apps/docs/backend/
COPY blueprint/ ./blueprint/
COPY packages/ ./packages/

# Install pnpm and dependencies
RUN npm install -g pnpm
RUN pnpm install

# Build the application
WORKDIR /app/apps/docs/backend
RUN pnpm run build

# Copy templates to the correct locations in dist
RUN mkdir -p dist/apps/docs/backend && cp -r templates dist/apps/docs/backend/ || true
RUN mkdir -p dist/blueprint/shared && cp -r ../../../blueprint/shared/templates dist/blueprint/shared/ || true

# Copy package.json to the final working directory for pnpm start
RUN cp package.json dist/apps/docs/backend/

# Set final working directory
WORKDIR /app/apps/docs/backend/dist/apps/docs/backend

# Expose port
EXPOSE 4003

# Start the application
CMD ["pnpm", "start"] 