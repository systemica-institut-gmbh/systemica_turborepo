# SysBehave Website

## 🎯 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev:sysbehave
```

**Access**: http://localhost:3007

## 📋 What This Is

Next.js website for SysBehave services. Part of the Systemica ecosystem showcasing systemic therapy and counseling services.

## 🏗️ Tech Stack

- **Next.js 15** + **React 19** + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animations

## 🔧 Key Features

- **Responsive Design**: Mobile-first approach
- **TypeScript**: Full type safety
- **Docker Support**: Production-ready containerization
- **Google Verification**: SEO optimization

## 📁 Quick Structure

```
src/
├── app/
│   ├── (core)/            # Core pages (home, about, cost)
│   ├── (services)/        # Service pages (therapy, counseling, etc.)
│   └── (info)/            # Info pages (contact, imprint)
├── components/            # React components
└── styles/                # Global styles
```

## 🚀 Development

### Prerequisites
- Node.js ^20+ (or v22.1.0+)
- pnpm 9.0.0+

### Commands
```bash
pnpm dev              # Start dev server (port 3007)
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
# Google Verification Code
NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE=your-google-verification-code-here
```

### Local Development
When running `pnpm dev`, Next.js automatically loads `.env.development`.

### Docker Development
`docker-compose.local.yml` loads environment variables from `.env.development`:
```yaml
env_file:
  - apps/sysbehave/.env.development
environment:
  - NODE_ENV=development  # Set by docker-compose
```

**Note**: `NODE_ENV` is set by docker-compose/Kubernetes, NOT in `.env` files.

## 🔍 Common Issues

1. **Port conflicts**: App runs on port 3007 by default
2. **TypeScript errors**: Check `tsconfig.json` configuration
3. **Environment variables**: Ensure `.env.development` exists with Google verification code

## 📊 Performance

- **Image Optimization**: Next.js built-in
- **Code Splitting**: Automatic with Next.js
- **Caching**: Built-in Next.js caching

## 🐳 Docker

```bash
docker build -t sysbehave .
docker run -p 3007:3007 sysbehave
```

## 🔗 Related

- [Systemica Institut](../systemica-institut) - Institute website
- [Systemica Ambulanz](../systemica-ambulanz) - Ambulance website
- [Main Repository](../../) - Overall docs
