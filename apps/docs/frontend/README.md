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
- **App `.env`** - For local `pnpm dev` only (gitignored)
- **App `.env.example`** - App-specific template (committed)

### Required Variables

**For Docker (root `/.env`):**
```bash
DOCS_API_HOST=localhost:4003
DOCS_DEFAULT_PASSWORD=
```

**For Local pnpm dev (`apps/docs/frontend/.env`):**
```bash
NEXT_PUBLIC_API_HOST=localhost:4003
NEXT_PUBLIC_DEFAULT_PASSWORD=
```

### How Environment Variables Work

#### Local `pnpm dev` (outside Docker)
```bash
pnpm dev
# → Next.js reads apps/docs/frontend/.env
# → NEXT_PUBLIC_API_HOST=localhost:4003
# → NEXT_PUBLIC_DEFAULT_PASSWORD=
```

#### Docker Build (docker-compose)
```bash
docker-compose -f docker-compose.local.yml up --build docs-frontend
# → Docker Compose reads root /.env
# → Passes DOCS_API_HOST as build arg: NEXT_PUBLIC_API_HOST=${DOCS_API_HOST}
# → Passes DOCS_DEFAULT_PASSWORD as build arg: NEXT_PUBLIC_DEFAULT_PASSWORD=${DOCS_DEFAULT_PASSWORD}
# → Next.js embeds NEXT_PUBLIC_ variables at build time
```

### Setup for New Developers

1. **Copy root environment template:**
   ```bash
   cp .env.example .env
   # Edit /.env if needed (already has correct values)
   ```

2. **For local pnpm dev (optional):**
   ```bash
   cp apps/docs/frontend/.env.example apps/docs/frontend/.env
   ```

3. **Start Docker or local dev:**
   ```bash
   # Docker
   docker-compose -f docker-compose.local.yml up --build docs-frontend
   
   # OR local dev
   pnpm dev
   ```

### Production
In production/K8s, variables are injected from **1Password Vault**:
- `DOCS_API_HOST` and `DOCS_DEFAULT_PASSWORD` are provided as environment variables
- Passed to Docker build as `${DOCS_API_HOST}` and `${DOCS_DEFAULT_PASSWORD}`
- No `.env` files are used or copied into images

**Important**: `NEXT_PUBLIC_` variables are embedded at **build time**, not runtime. You must rebuild after changing environment variables.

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
