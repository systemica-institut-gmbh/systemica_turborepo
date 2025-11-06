# DIA Frontend

## 🎯 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

**Access**: http://localhost:3001

## 📋 What This Is

Next.js frontend for DIA application. Part of the Systemica ecosystem with Material-UI components integration.

## 🏗️ Tech Stack

- **Next.js 15** + **React 19** + **TypeScript**
- **Material-UI** + **Emotion** for styling
- **Tailwind CSS** for utilities
- **React Hook Form** for forms
- **Axios** for API calls

## 🔧 Key Features

- **Material-UI Integration**: Uses @ui-mui workspace package
- **Form Handling**: React Hook Form integration
- **Date Management**: Date-fns and Day.js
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
pnpm dev              # Start dev server (port 3001)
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
DIA_API_HOST=localhost:4001
```

**For Local pnpm dev (`apps/dia/frontend/.env`):**
```bash
NEXT_PUBLIC_API_HOST=localhost:4001
```

### How Environment Variables Work

#### Local `pnpm dev` (outside Docker)
```bash
pnpm dev
# → Next.js reads apps/dia/frontend/.env
# → NEXT_PUBLIC_API_HOST=localhost:4001
```

#### Docker Build (docker-compose)
```bash
docker-compose -f docker-compose.local.yml up --build dia-frontend
# → Docker Compose reads root /.env
# → Passes DIA_API_HOST as build arg: NEXT_PUBLIC_API_HOST=${DIA_API_HOST}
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
   cp apps/dia/frontend/.env.example apps/dia/frontend/.env
   ```

3. **Start Docker or local dev:**
   ```bash
   # Docker
   docker-compose -f docker-compose.local.yml up --build dia-frontend
   
   # OR local dev
   pnpm dev
   ```

### Production
In production/K8s, variables are injected from **1Password Vault**:
- `DIA_API_HOST` is provided as environment variable
- Passed to Docker build as `${DIA_API_HOST}`
- No `.env` files are used or copied into images

**Important**: `NEXT_PUBLIC_` variables are embedded at **build time**, not runtime. You must rebuild after changing environment variables.

## 🔍 Common Issues

1. **Port conflicts**: App runs on port 3001 by default
2. **Material-UI issues**: Check @ui-mui package integration
3. **TypeScript errors**: Check `tsconfig.json` configuration
4. **Environment variables**: Ensure `.env.development` exists with required variables

## 📊 Performance

- **Turbo mode**: Enabled for faster builds
- **Image Optimization**: Next.js built-in
- **Code Splitting**: Automatic with Next.js

## 🐳 Docker

```bash
docker build -t dia-frontend .
docker run -p 3001:3001 dia-frontend
```

## 🔗 Related

- [DIA Backend](../backend) - Backend API
- [UI MUI Package](../../packages/ui-mui) - Material-UI components
- [Main Repository](../../../) - Overall docs
