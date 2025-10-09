import { vi } from "vitest";
import dotenv from "dotenv";
import path from "path";

// Load test environment variables from .env.test FIRST
dotenv.config({ path: path.resolve(__dirname, "../../.env.test") });

// Suppress MongoDB Memory Server logs for cleaner output
process.env.MONGOMS_DEBUG = "0";
process.env.MONGOMS_DISABLE_POSTINSTALL = "1";

// Mock process.exit to prevent test runner from exiting
const originalProcessExit = process.exit;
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

// Mock email sending to avoid actual email sending in tests
vi.mock("@repo/shared", async () => {
    const actual = await vi.importActual("@repo/shared");

    // Dynamically import pdf-lib only when needed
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
        mongoose: actual.mongoose, // Keep the actual mongoose instance
        connectToDatabase: actual.connectToDatabase, // Keep actual for real DB connection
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

// Don't mock path module - let it use the actual implementation
// This prevents issues with module resolution

console.log("🔧 Test mocks initialized");
