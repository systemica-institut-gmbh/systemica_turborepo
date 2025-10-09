import { beforeAll, afterAll, beforeEach, vi } from "vitest";
import { MongoMemoryServer } from "mongodb-memory-server";
import { mongoose } from "@repo/shared";
import dotenv from "dotenv";
import path from "path";

// Load test environment variables from .env.test
dotenv.config({ path: path.resolve(__dirname, "../.env.test") });

// Mock email sending to prevent SMTP errors in tests
vi.mock("@repo/shared", async () => {
    const actual = await vi.importActual("@repo/shared");
    return {
        ...actual,
        sendEmail: vi.fn().mockResolvedValue(true),
        pdfGenerator: vi.fn().mockResolvedValue("mock-pdf-path.pdf"),
    };
});

// Mock all document generation services
vi.mock("../api/services/trainingCertificate", () => ({
    trainingCertificate: vi.fn().mockResolvedValue({ fileName: "training-cert.pdf", approvalId: "test-id" }),
}));

vi.mock("../api/services/individualCertificate", () => ({
    individualCertificate: vi.fn().mockResolvedValue({ fileName: "individual-cert.pdf", approvalId: "test-id" }),
}));

vi.mock("../api/services/continuingEducationCertificate", () => ({
    continuingEducationCertificate: vi
        .fn()
        .mockResolvedValue({ fileName: "continuing-ed-cert.pdf", approvalId: "test-id" }),
}));

vi.mock("../api/services/intermediateExamCertificate", () => ({
    intermediateExamCertificate: vi
        .fn()
        .mockResolvedValue({ fileName: "intermediate-exam-cert.pdf", approvalId: "test-id" }),
}));

vi.mock("../api/services/individualParticipationCertificate", () => ({
    individualParticipationCertificate: vi
        .fn()
        .mockResolvedValue({ fileName: "individual-participation-cert.pdf", approvalId: "test-id" }),
}));

vi.mock("../api/services/cancellationFeeInvoice", () => ({
    cancellationFeeInvoice: vi
        .fn()
        .mockResolvedValue({ fileName: "cancellation-fee-invoice.pdf", approvalId: "test-id" }),
}));

vi.mock("../api/services/expenseReimbursement", () => ({
    expenseReimbursement: vi.fn().mockResolvedValue({ fileName: "expense-reimbursement.pdf", approvalId: "test-id" }),
}));

vi.mock("../api/services/travelExpense", () => ({
    travelExpense: vi.fn().mockResolvedValue({ fileName: "travel-expense.pdf", approvalId: "test-id" }),
}));

vi.mock("../api/services/completionCertificate", () => ({
    completionCertificate: vi.fn().mockResolvedValue({ fileName: "completion-cert.pdf", approvalId: "test-id" }),
}));

vi.mock("../api/services/outPatientIntro", () => ({
    outPatientIntro: vi.fn().mockResolvedValue({ fileName: "outpatient-intro.pdf", approvalId: "test-id" }),
}));

vi.mock("../api/services/examCasesCertificate", () => ({
    examCasesCertificate: vi.fn().mockResolvedValue({ fileName: "exam-cases-cert.pdf", approvalId: "test-id" }),
}));

vi.mock("../api/services/selfDeclaration", () => ({
    selfDeclaration: vi.fn().mockResolvedValue({ fileName: "self-declaration.pdf", approvalId: "test-id" }),
}));

vi.mock("../api/services/additionalQualification", () => ({
    additionalQualification: vi
        .fn()
        .mockResolvedValue({ fileName: "additional-qualification.pdf", approvalId: "test-id" }),
}));

vi.mock("../api/services/excessFreePoint", () => ({
    excessFreePoint: vi.fn().mockResolvedValue({ fileName: "excess-free-point.pdf", approvalId: "test-id" }),
}));

// Mock approve and reject services
vi.mock("../api/services/approveService", () => ({
    approveDocumentService: vi.fn().mockResolvedValue({
        status: 200,
        message: "Document approved successfully",
        data: { id: "test-id", status: "1" },
    }),
}));

vi.mock("../api/services/rejectService", () => ({
    rejectDocumentService: vi.fn().mockResolvedValue({
        status: 200,
        message: "Document rejected successfully",
        data: { id: "test-id", status: "2" },
    }),
}));

let mongoServer: MongoMemoryServer;

// Set up in-memory MongoDB before all tests
beforeAll(async () => {
    try {
        mongoServer = await MongoMemoryServer.create();
        const mongoUri = mongoServer.getUri();

        // Set DB_URL for shared package to use in-memory MongoDB
        process.env.DB_URL = mongoUri;

        await mongoose.connect(mongoUri);
        console.log("✅ Test database connected");
    } catch (error) {
        console.error("❌ Error connecting to test database:", error);
        throw error;
    }
});

// Clean up after each test
beforeEach(async () => {
    if (mongoose.connection.readyState === 1) {
        const collections = mongoose.connection.collections;
        for (const key in collections) {
            await collections[key].deleteMany({});
        }
    }
});

// Clean up after all tests
afterAll(async () => {
    try {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
        }
        if (mongoServer) {
            await mongoServer.stop();
        }
        console.log("✅ Test database cleanup completed");
    } catch (error) {
        console.error("❌ Error during test cleanup:", error);
    }
});
