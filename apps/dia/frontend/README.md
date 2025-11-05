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
- `.env.development` - Development environment (loaded automatically by Next.js and docker-compose)
- `.env.example` - Template showing required variables
- `.env` - Local overrides (gitignored, optional)

### Required Variables
```bash
# API Configuration
NEXT_PUBLIC_API_HOST=localhost:4001
```

### Local Development
When running `pnpm dev`, Next.js automatically loads `.env.development`.

### Docker Development
`docker-compose.local.yml` loads environment variables from `.env.development`:
```yaml
env_file:
  - apps/dia/frontend/.env.development
environment:
  - NODE_ENV=development  # Set by docker-compose
```

**Note**: `NODE_ENV` is set by docker-compose/Kubernetes, NOT in `.env` files.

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
