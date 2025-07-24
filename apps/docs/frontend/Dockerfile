FROM arm64v8/node:20.8.1-alpine

# Install git for submodule operations
RUN apk add --no-cache git

WORKDIR /app

# Copy root package files
COPY package*.json ./
COPY pnpm-lock.yaml ./
COPY pnpm-workspace.yaml ./
COPY turbo.json ./

# Copy git files for submodule handling
COPY .git/ ./.git/
COPY .gitmodules ./

# Initialize and update submodules
RUN git submodule init && git submodule update

# Copy all workspace packages
COPY packages/ ./packages/
COPY apps/ ./apps/

# Install dependencies
RUN npm install -g pnpm
RUN pnpm install

# Build the app
WORKDIR /app/apps/docs/frontend
RUN pnpm run build

# Set NODE_PATH so Node.js can find modules at root level
ENV NODE_PATH=/app/node_modules

# Expose port
EXPOSE 3000

# Start the app (NODE_PATH makes node_modules accessible)
CMD ["pnpm", "start"] 