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

Express.js backend API for DIA (Diagnostic and Assessment) application. Part of the Systemica ecosystem with MongoDB integration and advanced PDF processing capabilities.

## 🏗️ Tech Stack

- **Express.js** + **TypeScript** + **Node.js**
- **MongoDB** + **Mongoose** for database with encryption
- **JWT** for authentication
- **Zod** for validation
- **Winston** for logging
- **pdf-lib** for PDF manipulation
- **Nodemailer** for email
- **Vitest** for testing

## 🔧 Key Features

- **RESTful API**: Express.js with TypeScript
- **Database**: MongoDB with Mongoose ODM and encryption
- **Authentication**: JWT-based auth system
- **Validation**: Zod schema validation with OpenAPI support
- **PDF Processing**: pdf-lib for document generation and manipulation
- **Email System**: Nodemailer integration with HTML templates
- **Rate Limiting**: Express rate limiter
- **Logging**: Winston logger via @repo/shared
- **Testing**: Comprehensive test suite with Vitest
- **File Management**: Document upload and archiving with archiver

## 📁 Project Structure

```
api/
├── controllers/          # Request handlers
│   ├── apiController.ts
│   ├── authController.ts
│   └── documentController.ts
├── middleware/          # Custom middleware
│   ├── auth.ts
│   └── validation.ts
├── models/              # Mongoose models
│   ├── documentModel.ts
│   ├── downloadModel.ts
│   └── userModel.ts
├── routes/              # API route definitions
│   └── index.ts
└── schemas/             # Zod validation schemas
    └── auth.schema.ts

__tests__/               # Test suites
├── config/             # Config tests
├── controllers/        # Controller tests
├── database/           # Database connection tests
├── helpers/            # Helper function tests
├── middleware/         # Middleware tests
├── models/             # Model tests
└── setup.ts            # Test setup and configuration

config/                  # Configuration files
└── systemicaConfig.ts  # Systemica-specific config

helpers/                 # Helper functions
└── documentHelper.ts   # Document processing utilities

templates/               # Template files
├── email/              # Email templates
│   ├── components/     # Reusable email components
│   └── contents/       # Email content templates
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
- MongoDB instance

### Environment Setup
Create `.env.development` and `.env.test` files (see `.env.example` for template):

**Required Variables:**
- `DB_URL` - MongoDB connection string (e.g., `mongodb://dia-mongodb:27017/dia`)
- `TOKEN_KEY` - Secret for JWT token generation
- `ENCRYPTION_KEY` - Key for mongoose-encryption
- `SIGNING_KEY` - Signing key for encryption
- `ALLOW_ORIGINS` - JSON array of allowed CORS origins (e.g., `["http://localhost:3001"]`)
- `FRONTEND_URL` - Frontend URL for emails/redirects
- `NUM_OF_DAYS_TO_DELETE_FILE` - Days to keep generated PDFs (default: 30)

**Email Configuration:**
- `EMAIL_FROM` - From address for emails
- `EMAIL_HOST` - SMTP server host
- `EMAIL_PORT` - SMTP server port
- `EMAIL_USER` - SMTP username
- `EMAIL_PASSWORD` - SMTP password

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
pnpm test:config      # Test config only
pnpm test:controllers # Test controllers only
pnpm test:middleware  # Test middleware only
pnpm test:models      # Test models only
pnpm test:database    # Test database connection
pnpm test:helpers     # Test helper functions
```

## 🧪 Testing

Comprehensive test suite using Vitest:
- **Config Tests**: Environment and configuration validation
- **Controller Tests**: API endpoint testing with supertest
- **Database Tests**: MongoDB connection and operations
- **Helper Tests**: Document processing utilities
- **Middleware Tests**: Auth and validation middleware
- **Model Tests**: Mongoose model validation

Test Coverage Targets: 70% (branches, functions, lines, statements)

## 🔍 Common Issues

1. **Database connection**: Ensure MongoDB is running and `DB_URL` is set correctly
2. **Environment variables**: Check `.env.development` or `.env.test` files (use `.env.example` as template)
3. **Port conflicts**: App runs on port 4000 by default
4. **TypeScript errors**: Run `pnpm check-types` to verify
5. **Test failures**: Tests run sequentially with proper cleanup between runs
6. **Missing encryption keys**: Generate `ENCRYPTION_KEY` and `SIGNING_KEY` for mongoose-encryption

## 📊 Performance & Security

- **Rate Limiting**: Built-in API rate limiting via @repo/shared
- **CORS**: Configurable CORS with origin whitelist
- **Error Handling**: Global error handlers
- **Logging**: Structured logging with Winston
- **Data Encryption**: Mongoose encryption for sensitive data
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