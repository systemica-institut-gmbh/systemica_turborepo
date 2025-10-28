# Rotter Kollegen

## 🎯 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

**Access**: http://localhost:3000

## 📋 What This Is

Next.js website for Rotter Kollegen. Part of the Systemica ecosystem with Shadcn UI components integration.

## 🏗️ Tech Stack

- **Next.js 15** + **React 19** + **TypeScript**
- **Shadcn UI** + **Radix UI** for components
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons

## 🔧 Key Features

- **Modern UI**: Shadcn UI + Radix UI components
- **Animations**: Framer Motion integration
- **Icons**: Lucide React + React Icons
- **TypeScript**: Full type safety
- **Responsive Design**: Mobile-first approach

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

### Environment Setup

1. **Copy the example environment file**:
   ```bash
   cp .env.example .env
   ```

2. **Configure environment variables**:
   - Open `.env` and update values as needed
   - **IMPORTANT**: Never commit `.env` file to git (already in .gitignore)
   - For production, set environment variables in your deployment platform

3. **Environment variables are loaded at runtime** (not build-time):
   - Server-side: Variables read from `process.env` at request time
   - Client-side: Variables exposed via `/env` endpoint (loaded before app initialization)
   - This allows the same Docker image to be promoted from staging to production

### Commands
```bash
pnpm dev              # Start dev server (port 3000)
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm clean            # Clean build artifacts
```

## 🔍 Common Issues

1. **Port conflicts**: App runs on port 3000 by default
2. **Shadcn UI issues**: Check @ui-shadcn package integration
3. **TypeScript errors**: Check `tsconfig.json` configuration

## 📊 Performance

- **Turbo mode**: Enabled for faster builds
- **Image Optimization**: Next.js built-in
- **Code Splitting**: Automatic with Next.js

## 🐳 Docker

```bash
docker build -t rotter-kollegen .
docker run -p 3000:3000 rotter-kollegen
```

## 🔗 Related

- [UI Shadcn Package](../../packages/ui-shadcn) - Shadcn UI components
- [UI Shadcnblocks Package](../../packages/ui-shadcnblocks) - Block components
- [Main Repository](../../) - Overall docs

<!-- update -->
