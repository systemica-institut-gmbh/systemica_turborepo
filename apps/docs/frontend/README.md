This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/create-next-app).

## Environment Setup

This project uses environment-specific configuration files:

- **`.env.development`** - Development/Staging environment
- **`.env`** - Production environment
- **`.env.example`** - Template file

### For Development

The `.env.development` file is already configured and will be used automatically when `NODE_ENV=development`.

### For Production

Create a `.env` file on your production server based on `.env.example`:

```bash
cp .env.example .env
# Edit .env with your production values
```

### Environment Loading Priority

When running from turborepo root with `pnpm run dev`, Next.js loads environment files from the frontend directory in this order:

1. **`.env.development`** (when NODE*ENV=development) ✅ \_Currently loaded*
2. **`.env.local`** (if exists, highest priority, git-ignored)
3. **`.env`** (fallback for production)

**Current Status:**

- ✅ `.env.development` - Active for development
- ✅ `.env.example` - Template file
- ❌ `.env` - Will be created on production server

### Available Environment Variables

- `NEXT_PUBLIC_API_HOST` - Backend API host (default: localhost:4000)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
