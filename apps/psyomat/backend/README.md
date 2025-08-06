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

Express.js backend API for Psyomat application. Part of the Systemica ecosystem with MongoDB integration, Swagger documentation, and advanced features.

## 🏗️ Tech Stack

- **Express.js** + **TypeScript** + **Node.js**
- **MongoDB** + **Mongoose** for database
- **JWT** for authentication
- **Zod** for validation
- **Winston** for logging
- **Swagger** for API documentation

## 🔧 Key Features

- **RESTful API**: Express.js with TypeScript
- **Database**: MongoDB with Mongoose ODM
- **API Documentation**: Swagger/OpenAPI integration
- **Authentication**: JWT-based auth system
- **Validation**: Zod schema validation
- **File Processing**: Multer for file uploads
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
swagger/                  # Swagger documentation
utils/                    # Utility functions
templates/                # Email/PDF templates
```

## 🚀 Development

### Prerequisites
- Node.js ^20+ (or v22.1.0+)
- pnpm 9.0.0+
- MongoDB instance

### Commands
```bash
pnpm dev              # Start dev server (port 4006)
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm check-types      # TypeScript check
```

## 🔍 Common Issues

1. **Database connection**: Ensure MongoDB is running
2. **Environment variables**: Check `.env` files
3. **Port conflicts**: App runs on port 4006 by default
4. **Swagger docs**: Access at `/api-docs` endpoint

## 📊 Performance

- **Rate Limiting**: Built-in API rate limiting
- **CORS**: Configurable CORS settings
- **Error Handling**: Global error handlers
- **Logging**: Structured logging with Winston
- **API Docs**: Swagger UI integration

## 🐳 Docker

```bash
docker build -t psyomat-backend .
docker run -p 4006:4006 psyomat-backend
```

## 🔗 Related

- [Psyomat Frontend](../frontend) - Frontend application
- [Blueprint Shared](../../../blueprint/shared) - Shared utilities
- [Main Repository](../../../) - Overall docs 