# SV Backend Tests

## 🚀 Quick Start

```bash
# Setup environment (first time only)
cp ../.env.example ../.env.test
# Edit .env.test with test credentials (see Environment Setup below)

# Install dependencies
pnpm install

# Run all tests
pnpm test

# Run specific test suites
pnpm test:models       # Model tests only
pnpm test:services     # Service tests only
pnpm test:controllers  # Controller tests only
pnpm test:integration  # Integration tests only

# Development
pnpm test:watch        # Watch mode
pnpm test:coverage     # Coverage report
pnpm test:ui           # Interactive UI
```

## 📋 Test Suites

### 1. Model Tests (41 tests)
```bash
pnpm test:models
```
Tests for MongoDB models and data integrity:
- Supervisor model (13 tests)
- Supervisee model (12 tests)
- Supervision Appointment model (16 tests)

**Coverage**: Schema validation, encryption, relationships, timestamps

### 2. Service Tests (41 tests)
```bash
pnpm test:services
```
Tests for business logic and integrations:
- Auth service (27 tests) - Registration, login, password reset
- Account Settings service (14 tests) - Profile management
- Email credential validation
- Email sending workflows

**Coverage**: Core business logic, email integration, data management

### 3. Controller Tests (97 tests)
```bash
pnpm test:controllers
```
Tests for API endpoints and HTTP layer:
- Auth controller (25 tests)
- Account Settings controller (19 tests)
- Supervisee controller (15 tests)
- Supervision Appointment controller (19 tests)
- Invoice controller (19 tests)

**Coverage**: All 18 API routes, authentication, error handling

### 4. Integration Tests (13 tests)
```bash
pnpm test:integration
```
End-to-end workflow tests:
- Complete supervision cycle
- Multi-step operations
- Data isolation verification

**Coverage**: Real-world workflows, component interactions

## 🏗️ Test Structure

```
__tests__/
├── setup.ts                    # Test environment (in-memory MongoDB, email mocking)
├── helpers/
│   ├── testUtils.ts            # 10+ reusable test utilities
│   └── mockData.ts             # Centralized mock data
├── models/                     # Model tests (41 tests)
│   ├── supervisorModel.test.ts
│   ├── superviseeModel.test.ts
│   └── supervisionAppointmentModel.test.ts
├── services/                   # Service tests (41 tests)
│   ├── authService.test.ts
│   └── accountSettingsService.test.ts
├── controllers/                # Controller tests (97 tests)
│   ├── authController.test.ts
│   ├── accountSettingsController.test.ts
│   ├── superviseeController.test.ts
│   ├── supervisionAppointmentController.test.ts
│   └── invoiceController.test.ts
└── integration/                # Integration tests (13 tests)
    └── workflows.test.ts
```

## 🔧 Test Utilities

### Helper Functions (testUtils.ts)

#### User Creation
```typescript
// Create a test supervisor
const supervisor = await createTestSupervisor();

// Create a test admin
const admin = await createTestAdminSupervisor();
```

#### Authentication
```typescript
// Generate JWT token for testing
const token = generateTestToken(userId);
```

#### Data Creation
```typescript
// Create a test supervisee
const supervisee = await createTestSupervisee(supervisorId);

// Create a test appointment
const appointment = await createTestSupervisionAppointment(supervisorId, superviseeId);

// Create multiple appointments
const appointments = await createMultipleTestAppointments(supervisorId, superviseeId, 3);
```

#### Complete Setup
```typescript
// Create complete test environment (supervisor, supervisee, appointments, token)
const { supervisor, supervisee, appointments, token } = await createCompleteTestSetup();
```

## 📊 Test Coverage

### Summary
- **Total Tests**: 192 tests
- **Model Tests**: 41 tests
- **Service Tests**: 41 tests
- **Controller Tests**: 97 tests
- **Integration Tests**: 13 tests

### Coverage Areas
✅ All 18 routes (100%)  
✅ All 5 controllers (100%)  
✅ All 3 models (100%)  
✅ Email credentials & sending  
✅ Authentication & authorization  
✅ Error handling  
✅ Data validation  
✅ Complete workflows  
✅ Zero duplicates  
✅ Zero unnecessary tests  

## 🎯 Test Features

### In-Memory Database
- MongoDB Memory Server (no external DB needed)
- Fast execution (~18 seconds total)
- Complete test isolation
- Automatic cleanup between tests

### Email & External Service Mocking
- Email sending mocked (no SMTP needed)
- PDF generation mocked (no Puppeteer launch)
- No external service dependencies

### Test Quality
- ✅ **192 optimized tests** covering all functionality
- ✅ **Zero duplicates** - every test is unique
- ✅ **Zero unnecessary tests** - only essential coverage
- ✅ **100% route coverage** - all 18 routes
- ✅ **Parallel execution safe**

## 🔍 Debugging Tests

### Run Specific Test File
```bash
pnpm vitest run __tests__/models/supervisorModel.test.ts
```

### Run Tests Matching Pattern
```bash
pnpm vitest run -t "should create supervisor"
```

### Debug Mode
```bash
NODE_OPTIONS='--inspect-brk' pnpm test:watch
```

Then attach your debugger to port 9229.

### Verbose Output
```bash
pnpm vitest run --reporter=verbose
```

## 📝 Writing New Tests

### Example Test Structure

```typescript
import { describe, it, expect, beforeEach } from "vitest";
import { createTestSupervisor, generateTestToken } from "../helpers/testUtils";

describe("Feature Name", () => {
    let supervisor: any;
    let token: string;

    beforeEach(async () => {
        // Setup for each test
        supervisor = await createTestSupervisor();
        token = generateTestToken(supervisor._id.toString());
    });

    describe("Specific Functionality", () => {
        it("should do something successfully", async () => {
            // Arrange
            const testData = { ... };

            // Act
            const result = await someFunction(testData);

            // Assert
            expect(result).toBeDefined();
            expect(result.status).toBe(200);
        });

        it("should handle errors gracefully", async () => {
            // Test error scenarios
        });
    });
});
```

### Best Practices

1. **Use descriptive test names**
   ```typescript
   it("should create supervisor with valid data", async () => { ... });
   ```

2. **Test both success and failure scenarios**
   ```typescript
   it("should succeed with valid input", ...);
   it("should fail with invalid input", ...);
   ```

3. **Use test utilities for setup**
   ```typescript
   const setup = await createCompleteTestSetup();
   ```

4. **Clean up after tests**
   ```typescript
   beforeEach(async () => {
       await Model.deleteMany({});
   });
   ```

5. **Use meaningful assertions**
   ```typescript
   expect(user).toBeDefined();
   expect(user.email).toBe("test@test.com");
   expect(user.status).toBe(1);
   ```

## 🐛 Common Issues

### Port Already in Use
The test uses in-memory MongoDB, but if you see port conflicts:
```bash
# Kill process using port 4001
lsof -ti:4001 | xargs kill -9
```

### MongoDB Memory Server Issues
```bash
# Clear MongoDB Memory Server cache
rm -rf ~/.cache/mongodb-binaries
```

### Test Timeouts
Increase timeout in `vitest.config.ts`:
```typescript
testTimeout: 30000,
hookTimeout: 30000,
```

### Environment Variables
Ensure `.env.test` exists with required variables.

## 📊 Coverage Report

Generate and view coverage:
```bash
pnpm test:coverage
```

Open `coverage/index.html` in your browser to view the detailed report.

## 🎨 Test UI

Launch interactive test UI:
```bash
pnpm test:ui
```

Features:
- Visual test runner
- Real-time test execution
- Code coverage visualization
- Test filtering
- Detailed error messages

## 🔒 Security Testing

Tests verify:
- ✅ Password hashing
- ✅ JWT token generation
- ✅ Data encryption
- ✅ Access control
- ✅ Authentication
- ✅ Authorization

## 📦 Dependencies

Test dependencies in `package.json`:
- `vitest` - Test framework
- `@vitest/ui` - Interactive UI
- `@vitest/coverage-v8` - Coverage reporting
- `supertest` - HTTP assertions
- `mongodb-memory-server` - In-memory MongoDB

## 🆘 Getting Help

If tests fail:
1. Check error messages in console
2. Run specific failing test with verbose output
3. Verify environment variables
4. Ensure all dependencies are installed
5. Check database connection
6. Review test logs

## ✅ Checklist for New Features

When adding new features:
- [ ] Write model tests (if new model)
- [ ] Write service tests (if new business logic)
- [ ] Write controller tests (success + auth check)
- [ ] Add to integration test (if workflow change)
- [ ] Test success scenario
- [ ] Test authentication
- [ ] Avoid duplicate tests
- [ ] Run full test suite (`pnpm test`)

## 📊 Test Suite Stats

- **Total Tests**: 192
- **Test Files**: 11
- **Execution Time**: ~18 seconds
- **Coverage**: 100% of routes & functionality
- **Duplicates**: 0
- **Unnecessary Tests**: 0

## 📚 Resources

- [Vitest Documentation](https://vitest.dev/)
- [Supertest Documentation](https://github.com/visionmedia/supertest)
- [MongoDB Memory Server](https://github.com/nodkz/mongodb-memory-server)
- [Mongoose Testing Guide](https://mongoosejs.com/docs/jest.html)

