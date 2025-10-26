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
