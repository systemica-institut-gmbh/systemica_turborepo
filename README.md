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

### Full-Stack Applications (Backend + Frontend)

| App | Description | Backend Port | Frontend Port |
|-----|-------------|--------------|---------------|
| **dia** | Diagnostic and Assessment application | 4000/4001 | 3001 |
| **docs** | Documentation and certification management | 4000/4003 | 3003 |
| **psyomat** | Psychosomatic diagnostics application | 4006 | 3006 |
| **sv** | Supervision management system | 4001/4002 | 3002 |

### Frontend-Only Applications

| App | Description | Port |
|-----|-------------|------|
| **systemica-ambulanz** | Ambulance services website | 3005 |
| **systemica-institut** | Institute services website | 3004 |
| **rotter-kollegen** | Rotter Kollegen website | - |
| **sysbehave** | SysBehave website | 3007 |

## 📦 Packages

| Package | Description | Type |
|---------|-------------|------|
| **shared** | Backend utilities, logger, middleware, database | Backend Utils |
| **systemica-components** | Shared component library (Stencil) | Components |
| **ui-shadcn** | Shadcn UI components | UI |
| **ui-mui** | Material-UI components | UI |
| **ui-shadcnblocks** | Shadcn block components | UI |
| **seo** | SEO utilities and helpers | Utils |
| **utils** | General utility functions | Utils |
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

The monorepo includes Docker configurations for all applications with separate backend/frontend services and dedicated MongoDB instances.

### Docker Compose Files

- **`docker-compose.yml`**: Production-like build configuration
- **`docker-compose.local.yml`**: Development configuration with environment files

### Available Services

#### Backend Services (with MongoDB)
| Service | Port | MongoDB Port | Description |
|---------|------|--------------|-------------|
| `dia-backend` | 4001 | 27017 | DIA API server |
| `sv-backend` | 4002 | 27018 | SV (Supervision) API server |
| `docs-backend` | 4003 | 27019 | Documentation API server |
| `psyomat-backend` | 4006 | 27020 | Psyomat API server |

#### Frontend Services
| Service | Port | Description |
|---------|------|-------------|
| `dia-frontend` | 3001 | DIA Next.js app |
| `sv-frontend` | 3002 | SV Next.js app |
| `docs-frontend` | 3003 | Docs Next.js app |
| `psyomat-frontend` | 3006 | Psyomat Next.js app |
| `systemica-institut` | 3004 | Systemica Institut website |
| `systemica-ambulanz` | 3005 | Systemica Ambulanz website |
| `sysbehave` | 3007 | SysBehave website |

### Quick Start

```bash
# Start all services
docker-compose -f docker-compose.local.yml up

# Start specific service with dependencies
docker-compose -f docker-compose.local.yml up dia-backend dia-mongodb

# Build and start
docker-compose -f docker-compose.local.yml up --build

# Run in background
docker-compose -f docker-compose.local.yml up -d

# Stop all services
docker-compose -f docker-compose.local.yml down

# Stop and remove volumes (⚠️ deletes database data)
docker-compose -f docker-compose.local.yml down -v
```

### Production Build

```bash
# Build all images
docker-compose build

# Build specific service
docker-compose build dia-backend

# Run production setup
docker-compose up -d
```

### Environment Configuration

All applications follow a consistent pattern for environment variables with different approaches for backends vs frontends:

#### Configuration Pattern

**Backend Applications:**
- **Runtime environment variables** loaded via `env_file` in docker-compose
- Variables are injected when the container **starts**
- `.env.development` files committed to git for local development

**Frontend Applications:**
- Each app exposes a `/env` route that serializes runtime `NEXT_PUBLIC_*` variables (API host, Plausible config, etc.) before hydration
- `.env.development` files (committed) provide local defaults; Compose/K8s inject their own values via `env_file`/`envFrom`
- No string-replacement or custom entrypoint scripts are necessary—the same image can run in any environment
- Ensure required runtime variables (e.g., `NEXT_PUBLIC_API_HOST`) are defined; otherwise `/env` will emit empty strings and analytics/API calls will fail

⚠️ **Important**: 
- `.env` files are NEVER copied into Docker images
- `NODE_ENV` is always set by docker-compose or Kubernetes, never in `.env` files
- If `NEXT_PUBLIC_API_HOST` is missing at runtime the container exits to avoid serving stale configuration

#### Local Development (`docker-compose.local.yml`)

**Backend Applications:**
Each backend loads `.env.development` via `env_file`:
```yaml
env_file:
  - apps/sv/backend/.env.development
```

Variables include:
- `DB_URL` - MongoDB connection string
- `TOKEN_KEY` - JWT secret (where applicable)
- `ENCRYPTION_KEY` & `SIGNING_KEY` - Mongoose encryption keys
- `ALLOW_ORIGINS` - CORS origins array
- `EMAIL_*` - Email configuration
- Additional app-specific variables (see each backend's `.env.example`)

**Frontend Applications:**
Docker Compose reads environment variables from each app's `.env.development` file (when exported) or from host environment variables set at runtime. For example:
```bash
# apps/sv/frontend/.env.development (committed to git)
NEXT_PUBLIC_API_HOST=localhost:4003
```

#### Production (`docker-compose.yml`)
- **Backends**: Variables injected from 1Password Vault via environment
- **Frontends**: Runtime env vars injected from 1Password Vault (e.g., `NEXT_PUBLIC_API_HOST`)
- No `.env` files mounted or copied
- Infrastructure variables (NODE_ENV, PORT) set in deployment manifests

#### File Structure

**Root Level:**
```
/.env                # For docker-compose variable substitution (gitignored)
/.env.example        # Template showing all required variables (committed)
```

**Backend Applications:**
```
apps/<backend-name>/
├── .env.development    # Runtime config (committed to git)
├── .env.example        # Template (committed)
└── .env                # Local overrides (gitignored)
```

**Frontend Applications:**
```
apps/<frontend-name>/
├── .env.development    # Local pnpm dev (committed to git)
├── .env.example        # Template (committed)
└── .env                # Local overrides (gitignored, optional)
```

#### Setup for New Developers

1. **Copy root environment template:**
   ```bash
   cp .env.example .env
   ```

2. **Backend and Frontend applications** already have `.env.development` committed

3. **Optional**: Create local overrides if needed:
   ```bash
   cp apps/sv/frontend/.env.example apps/sv/frontend/.env
   ```

4. **Start Docker Compose:**
   ```bash
   docker-compose -f docker-compose.local.yml up --build
   ```

### MongoDB Instances

Each backend has its own MongoDB instance:
- `dia-mongodb`: Port 27017
- `sv-mongodb`: Port 27018
- `docs-mongodb`: Port 27019
- `psyomat-mongodb`: Port 27020

Data persists in named volumes: `dia_mongodb_data`, `sv_mongodb_data`, etc.

### Troubleshooting

1. **Port conflicts**: Ensure ports 3001-3007 and 4001-4006, 27017-27020 are available
2. **Environment files**: Create `.env.development` files for local development
3. **Build cache**: Use `--no-cache` flag if builds fail
4. **Volumes**: Remove volumes with `-v` flag to reset databases
5. **Logs**: View logs with `docker-compose logs <service-name>`

## 🔗 Related

- [Turborepo Docs](https://turbo.build/repo/docs) - Official documentation
- [Systemica Components](../packages/systemica-components) - Shared components
- [Apps](../apps) - All applications
- [Packages](../packages) - All packages

---

# 🧭 Release Workflow

This monorepo ships multiple applications through a shared GitLab pipeline. The
pipeline keys off per-package semantic versions rather than commit SHAs.
Developers manage releases by bumping the `version` field in the relevant
`apps/<app-name>/package.json`; CI reads that value to build and deploy images
for both staging and production.

## 1. Staging Release Flow

1. **Update code** for the app you want to release on the `staging` branch.
2. **Bump the app version** from inside the app’s directory:

   ```bash
   cd apps/<app-name>
   pnpm version <patch|minor|major>
   ```

   Example for Rotter Kollegen:

   ```bash
   cd apps/rotter-kollegen
   pnpm version patch
   ```

   This updates `apps/<app-name>/package.json` (and `pnpm-lock.yaml`) with the
   next semantic version (e.g. `0.1.0 → 0.1.1`). `pnpm version` creates a git
   tag unless you remove it.

3. **Commit and push** the change to `staging`:

   ```bash
   git add apps/<app-name>/package.json pnpm-lock.yaml
   git commit -m "chore(<app-name>): release vX.Y.Z"
   git push origin staging
   ```

4. **Pipeline trigger**: GitLab detects the version bump and runs only the build
   and deploy jobs for that app. The Docker image is tagged as
   `registry.../<app-name>:<version>`, and the GitOps repo is updated with the
   same value for the staging environment.

## 2. Promotion to Production

1. Merge the `staging` branch into `production`.
2. The merged commit carries the same `package.json` version change.
3. **Production pipeline**: When the commit lands on `production`, GitLab reruns
   the build and deploy jobs, again using the `package.json` version for the
   Docker image and GitOps manifest. No manual tag transfer is needed.

## 3. Optional Git Tags

If you want release tags for auditing, you can create them after the merge:

```bash
git tag -a <app-name>/vX.Y.Z -m "<App Name> vX.Y.Z"
git push origin <app-name>/vX.Y.Z
```

This does not affect the pipeline; it simply adds a marker you can reference
later.

## 4. Summary of Commands

| Task                    | Example Command                                                              |
|-------------------------|------------------------------------------------------------------------------|
| Bump patch version      | `cd apps/rotter-kollegen && pnpm version patch`                              |
| Bump minor version      | `cd apps/rotter-kollegen && pnpm version minor`                              |
| Bump major version      | `cd apps/rotter-kollegen && pnpm version major`                              |
| Commit version bump     | `git commit -am "chore(rotter-kollegen): release v0.2.0"`                    |
| Push release to staging | `git push origin staging`                                                    |
| Optional production tag | `git tag -a rotter-kollegen/v0.2.0 -m "Rotter Kollegen v0.2.0" && git push` |

## 5. Notes & Best Practices

- **One app per bump**: Only bump the version of the app you intend to release.
  The pipeline skips other apps unless their `package.json` changes.
- **Keep versions monotonic**: Deploy jobs use the exact version string, so
  avoid downgrading versions on `staging` or `production`.
- **Audit the pipeline** after each push to confirm the right jobs ran. If a
  build didn’t trigger, ensure `package.json` changed in the commit.
- **Lockfile changes**: Version bumps update `pnpm-lock.yaml`. Commit it along
  with the `package.json` change so both branches stay in sync.
- **Production releases** happen automatically after merging `staging → production`.
  Make sure staging is stable before promoting.
