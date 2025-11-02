# Psyomat Backend

## 🎯 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

**Access**: http://localhost:4006

## 📋 What This Is

Express.js backend API for Psyomat psychosomatic diagnostics application. Part of the Systemica ecosystem with MongoDB integration, Swagger API documentation, and advanced PDF processing.

## 🏗️ Tech Stack

- **Express.js** + **TypeScript** + **Node.js**
- **MongoDB** + **Mongoose** for database with encryption
- **JWT** for authentication
- **Zod** for validation
- **Winston** for logging
- **Swagger** for API documentation
- **Puppeteer** + **Playwright** for PDF generation
- **pdf-lib** for PDF manipulation
- **Nodemailer** for email
- **Vitest** for testing
- **Archiver** for file compression

## 🔧 Key Features

- **RESTful API**: Express.js with TypeScript
- **Database**: MongoDB with Mongoose ODM and encryption
- **API Documentation**: Swagger/OpenAPI integration with interactive UI
- **Authentication**: JWT-based auth system
- **Validation**: Zod schema validation
- **PDF Processing**: Multi-engine PDF generation (Puppeteer, Playwright)
- **File Handling**: Multer for file uploads with archiver for compression
- **Email System**: Nodemailer integration
- **Rate Limiting**: Express rate limiter via @repo/shared
- **Logging**: Winston logger
- **Testing**: Comprehensive test suite with Vitest

## 📁 Project Structure

```
api/
├── controllers/          # Request handlers
├── routes/              # API route definitions
├── schemas/             # Zod validation schemas
└── services/            # Business logic

__tests__/               # Test suites
├── config/             # Config tests
├── controllers/        # Controller tests
├── models/             # Model tests
└── utils/              # Utility tests

config/                  # Configuration files
└── psyomatConfig.ts    # Psyomat-specific config

swagger/                 # Swagger/OpenAPI documentation
├── config.ts           # Swagger configuration
├── index.ts            # Swagger setup
└── schemas.ts          # API schemas

utils/                   # Utility functions
templates/               # Template files
├── email/              # Email templates
└── pdf/                # PDF document templates

temp/                    # Temporary file storage
```

## 🚀 Development

### Prerequisites
- Node.js ^20+ (or v22.1.0+)
- pnpm 9.0.0+
- MongoDB instance

### Environment Setup
Create `.env.development` and `.env.test` files (see `.env.example` for template):

**Required Variables:**
- `DB_URL` - MongoDB connection string (e.g., `mongodb://psyomat-mongodb:27017/psyomat`)
- `ENCRYPTION_KEY` - Key for mongoose-encryption
- `SIGNING_KEY` - Signing key for encryption
- `ALLOW_ORIGINS` - JSON array of allowed CORS origins (flexible in development)
- `FRONTEND_URL` - Frontend URL for emails/redirects
- `STATIC_TOKEN` - Static token for API access

**Email Configuration:**
- `EMAIL_FROM` - From address for emails
- `EMAIL_HOST` - SMTP server host
- `EMAIL_PORT` - SMTP server port
- `EMAIL_USER` - SMTP username
- `EMAIL_PASSWORD` - SMTP password

### Commands
```bash
pnpm dev              # Start dev server (port 4006)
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
pnpm test:models      # Test models only
pnpm test:controllers # Test controllers only
pnpm test:utils       # Test utilities only
```

## 🧪 Testing

Comprehensive test suite using Vitest:
- **Config Tests**: Environment and configuration validation
- **Controller Tests**: API endpoint testing with supertest
- **Model Tests**: Mongoose model validation
- **Utils Tests**: Utility function testing

## 📚 API Documentation

Access the interactive Swagger UI documentation at `/api-docs` when the server is running:
- Interactive API explorer
- Request/response schemas
- Try-it-out functionality
- OpenAPI 3.0 specification

## 🔍 Common Issues

1. **Database connection**: Ensure MongoDB is running and `DB_URL` is set correctly
2. **Environment variables**: Check `.env.development` or `.env.test` files (use `.env.example` as template)
3. **Port conflicts**: App runs on port 4006 by default
4. **Swagger docs**: Access at `http://localhost:4006/api-docs` endpoint
5. **PDF generation**: Ensure Puppeteer/Playwright dependencies are installed
6. **CORS in development**: All origins are allowed automatically in dev mode
7. **Static token**: Set `STATIC_TOKEN` for API access authentication

## 📊 Performance & Security

- **Rate Limiting**: Built-in API rate limiting via @repo/shared
- **CORS**: Configurable CORS with flexible development mode
- **Error Handling**: Global error handlers
- **Logging**: Structured logging with Winston
- **Data Encryption**: Mongoose encryption for sensitive data
- **Request Size**: 10MB limit for JSON and URL-encoded data
- **API Documentation**: Swagger UI for better developer experience

## 🐳 Docker

```bash
docker build -t psyomat-backend .
docker run -p 4006:4006 psyomat-backend
```

## 🔗 Related

- [Psyomat Frontend](../frontend) - Frontend application
- [Shared Package](../../../packages/shared) - Shared utilities, logger, and middleware
- [Main Repository](../../../) - Turborepo root 