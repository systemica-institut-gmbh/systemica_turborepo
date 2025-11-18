# DIA Backend

## 🎯 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

**Access**: http://localhost:4000

## 📋 What This Is

Express.js backend API for DIA (Diagnostic and Assessment) application. Part of the Systemica ecosystem with PDF processing capabilities.

## 🏗️ Tech Stack

- **Express.js** + **TypeScript** + **Node.js**
- **Winston** for logging
- **pdf-lib** for PDF manipulation
- **Vitest** for testing

## 🔧 Key Features

- **RESTful API**: Express.js with TypeScript
- **PDF Processing**: pdf-lib for document generation and manipulation
- **Rate Limiting**: Express rate limiter
- **Logging**: Winston logger via @repo/shared
- **Testing**: Comprehensive test suite with Vitest

## 📁 Project Structure

```
api/
├── controllers/          # Request handlers
│   └── documentController.ts
├── routes/              # API route definitions
│   └── index.ts

__tests__/               # Test suites
├── controllers/        # Controller tests
├── helpers/            # Helper function tests
└── setup.ts            # Test setup and configuration

config/                  # Configuration files
└── systemicaConfig.ts  # Systemica-specific config

helpers/                 # Helper functions
└── documentHelper.ts   # Document processing utilities

templates/               # Template files
└── pdf/                # PDF templates
    ├── components/     # Reusable PDF components
    └── contents/       # PDF document templates

types/                   # TypeScript type definitions
└── steps.ts

public/                  # Static files and generated PDFs
└── pdfs/               # Generated PDF documents
```

## 🚀 Development

### Prerequisites
- Node.js ^20+ (or v22.1.0+)
- pnpm 9.0.0+

### Environment Setup
Create `.env.development` and `.env.test` files (see `.env.example` for template):

**Required Variables:**
- `PORT` - Server port (default: 4001)
- `ALLOW_ORIGINS` - JSON array of allowed CORS origins (e.g., `["http://localhost:3001"]`)

### Commands
```bash
pnpm dev              # Start dev server (port 4000)
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm check-types      # TypeScript check

# Testing
pnpm test             # Run all tests sequentially
pnpm test:watch       # Watch mode
pnpm test:coverage    # Generate coverage report
pnpm test:ui          # Open Vitest UI
pnpm test:controllers # Test controllers only
pnpm test:helpers     # Test helper functions
```

## 🧪 Testing

Comprehensive test suite using Vitest:
- **Controller Tests**: API endpoint testing
- **Helper Tests**: Document processing utilities

Test Coverage Targets: 70% (branches, functions, lines, statements)

## 🔍 Common Issues

1. **Environment variables**: Check `.env.development` or `.env.test` files (use `.env.example` as template)
2. **Port conflicts**: App runs on port 4001 by default
3. **TypeScript errors**: Run `pnpm check-types` to verify
4. **Test failures**: Tests run sequentially with proper cleanup between runs

## 📊 Performance & Security

- **Rate Limiting**: Built-in API rate limiting via @repo/shared
- **CORS**: Configurable CORS with origin whitelist
- **Error Handling**: Global error handlers
- **Logging**: Structured logging with Winston
- **Request Size**: 10MB limit for JSON and URL-encoded data

## 🐳 Docker

```bash
docker build -t dia-backend .
docker run -p 4000:4000 dia-backend
```

## 🔗 Related

- [DIA Frontend](../frontend) - Frontend application
- [Shared Package](../../../packages/shared) - Shared utilities, logger, and middleware
- [Main Repository](../../../) - Turborepo root 