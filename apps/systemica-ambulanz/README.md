# Systemica Ambulanz Website

## 🎯 Quick Start

```bash
# Install dependencies
pnpm install

# Build systemica-components (if needed)
cd packages/systemica-components && pnpm build && cd ../..

# Start development server
pnpm run dev:systemica-ambulanz
```

**Access**: http://localhost:3000

## 📋 What This Is

Next.js website for Systemica Ambulanz (Systemic Ambulance) services. Part of the Systemica ecosystem with shared components integration.

## 🏗️ Tech Stack

- **Next.js 15** + **React 19** + **TypeScript**
- **Tailwind CSS** + **Material-UI** for styling
- **Systemica Components** (shared component library)
- **Framer Motion** for animations

## 🔧 Key Features

- **Systemica Components Integration**: Local API route serving components
- **Responsive Design**: Mobile-first approach
- **TypeScript**: Full type safety
- **Docker Support**: Production-ready containerization

## 📁 Quick Structure

```
app/
├── (Ambulanz)/              # Ambulance pages
├── (Psychotherapie)/        # Psychotherapy pages
├── (Standorte)/             # Location pages
├── api/systemica-components/ # Component serving API
└── globals.css              # Global styles + component imports

components/
├── header/                  # Header components
├── footer/                  # Footer components
└── custom/                  # Custom components
```

## 🔗 Systemica Components

This app uses a custom API route to serve Systemica components locally:

```typescript
// API route: /api/systemica-components/[...path]/route.ts
// Serves files from: packages/systemica-components/dist/
```

**Key URLs**:
- `/systemica-components/components/components.esm.js` - Main component JS
- `/systemica-components/components/components.css` - Component styles
- `/systemica-components/global/global.css` - Global styles

## 🚀 Development

### Prerequisites
- Node.js ^20+ (or v22.1.0+)
- pnpm 9.0.0+

### Commands
```bash
pnpm dev              # Start dev server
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
# Email Configuration
EMAIL_HOST=stalwart.rrfo.de
EMAIL_PORT=465
EMAIL_USER=email-configuration@psyomat.de
EMAIL_PASSWORD=your-email-password
EMAIL_FROM=Systemica Ambulanz <email-configuration@psyomat.de>
```

Per-form routing is configured inside `utils/lib.ts` via `submissionEmailMap`, mirroring the Institut app. Update that map when a form should deliver to a different inbox.

### Local Development
When running `pnpm dev`, Next.js automatically loads `.env.development`.

### Docker Development
`docker-compose.local.yml` loads everything from `.env.development` via `env_file`, matching our K8s ConfigMap:
```yaml
env_file:
  - apps/systemica-ambulanz/.env.development
```

## 🔍 Common Issues

1. **Components not loading**: Ensure `packages/systemica-components` is built
2. **404 errors**: Check if files exist in `packages/systemica-components/dist/`
3. **TypeScript errors**: Check `declarations.d.ts` for missing types
4. **Environment variables**: Ensure `.env.development` exists with required email configuration

## 📊 Performance

- **Image Optimization**: Sharp integration
- **Code Splitting**: Automatic with Next.js
- **Caching**: Built-in Next.js caching
- **Bundle Analysis**: Available for optimization

## 🐳 Docker

```bash
docker build -t systemica-ambulanz .
docker run -p 3000:3000 systemica-ambulanz
```

## 🔗 Related

- [Systemica Components](../packages/systemica-components) - Shared components
- [Systemica Institut](../systemica-institut) - Institute website
- [Main Repository](../../) - Overall docs
