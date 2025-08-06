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

## 🔍 Common Issues

1. **Port conflicts**: App runs on port 3003 by default
2. **Material-UI issues**: Check @ui-mui package integration
3. **TypeScript errors**: Check `tsconfig.json` configuration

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
