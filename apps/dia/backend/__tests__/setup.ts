import { vi } from "vitest";
import dotenv from "dotenv";
import path from "path";

// Register tsconfig-paths for alias resolution
import "tsconfig-paths/register";

// Load test environment variables from .env.test
dotenv.config({ path: path.resolve(__dirname, "../.env.test") });

// =============================================================================
// MOCKS SETUP
// =============================================================================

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

// Mock PDF generation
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
        pdfGenerator: vi.fn().mockImplementation(async () => {
            return await createMockPdf();
        }),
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
