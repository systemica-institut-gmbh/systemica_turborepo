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
- `.env.development` – Development defaults (committed)
- `.env.example` – Template for new environments
- `.env` – Optional local overrides (gitignored)

### Key Variables

**For local dev (`.env.development`) - optional unless you're actively verifying with Google Search Console:**
```bash
NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE=your-google-verification-code-here
```

### How Environment Variables Work

#### Local `pnpm dev`
```bash
pnpm dev
# → Next.js reads .env.development (uses placeholder when unset)
# → NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE=...
```

#### Docker Runtime (docker-compose)
```bash
export NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE=your-google-verification-code-here
docker-compose -f docker-compose.local.yml up --build sysbehave
# → Committed .env.development loads defaults (overridden by exported value)
# → Build output includes placeholder: _GOOGLE_VERIFICATION_KEYWORD_
# → entrypoint.sh replaces keyword with NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE at startup (or strips placeholder if unset)
```

### Production
In production/K8s, `NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE` is injected from **1Password Vault** as an environment variable. The container entrypoint performs a find-and-replace on the built JavaScript files, swapping `_GOOGLE_VERIFICATION_KEYWORD_` with the actual verification code. This lets the same image run across environments without rebuilding.

> **Important:** The variable is only required in production where Google verification must succeed. For staging/preview builds the app now runs without it and the verification meta tag is simply omitted.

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
