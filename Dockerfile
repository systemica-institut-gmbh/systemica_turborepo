FROM node:20-alpine AS base


WORKDIR /app


RUN corepack enable && corepack prepare pnpm@latest --activate


COPY . .

# Install dependencies with pnpm
RUN pnpm install

#  Build the project
RUN pnpm build

#  Expose the port used by rotter-kollegen
EXPOSE 3000

# Start the specific app
CMD ["pnpm", "--filter", "rotter-kollegen", "start"]