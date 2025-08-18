# Systemica Turborepo

## 🎯 Quick Start

```bash
# Install dependencies
pnpm install

# Start all apps in development
pnpm dev

# Build all packages and apps
pnpm build

# Lint all projects
pnpm lint
```

## 📋 What This Is

Monorepo containing Systemica ecosystem applications and shared packages, built with Turborepo for efficient development and builds.

## 🏗️ Tech Stack

- **Turborepo** - Monorepo build system
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **pnpm** - Package manager
- **Tailwind CSS** - Styling

## 📁 Apps

| App | Description | Dev Command |
|-----|-------------|-------------|
| **systemica-ambulanz** | Ambulance services website | `pnpm dev:systemica-ambulanz` |
| **systemica-institut** | Institute services website | `pnpm dev:systemica-institut` |
| **dia** | DIA application | `pnpm dev:dia` |
| **docs** | Documentation site | `pnpm dev:docs` |
| **psyomat** | Psyomat application | `pnpm dev:psyomat` |
| **rotter-kollegen** | Rotter Kollegen website | `pnpm dev:rotter-kollegen` |
| **sv** | SV application | `pnpm dev:sv` |

## 📦 Packages

| Package | Description | Type |
|---------|-------------|------|
| **systemica-components** | Shared component library | Components |
| **ui-shadcn** | Shadcn UI components | UI |
| **ui-mui** | Material-UI components | UI |
| **ui-shadcnblocks** | Shadcn block components | UI |
| **utils** | Utility functions | Utils |
| **eslint-config** | ESLint configuration | Config |
| **typescript-config** | TypeScript configuration | Config |
| **tailwind-config** | Tailwind CSS configuration | Config |

## 🚀 Development

### Prerequisites
- Node.js ^20+ (or v22.1.0+)
- pnpm 9.0.0+

### Commands
```bash
# Development
pnpm dev                    # Start all apps
pnpm dev:systemica-ambulanz # Start specific app
pnpm dev:systemica-institut # Start specific app

# Building
pnpm build                  # Build all
pnpm build:systemica-ambulanz # Build specific app

# Quality
pnpm lint                   # Lint all
pnpm test                   # Test all
pnpm clean                  # Clean all

# Package management
pnpm add <package>          # Add dependency
pnpm remove <package>       # Remove dependency
```

## 🔧 Turborepo Features

### Caching
- **Build caching**: Automatic caching of build outputs
- **Dependency caching**: Cached based on dependencies
- **Remote caching**: Optional remote caching for teams

### Task Pipeline
```json
{
  "build": { "dependsOn": ["^build"] },
  "dev": { "cache": false, "persistent": true },
  "lint": { "dependsOn": ["^lint"] }
}
```

### Environment Variables
- `.env` files supported per app
- Environment-specific configurations
- Secure variable handling

## 📊 Performance

- **Incremental builds**: Only rebuild what changed
- **Parallel execution**: Tasks run in parallel when possible
- **Dependency graph**: Smart task ordering
- **Remote caching**: Team-wide build acceleration

## 🔍 Common Issues

1. **Build failures**: Check if all dependencies are built
2. **Cache issues**: Run `pnpm clean` to clear cache
3. **Environment variables**: Ensure `.env` files are present

## 🐳 Docker

```bash
# Build all images
docker-compose build

# Run specific app
docker-compose up systemica-ambulanz
```

## 🔗 Related

- [Turborepo Docs](https://turbo.build/repo/docs) - Official documentation
- [Systemica Components](../packages/systemica-components) - Shared components
- [Apps](../apps) - All applications
- [Packages](../packages) - All packages
