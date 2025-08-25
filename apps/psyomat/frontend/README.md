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

## 🔍 Common Issues

1. **Port conflicts**: App runs on port 3006 by default
2. **Redux issues**: Check store configuration
3. **Chart.js errors**: Verify chart component setup
4. **TypeScript errors**: Check `tsconfig.json` configuration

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
