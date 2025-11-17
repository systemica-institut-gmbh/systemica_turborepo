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

Express.js backend API for documentation and certification management. Part of the Systemica ecosystem with MongoDB integration, document generation, approval workflows, and comprehensive PDF processing.

## 🏗️ Tech Stack

- **Express.js** + **TypeScript** + **Node.js**
- **MongoDB** + **Mongoose** for database with encryption
- **JWT** for authentication
- **Zod** for validation
- **Winston** for logging
- **Puppeteer** for PDF generation
- **QR Code** for certificate verification
- **Nodemailer** for email
- **Multer** for file uploads
- **Vitest** for testing

## 🔧 Key Features

- **RESTful API**: Express.js with TypeScript
- **Database**: MongoDB with Mongoose ODM and encryption
- **Document Generation**: Multiple certificate types and forms
- **Approval Workflow**: Document approval and rejection system
- **File Processing**: PDF generation and file upload handling
- **Validation**: Zod schema validation with OpenAPI support
- **QR Code Generation**: Certificate verification via QR codes
- **Email System**: Nodemailer integration with HTML templates
- **Rate Limiting**: Express rate limiter via @repo/shared
- **Logging**: Winston logger
- **Testing**: Comprehensive test suite with Vitest

## 📁 Project Structure

```
api/
├── controllers/          # Request handlers
│   ├── approveController.ts
│   ├── documentController.ts
│   ├── fileController.ts
│   └── rejectController.ts
├── models/              # Mongoose models
│   ├── approvalModel.ts
│   ├── cancellationFeeModel.ts
│   ├── expenseReimbursementModel.ts
│   └── travelExpenseModel.ts
├── routes/              # API route definitions
│   └── index.ts
└── services/            # Document generation services
    ├── additionalQualification.ts
    ├── approveService.ts
    ├── cancellationFeeInvoice.ts
    ├── completionCertificate.ts
    ├── continuingEducationCertificate.ts
    ├── examCasesCertificate.ts
    ├── excessFreePoint.ts
    ├── expenseReimbursement.ts
    ├── individualCertificate.ts
    ├── individualParticipationCertificate.ts
    ├── intermediateExamCertificate.ts
    ├── outPatientIntro.ts
    ├── rejectService.ts
    ├── selfDeclaration.ts
    ├── trainingCertificate.ts
    └── travelExpense.ts

__tests__/               # Test suites
├── config/             # Config tests
├── controllers/        # Controller tests
└── models/             # Model tests

config/                  # Configuration files
└── systemicaConfig.ts  # Systemica-specific config

utils/                   # Utility functions
└── multerSetup.ts      # File upload configuration

templates/               # Template files
├── email/              # Email templates
└── pdf/                # PDF document templates

public/                  # Static files and generated documents
```

## 🚀 Development

### Prerequisites
- Node.js ^20+ (or v22.1.0+)
- pnpm 9.0.0+
- MongoDB instance

### Environment Setup
Create `.env.development` and `.env.test` files (see `.env.example` for template):

**Required Variables:**
- `DB_URL` - MongoDB connection string (e.g., `mongodb://docs-mongodb:27017/docs`)
- `TOKEN_KEY` - Secret for JWT token generation
- `ENCRYPTION_KEY` - Key for mongoose-encryption
- `SIGNING_KEY` - Signing key for encryption
- `ALLOW_ORIGINS` - JSON array of allowed CORS origins (e.g., `["http://localhost:3003"]`)
- `FRONTEND_URL` - Frontend URL for emails/redirects
- `DEFAULT_PASSWORD` - Password checked by the `/api/login` endpoint used by the frontend portal
- `VAT` - VAT rate (e.g., 19)

**Fee Configuration:**
- `PROBATORIK_GESAMTBETRAG` - Total amount for probation
- `THERAPIE_GESAMTBETRAG` - Total amount for therapy
- `PROBATORIK_UMSATZSTEUERBETRAG` - VAT amount for probation
- `THERAPIE_UMSATZSTEUERBETRAG` - VAT amount for therapy
- `PROBATORIK_AUSFALLHONORAR` - Cancellation fee for probation
- `THERAPIE_AUSFALLHONORAR` - Cancellation fee for therapy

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
pnpm test:models      # Test models only
pnpm test:controllers # Test controllers only
```

## 🧪 Testing

Comprehensive test suite using Vitest:
- **Config Tests**: Environment and configuration validation
- **Controller Tests**: API endpoint testing with supertest
- **Model Tests**: Mongoose model validation

## 📄 Document Types

The backend generates various certificates and documents:

### Certificates
- Completion certificates
- Training certificates
- Continuing education certificates
- Exam cases certificates
- Intermediate exam certificates
- Individual certificates
- Individual participation certificates
- Additional qualification certificates

### Financial Documents
- Cancellation fee invoices
- Expense reimbursement forms
- Travel expense forms
- Excess free point documents

### Forms
- Self declaration forms
- Outpatient introduction forms

## 🔍 Common Issues

1. **Database connection**: Ensure MongoDB is running and `DB_URL` is set correctly
2. **Environment variables**: Check `.env.development` or `.env.test` files (use `.env.example` as template)
3. **Port conflicts**: App runs on port 4000 by default
4. **File uploads**: Check Multer configuration and storage paths
5. **PDF generation**: Ensure Puppeteer dependencies are installed
6. **Missing fee configuration**: Set all `PROBATORIK_*` and `THERAPIE_*` variables

## 📊 Performance & Security

- **Rate Limiting**: Built-in API rate limiting via @repo/shared
- **CORS**: Configurable CORS with origin whitelist
- **Error Handling**: Global error handlers
- **Logging**: Structured logging with Winston
- **Data Encryption**: Mongoose encryption for sensitive data
- **Request Size**: 10MB limit for JSON and URL-encoded data
- **File Upload**: Multer with configurable storage paths

## 🐳 Docker

```bash
docker build -t docs-backend .
docker run -p 4000:4000 docs-backend
```

## 🔗 Related

- [Docs Frontend](../frontend) - Frontend application
- [Shared Package](../../../packages/shared) - Shared utilities, logger, and middleware
- [Main Repository](../../../) - Turborepo root 