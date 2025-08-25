# Docs Backend

## 🎯 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

**Access**: http://localhost:4000

## 📋 What This Is

Express.js backend API for documentation site. Part of the Systemica ecosystem with MongoDB integration and file processing.

## 🏗️ Tech Stack

- **Express.js** + **TypeScript** + **Node.js**
- **MongoDB** + **Mongoose** for database
- **JWT** for authentication
- **Zod** for validation
- **Winston** for logging
- **Puppeteer** for PDF generation

## 🔧 Key Features

- **RESTful API**: Express.js with TypeScript
- **Database**: MongoDB with Mongoose ODM
- **File Processing**: PDF and file upload handling
- **Validation**: Zod schema validation
- **QR Code Generation**: QR code support
- **Email**: Nodemailer integration
- **Rate Limiting**: Express rate limiter
- **Logging**: Winston logger

## 📁 Quick Structure

```
api/
├── controllers/           # Request handlers
├── routes/               # API routes
├── schemas/              # Zod validation schemas
└── services/             # Business logic

config/                   # Configuration files
utils/                    # Utility functions
templates/                # Email/PDF templates
public/                   # Static files
```

## 🚀 Development

### Prerequisites
- Node.js ^20+ (or v22.1.0+)
- pnpm 9.0.0+
- MongoDB instance

### Commands
```bash
pnpm dev              # Start dev server (port 4000)
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm check-types      # TypeScript check
```

## 🔍 Common Issues

1. **Database connection**: Ensure MongoDB is running
2. **Environment variables**: Check `.env` files
3. **Port conflicts**: App runs on port 4000 by default
4. **File uploads**: Check Multer configuration

## 📊 Performance

- **Rate Limiting**: Built-in API rate limiting
- **CORS**: Configurable CORS settings
- **Error Handling**: Global error handlers
- **Logging**: Structured logging with Winston

## 🐳 Docker

```bash
docker build -t docs-backend .
docker run -p 4000:4000 docs-backend
```

## 🔗 Related

- [Docs Frontend](../frontend) - Frontend application
- [Blueprint Shared](../../../blueprint/shared) - Shared utilities
- [Main Repository](../../../) - Overall docs 