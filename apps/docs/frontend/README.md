# Docs Frontend

## 🎯 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

**Access**: http://localhost:3003

## 📋 What This Is

Next.js frontend for documentation site. Part of the Systemica ecosystem with Material-UI components integration.

## 🏗️ Tech Stack

- **Next.js 15** + **React 19** + **TypeScript**
- **Material-UI** + **Emotion** for styling
- **Tailwind CSS** for utilities
- **React Hook Form** for forms
- **Axios** for API calls

## 🔧 Key Features

- **Material-UI Integration**: Uses @ui-mui workspace package
- **Documentation Site**: Centralized documentation
- **Form Handling**: React Hook Form integration
- **TypeScript**: Full type safety
- **Docker Support**: Production-ready containerization

## 📁 Quick Structure

```
src/
├── app/                    # Next.js App Router
├── components/             # React components
└── utils/                  # Utility functions
```

## 🚀 Development

### Prerequisites
- Node.js ^20+ (or v22.1.0+)
- pnpm 9.0.0+

### Commands
```bash
pnpm dev              # Start dev server (port 3003)
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm check-types      # TypeScript check
```

## ⚙️ Environment Variables

### Configuration Files
- **Root `.env`** - For Docker Compose build-time variable substitution (gitignored)
- **Root `.env.example`** - Template showing all required variables (committed)
- **App `.env.development`** - For local `pnpm dev` (committed to git)
- **App `.env.example`** - App-specific template (committed)
- **App `.env`** - Local overrides (gitignored, optional)

### Required Variables

**For Local pnpm dev (`apps/docs/frontend/.env.development`):**
```bash
NEXT_PUBLIC_API_HOST=localhost:4003
# Plausible env vars live in the repo-level .env/.env.development
```

### How Environment Variables Work

#### Local `pnpm dev` (outside Docker)
```bash
pnpm dev
# → Next.js reads apps/docs/frontend/.env.development
# → The /env route exposes NEXT_PUBLIC_API_HOST + Plausible values at runtime
```

#### Docker Runtime (docker-compose)
```bash
export NEXT_PUBLIC_API_HOST=localhost:4003 # or your API host
docker-compose -f docker-compose.local.yml up --build docs-frontend
# → docker-compose passes env vars into the container
# → /env reads process.env when the container starts (no string replacement)
# → Browser requests http://localhost:3003/env to discover the live API host/Plausible config
```

### Setup for New Developers

1. **Frontend `.env.development` already committed**

2. **Optional - Create local overrides:**
   ```bash
   cp apps/docs/frontend/.env.example apps/docs/frontend/.env
   ```

3. **Start Docker or local dev:**
   ```bash
   # Docker (env vars supplied via docker-compose/.env)
   docker-compose -f docker-compose.local.yml up --build docs-frontend

   # OR local dev
   pnpm dev
   ```

### Production
In production/K8s, `NEXT_PUBLIC_API_HOST` and Plausible vars are injected from **1Password** via `envFrom`. The `/env` route reads them at runtime so the browser always sees the live values—no entrypoint script or placeholder replacement required. Portal access is now validated on the backend through `DEFAULT_PASSWORD` (set in `apps/docs/backend/.env` or your secret store); the frontend just calls `/api/login`.

## 🔍 Common Issues

1. **Port conflicts**: App runs on port 3003 by default
2. **Material-UI issues**: Check @ui-mui package integration
3. **TypeScript errors**: Check `tsconfig.json` configuration
4. **Environment variables**: Ensure `.env.development` exists with required variables

## 📊 Performance

- **Turbo mode**: Enabled for faster builds
- **Image Optimization**: Next.js built-in
- **Code Splitting**: Automatic with Next.js

## 🐳 Docker

```bash
docker build -t docs-frontend .
docker run -p 3003:3003 docs-frontend
```

## 🔗 Related

- [Docs Backend](../backend) - Backend API
- [UI MUI Package](../../packages/ui-mui) - Material-UI components
- [Main Repository](../../../) - Overall docs
