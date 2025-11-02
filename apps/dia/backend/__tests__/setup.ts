import { beforeAll, afterAll, beforeEach, vi } from "vitest";
import { MongoMemoryServer } from "mongodb-memory-server";
import dotenv from "dotenv";
import path from "path";

// Register tsconfig-paths for alias resolution
import "tsconfig-paths/register";

// Load test environment variables from .env.test
dotenv.config({ path: path.resolve(__dirname, "../.env.test") });

// =============================================================================
// MOCKS SETUP
// =============================================================================

// Suppress MongoDB Memory Server logs for cleaner output
process.env.MONGOMS_DEBUG = "0";
process.env.MONGOMS_DISABLE_POSTINSTALL = "1";

// Mock process.exit to prevent test runner from exiting
process.exit = vi.fn() as any;

// Mock puppeteer globally to prevent browser launch errors
vi.mock("puppeteer", () => ({
    default: {
        launch: vi.fn().mockResolvedValue({
            close: vi.fn(),
        }),
    },
    launch: vi.fn().mockResolvedValue({
        close: vi.fn(),
    }),
}));

// Mock email sending and PDF generation
vi.mock("@repo/shared", async () => {
    const actual = await vi.importActual("@repo/shared");

    const createMockPdf = async () => {
        try {
            const { PDFDocument } = await import("pdf-lib");
            const pdfDoc = await PDFDocument.create();
            pdfDoc.addPage([595, 842]); // A4 size
            const pdfBytes = await pdfDoc.save();
            return Buffer.from(pdfBytes);
        } catch (error) {
            return Buffer.from("mock-pdf-content");
        }
    };

    return {
        ...actual,
        sendEmail: vi.fn().mockResolvedValue({ success: true }),
        pdfGenerator: vi.fn().mockImplementation(async () => {
            return await createMockPdf();
        }),
        mongoose: actual.mongoose,
        connectToDatabase: actual.connectToDatabase,
    };
});

// Mock file system operations
vi.mock("fs", async () => {
    const actual = await vi.importActual("fs");
    return {
        ...actual,
        existsSync: vi.fn().mockReturnValue(true),
        promises: {
            ...(actual.promises || {}),
            mkdir: vi.fn().mockResolvedValue(undefined),
            readFile: vi.fn().mockResolvedValue("<html>Mock template</html>"),
            unlink: vi.fn().mockResolvedValue(undefined),
        },
        unlinkSync: vi.fn(),
    };
});

console.log("🔧 Test mocks initialized");

// =============================================================================
// DATABASE SETUP (Simple, like docs/backend)
// =============================================================================

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
    try {
        // Create single MongoDB instance (simpler than replica set)
        mongoServer = await MongoMemoryServer.create();
        const mongoUri = mongoServer.getUri();

        // Set DB_URL for shared package
        process.env.DB_URL = mongoUri;

        // Import and connect
        const { mongoose } = await import("@repo/shared");
        await mongoose.connect(mongoUri);

        console.log("✅ Test database connected");
    } catch (error) {
        console.error("❌ Error connecting to test database:", error);
        throw error;
    }
});

beforeEach(async () => {
    // Clear all collections before each test
    const { mongoose } = await import("@repo/shared");

    if (mongoose.connection.readyState === 1) {
        const collections = mongoose.connection.collections;
        for (const key in collections) {
            await collections[key].deleteMany({});
        }
    }
});

afterAll(async () => {
    try {
        const { mongoose } = await import("@repo/shared");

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
