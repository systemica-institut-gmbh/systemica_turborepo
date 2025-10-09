# Psyomat Backend Tests

## 🚀 Quick Start

```bash
# Setup environment (first time only)
cp .env.example .env.test
# Edit .env.test with test credentials and encryption keys

# Install dependencies
pnpm install

# Run all tests
pnpm test

# Run specific test suites
pnpm test:models       # Model tests only
pnpm test:controllers  # Controller tests only
pnpm test:utils        # Utility tests only

# Development
pnpm test:watch        # Watch mode
pnpm test:coverage     # Coverage report
pnpm test:ui           # Interactive UI
```

## 📋 Test Suites

### 1. Model Tests (45 tests) ✅
```bash
pnpm test:models
```
Tests for MongoDB models and data integrity:
- Contact model (24 tests)
- FormData model (21 tests)

**Coverage**: Schema validation, encryption, CRUD operations, timestamps, edge cases

### 2. Controller Tests (27 tests) ✅
```bash
pnpm test:controllers
```
Tests for API endpoints and HTTP layer:
- Contact controller (9 tests)
- FormData controller (18 tests)

**Coverage**: All routes, form submission, pagination, authentication, deletion

### 3. Utility Tests (8 tests) ✅
```bash
pnpm test:utils
```
Tests for business logic utilities:
- Result calculation (8 tests)

**Coverage**: Therapy form scoring, HEXACO scoring, cube answer processing

## 🏗️ Test Structure

```
__tests__/
├── setup.ts                    # Test environment (in-memory MongoDB, mocking)
├── helpers/
│   └── testUtils.ts            # Reusable test utilities and sample data
├── models/                     # Model tests (45 tests) ✅
│   ├── contactModel.test.ts
│   └── formDataModel.test.ts
├── controllers/                # Controller tests (27 tests) ✅
│   ├── contactController.test.ts
│   └── formDataController.test.ts
└── utils/                      # Utility tests (8 tests) ✅
    └── resultCalculation.test.ts
```

## 🔧 Test Utilities

### Helper Functions (testUtils.ts)
- `createTestContact()`: Creates test contact with optional overrides
- `createTestFormData()`: Creates test form data with optional overrides
- `sampleFormData`: Complete form submission sample data
- `sampleContactData`: Contact form sample data
- `TEST_STATIC_TOKEN`: Authorization token for protected endpoints

```typescript
// Create complete test environment
const contact = await createTestContact(ContactSchema, {
    email: "custom@test.com"
});

const formData = await createTestFormData(FormDataSchema);
```

## 📊 Test Coverage

### Summary
- **Total Tests**: 80 tests ✅
- **Model Tests**: 45 tests ✅
- **Controller Tests**: 27 tests ✅
- **Utility Tests**: 8 tests ✅

### Coverage Areas
✅ All 2 models (100%)
✅ All routes (100%)
✅ All 2 controllers (100%)
✅ Result calculation utility (100%)
✅ Data encryption
✅ Authentication/authorization
✅ Pagination and filtering
✅ Error handling
✅ Field validation

## 🎯 Test Features

### In-Memory Database
- MongoDB Memory Server (no external DB needed)
- Fast execution (~8 seconds total)
- Complete test isolation
- Automatic cleanup between tests

### Service Mocking
- Email sending mocked (no SMTP needed)
- PDF generation mocked (no Puppeteer/file system needed)
- No external service dependencies

### Test Quality
- ✅ **80 comprehensive tests** - ALL PASSING
- ✅ **100% model coverage** - all 2 models fully tested
- ✅ **100% controller coverage** - all 2 controllers fully tested
- ✅ **100% route coverage** - all routes tested
- ✅ **Zero duplicates** - every test is unique
- ✅ **Zero unnecessary tests** - only essential coverage

## 🔍 Debugging Tests

### Run Specific Test File
```bash
pnpm vitest __tests__/models/contactModel.test.ts
```

### Run Specific Test
```bash
pnpm vitest __tests__/controllers/formDataController.test.ts -t "should save form data"
```

### Run Tests with UI
```bash
pnpm test:ui
```

## 🔒 Security Testing

Tests verify:
- ✅ Field encryption (all sensitive contact and form data)
- ✅ Static token authentication
- ✅ Unauthorized access prevention
- ✅ Input validation
- ✅ Data isolation

## 📦 Dependencies

Test dependencies in `package.json`:
- `vitest` - Test framework
- `@vitest/ui` - Interactive UI
- `@vitest/coverage-v8` - Coverage reporting
- `supertest` - HTTP assertions
- `mongodb-memory-server` - In-memory MongoDB

## ⚙️ Environment Setup

For running tests, create a `.env.test` file in the `apps/psyomat/backend` directory.
You can copy the `.env.example` file and modify it:

```bash
cp .env.example .env.test
```

Ensure the following variables are set in `.env.test`:

```
NODE_ENV=test
DB_URL=mongodb://localhost:27017/psyomat_test
ENCRYPTION_KEY=your-32-byte-base64-encryption-key
SIGNING_KEY=your-64-byte-base64-signing-key
STATIC_TOKEN=test-static-token-for-testing
FRONTEND_URL=http://localhost:3000/
EMAIL_FROM="Test Psyomat <test@test.com>"
EMAIL_HOST=smtp.test.com
EMAIL_PORT=465
EMAIL_USER=test@test.com
EMAIL_PASSWORD=testpassword
```

**Note**: `ENCRYPTION_KEY` and `SIGNING_KEY` must be valid base64 strings of 32 and 64 bytes respectively. You can generate them using Node.js:
- `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`
- `node -e "console.log(require('crypto').randomBytes(64).toString('base64'))"`

## 🛣️ Routes Tested

### Contact Routes (`/api/contacts`)
- ✅ `POST /submit` - Create contact with optional attachment

### Form Data Routes (`/api/formData`)
- ✅ `POST /save` - Save form data and generate PDF
- ✅ `GET /submissions` - Get paginated submissions (requires STATIC_TOKEN)
- ✅ `DELETE /delete/:id` - Delete form data (requires STATIC_TOKEN)

## 📚 Functionality Tested

### Contact Management
1. Contact submission with all fields
2. Contact submission without optional fields
3. File attachment handling
4. Email notification (mocked)
5. Field validation and encryption

### Form Data Management
1. Form submission with result calculation
2. PDF generation (mocked)
3. Email delivery with PDF attachment (mocked)
4. Pagination and filtering
5. Date range queries
6. Authorization with STATIC_TOKEN
7. Form data deletion

### Result Calculation
1. Therapy form scoring (Systemisch, Verhaltenstherapie, Psychodynamisch)
2. HEXACO personality scoring (6 dimensions)
3. Cube answer processing
4. Reverse scoring handling
5. Missing data handling

## ✅ Checklist for New Features

When adding new features:
- [ ] Write model tests (if new model)
- [ ] Write controller tests (success + auth + error scenarios)
- [ ] Write utility tests (if new business logic)
- [ ] Update test utilities if needed
- [ ] Run full test suite (`pnpm test`)
- [ ] Ensure no test duplicates
- [ ] Check all tests pass

## 📊 Test Suite Stats

- **Total Tests**: 80
- **Test Files**: 5
- **Model Execution Time**: ~3 seconds (45 tests)
- **Controller Execution Time**: ~3 seconds (27 tests)
- **Utility Execution Time**: ~2 seconds (8 tests)
- **Total Execution Time**: ~8 seconds
- **Coverage**: 100% of routes & functionality ✅
- **Duplicates**: 0 ✅
- **Unnecessary Tests**: 0 ✅

## 🎯 Test Approach

All external services are properly mocked in the test setup:
- ✅ **PDF Generation** - Mocked to return buffer without actual PDF creation
- ✅ **Email Sending** - Mocked to prevent SMTP calls
- ✅ **File Operations** - No file system writes needed

This approach provides:
- **Fast execution** (~8 seconds total)
- **No external dependencies** (no PDF templates, SMTP, or file system writes needed)
- **Reliable tests** (no flaky external service calls)
- **Easy CI/CD integration** (works in any environment)

## 📚 Resources

- [Vitest Documentation](https://vitest.dev/)
- [Supertest Documentation](https://github.com/visionmedia/supertest)
- [MongoDB Memory Server](https://github.com/nodkz/mongodb-memory-server)
