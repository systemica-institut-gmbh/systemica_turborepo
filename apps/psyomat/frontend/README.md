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
- `.env.development` - Development environment (loaded automatically by Next.js and docker-compose)
- `.env.example` - Template showing required variables
- `.env` - Local overrides (gitignored, optional)

### Required Variables
```bash
# API Configuration
NEXT_PUBLIC_API_HOST=localhost:4006
```

### Local Development
When running `pnpm dev`, Next.js automatically loads `.env.development`.

### Docker Development
`docker-compose.local.yml` loads environment variables from `.env.development`:
```yaml
env_file:
  - apps/psyomat/frontend/.env.development
environment:
  - NODE_ENV=development  # Set by docker-compose
```

**Note**: `NODE_ENV` is set by docker-compose/Kubernetes, NOT in `.env` files.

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
