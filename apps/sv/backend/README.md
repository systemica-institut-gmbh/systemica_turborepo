# SV Backend

## 🎯 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

**Access**: http://localhost:4001

## 📋 What This Is

Express.js backend API for SV (Supervision) application. Part of the Systemica ecosystem with MongoDB integration and advanced file processing for supervision management, invoicing, and PDF generation.

## 🏗️ Tech Stack

- **Express.js** + **TypeScript** + **Node.js**
- **MongoDB** + **Mongoose** for database with encryption
- **JWT** for authentication
- **Zod** for validation
- **Winston** for logging
- **Puppeteer** + **Playwright** for PDF generation
- **pdf-lib** for PDF manipulation
- **Nodemailer** for email
- **Vitest** for testing
- **Archiver** for ZIP file creation

## 🔧 Key Features

- **RESTful API**: Express.js with TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based auth system with role management
- **Validation**: Zod schema validation
- **PDF Processing**: Puppeteer integration for invoice generation
- **Invoice Management**: Automated invoice generation and summary reports
- **Email Integration**: Nodemailer for sending invoices and notifications
- **Rate Limiting**: Express rate limiter
- **Logging**: Winston logger
- **Encryption**: Mongoose-encryption for sensitive data

## 📁 Quick Structure

```
api/
├── controllers/           # Request handlers
│   ├── authController.ts
│   ├── accountSettingsController.ts
│   ├── superviseeController.ts
│   ├── supervisionAppointmentController.ts
│   └── invoiceController.ts
├── routes/               # API routes
├── schemas/              # Zod validation schemas
├── services/             # Business logic
├── models/               # Mongoose models
└── middleware/           # Custom middleware

config/                   # Configuration files
utils/                    # Utility functions
templates/                # Email/PDF templates
__tests__/                # Test files
├── models/               # Model tests
├── controllers/          # Controller tests
├── integration/          # Integration tests
└── helpers/              # Test utilities
```

## 🚀 Development

### Prerequisites
- Node.js ^20+ (or v22.1.0+)
- pnpm 9.0.0+
- MongoDB instance

### Environment Setup
Create `.env.development` and `.env.test` files (see `.env.example` for template):

**Required Variables:**
- `DB_URL` - MongoDB connection string (e.g., `mongodb://sv-mongodb:27017/sv`)
- `TOKEN_KEY` - Secret for JWT token generation
- `ENCRYPTION_KEY` - Key for mongoose-encryption
- `SIGNING_KEY` - Signing key for encryption
- `ALLOW_ORIGINS` - JSON array of allowed CORS origins (e.g., `["http://localhost:3002"]`)
- `FRONTEND_URL` - Frontend URL for emails/redirects

**Admin Configuration:**
- `ADMIN_EMAIL` - Admin user email (for initialization)
- `ADMIN_PASSWORD` - Admin user password (for initialization)

**Email Configuration:**
- `EMAIL_FROM` - From address for emails
- `EMAIL_HOST` - SMTP server host
- `EMAIL_PORT` - SMTP server port
- `EMAIL_USER` - SMTP username
- `EMAIL_PASSWORD` - SMTP password

### Commands
```bash
pnpm dev              # Start dev server (port 4001)
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm check-types      # TypeScript check
```

### Testing
```bash
pnpm test             # Run all tests
pnpm test:watch       # Run tests in watch mode
pnpm test:coverage    # Generate coverage report
pnpm test:ui          # Open Vitest UI
pnpm test:models      # Run model tests only
pnpm test:controllers # Run controller tests only
pnpm test:integration # Run integration tests only
```

## 📊 API Endpoints

### Authentication
- `POST /api/register` - Register regular user
- `POST /api/login` - User login
- `POST /api/forgotPassword` - Initiate password reset
- `POST /api/changePassword` - Change password with token
- `POST /api/changeStatus/:id` - Change user status

### Account Settings
- `POST /api/account-settings` - Update account settings
- `GET /api/account-settings` - Get account settings
- `GET /api/account-settings/all` - Get all supervisors

### Supervisee Management
- `POST /api/supervisee` - Save supervisees (create/update/delete)
- `GET /api/supervisee` - Get all supervisees

### Supervision Appointments
- `POST /api/supervision-appointments` - Save appointments
- `GET /api/supervision-appointments` - Get non-invoiced appointments

### Invoice Management
- `POST /api/create-invoice` - Create invoices
- `GET /api/downloadZip/:id` - Download invoice ZIP
- `GET /api/getSummary` - Get invoice summaries
- `POST /api/updateInvoiceName` - Update summary name
- `POST /api/testRun` - Test invoice generation

## 🗄️ Database Models

### Supervisor
- User authentication and profile
- Pricing configuration (single/group sessions)
- Bank information
- Role management (admin/regular)

### Supervisee
- Client information
- Address details
- Cost bearer (Institut/Selbstzahler)

### SupervisionAppointment
- Session records
- Date and setting (Einzel/Gruppe)
- Invoice status tracking

### SupervisionAppointmentSummary
- Invoice summaries
- Appointment groupings

### SupervisionAppointmentHistory
- Historical invoice records
- Archived data

## 🧪 Testing

The test suite includes:

### Model Tests
- Schema validation
- Field requirements
- Data encryption
- Relationships
- Timestamps

### Controller Tests
- **Auth Controller**: Registration, login, password reset, status management
- **Account Settings Controller**: Profile updates, pricing, banking info
- **Supervisee Controller**: CRUD operations, data isolation
- **Supervision Appointment Controller**: Session tracking, invoice status
- **Invoice Controller**: Summary management, name updates

### Integration Tests
- Complete workflows from registration to invoice
- User authentication flow
- Supervisee management lifecycle
- Appointment tracking
- Invoice generation workflow
- Data isolation between supervisors

### Test Coverage
- ✅ All routes covered
- ✅ All controllers tested
- ✅ All models validated
- ✅ Integration workflows verified
- ✅ Error handling tested
- ✅ Authentication & authorization tested
- ✅ Data validation tested
- ✅ Edge cases covered

## 🔍 Common Issues

1. **Database connection**: Ensure MongoDB is running
2. **Environment variables**: Check `.env` files
3. **Port conflicts**: App runs on port 4001 by default
4. **TypeScript errors**: Check `tsconfig.json` configuration
5. **PDF generation**: Ensure Puppeteer is installed correctly
6. **Test failures**: Run `pnpm install` to ensure all test dependencies are installed

## 📊 Performance

- **Rate Limiting**: Built-in API rate limiting
- **CORS**: Configurable CORS settings
- **Error Handling**: Global error handlers
- **Logging**: Structured logging with Winston
- **Encryption**: Sensitive data encryption
- **JWT**: Secure token-based authentication

## 🐳 Docker

```bash
docker build -t sv-backend .
docker run -p 4001:4001 sv-backend
```

## 🔗 Related

- [SV Frontend](../frontend) - Frontend application
- [Shared Package](../../../packages/shared) - Shared utilities, logger, and middleware
- [Main Repository](../../../) - Turborepo root

## 📝 Notes

- All sensitive data is encrypted using mongoose-encryption
- Passwords are hashed using bcrypt
- JWT tokens are used for authentication
- Invoice numbers are auto-generated with date format: SV[YYMMDD][XX]
- PDFs are generated using Puppeteer
- Emails are sent via Nodemailer
- Test suite uses in-memory MongoDB for isolation
