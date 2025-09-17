FROM node:20-alpine AS base


WORKDIR /app


RUN corepack enable && corepack prepare pnpm@latest --activate


COPY . .

# Install dependencies with pnpm Abc
RUN pnpm install --filter rotter-kollegen
#  Build the project
#RUN pnpm build --filter rotter-kollegen
ENV NODE_OPTIONS="--network-family-autoselection-attempt-timeout=500"
RUN pnpm build:rotter-kollegen

#  Expose the port used by rotter-kollegen
EXPOSE 3000

# Start the specific app
CMD ["pnpm", "--filter", "rotter-kollegen", "start"]