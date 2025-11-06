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
- **App `.env`** - For local `pnpm dev` only (gitignored)
- **App `.env.example`** - App-specific template (committed)

### Required Variables

**For Docker (root `/.env`):**
```bash
PSYOMAT_API_HOST=localhost:4006
```

**For Local pnpm dev (`apps/psyomat/frontend/.env`):**
```bash
NEXT_PUBLIC_API_HOST=localhost:4006
```

### How Environment Variables Work

#### Local `pnpm dev` (outside Docker)
```bash
pnpm dev
# → Next.js reads apps/psyomat/frontend/.env
# → NEXT_PUBLIC_API_HOST=localhost:4006
```

#### Docker Build (docker-compose)
```bash
docker-compose -f docker-compose.local.yml up --build psyomat-frontend
# → Docker Compose reads root /.env
# → Passes PSYOMAT_API_HOST as build arg: NEXT_PUBLIC_API_HOST=${PSYOMAT_API_HOST}
# → Next.js embeds NEXT_PUBLIC_API_HOST at build time
```

### Setup for New Developers

1. **Copy root environment template:**
   ```bash
   cp .env.example .env
   # Edit /.env if needed (already has correct values)
   ```

2. **For local pnpm dev (optional):**
   ```bash
   cp apps/psyomat/frontend/.env.example apps/psyomat/frontend/.env
   ```

3. **Start Docker or local dev:**
   ```bash
   # Docker
   docker-compose -f docker-compose.local.yml up --build psyomat-frontend
   
   # OR local dev
   pnpm dev
   ```

### Production
In production/K8s, variables are injected from **1Password Vault**:
- `PSYOMAT_API_HOST` is provided as environment variable
- Passed to Docker build as `${PSYOMAT_API_HOST}`
- No `.env` files are used or copied into images

**Important**: `NEXT_PUBLIC_` variables are embedded at **build time**, not runtime. You must rebuild after changing environment variables.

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
