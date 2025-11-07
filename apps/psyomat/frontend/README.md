# Psyomat Frontend

## 🎯 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

**Access**: http://localhost:3006

## 📋 What This Is

Next.js frontend for Psyomat application. Part of the Systemica ecosystem with advanced UI components and analytics.

## 🏗️ Tech Stack

- **Next.js 15** + **React 19** + **TypeScript**
- **Material-UI** + **Emotion** for styling
- **Tailwind CSS** for utilities
- **Redux Toolkit** for state management
- **Chart.js** for data visualization
- **Flowbite** for UI components

## 🔧 Key Features

- **Advanced UI**: Material-UI + Flowbite + Headless UI
- **Data Visualization**: Chart.js integration
- **State Management**: Redux Toolkit + Redux Persist
- **Analytics**: Google Analytics integration
- **Form Handling**: React Hook Form
- **TypeScript**: Full type safety

## 📁 Quick Structure

```
src/
├── app/                    # Next.js App Router
├── components/             # React components
├── store/                  # Redux store
└── utils/                  # Utility functions
```

## 🚀 Development

### Prerequisites
- Node.js ^20+ (or v22.1.0+)
- pnpm 9.0.0+

### Commands
```bash
pnpm dev              # Start dev server (port 3006)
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

**For Local pnpm dev (`apps/psyomat/frontend/.env.development`):**
```bash
NEXT_PUBLIC_API_HOST=localhost:4006
```

### How Environment Variables Work

#### Local `pnpm dev` (outside Docker)
```bash
pnpm dev
# → Next.js reads apps/psyomat/frontend/.env.development
# → NEXT_PUBLIC_API_HOST=localhost:4006
```

#### Docker Runtime (docker-compose)
```bash
export NEXT_PUBLIC_API_HOST=localhost:4006 # or your API host
docker-compose -f docker-compose.local.yml up --build psyomat-frontend
# → Docker Compose reads NEXT_PUBLIC_API_HOST from host environment (or .env.development if exported)
# → Build creates bundle with placeholder: _API_URL_KEYWORD_
# → At container startup, entrypoint.sh replaces keyword with NEXT_PUBLIC_API_HOST
```

### Setup for New Developers

1. **Frontend `.env.development` already committed**

2. **Optional - Create local overrides:**
   ```bash
   cp apps/psyomat/frontend/.env.example apps/psyomat/frontend/.env
   ```

3. **Start Docker or local dev:**
   ```bash
   # Docker
   export NEXT_PUBLIC_API_HOST=localhost:4006
   docker-compose -f docker-compose.local.yml up --build psyomat-frontend
   
   # OR local dev
   pnpm dev
   ```

### Production
In production/K8s, `NEXT_PUBLIC_API_HOST` is injected from **1Password Vault** as an environment variable. The container entrypoint performs a find-and-replace on the built JavaScript files, swapping `_API_URL_KEYWORD_` with the actual API host. This allows you to reuse the same image across staging and production without rebuilding.

> **Important:** the container exits with an error if `NEXT_PUBLIC_API_HOST` is not provided at runtime.

## 🔍 Common Issues

1. **Port conflicts**: App runs on port 3006 by default
2. **Redux issues**: Check store configuration
3. **Chart.js errors**: Verify chart component setup
4. **TypeScript errors**: Check `tsconfig.json` configuration
5. **Environment variables**: Ensure `.env.development` exists with required variables

## 📊 Performance

- **Turbo mode**: Enabled for faster builds
- **Image Optimization**: Next.js built-in
- **Code Splitting**: Automatic with Next.js
- **Redux Persist**: State persistence

## 🐳 Docker

```bash
docker build -t psyomat-frontend .
docker run -p 3006:3006 psyomat-frontend
```

## 🔗 Related

- [Psyomat Backend](../backend) - Backend API
- [UI MUI Package](../../packages/ui-mui) - Material-UI components
- [Main Repository](../../../) - Overall docs
