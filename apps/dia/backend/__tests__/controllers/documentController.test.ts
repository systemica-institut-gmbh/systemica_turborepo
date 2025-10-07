import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Request, Response, NextFunction } from "express";
import { generatePdf } from "../../api/controllers/documentController";
import { DocumentSchema } from "../../api/models/documentModel";
import { DownloadSchema } from "../../api/models/downloadModel";
import allStepsData from "../fixtures/all-steps-data.json";

// Mock puppeteer to prevent browser launch errors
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

// Mock the shared modules
vi.mock("@repo/shared", async () => {
    const actual = await vi.importActual("@repo/shared");
    const { PDFDocument } = await import("pdf-lib");

    // Create a valid minimal PDF buffer for testing
    const createMockPdf = async () => {
        const pdfDoc = await PDFDocument.create();
        pdfDoc.addPage([595, 842]); // A4 size
        const pdfBytes = await pdfDoc.save();
        return Buffer.from(pdfBytes);
    };

    return {
        ...actual,
        sendEmail: vi.fn().mockResolvedValue({ success: true }),
        pdfGenerator: vi.fn().mockImplementation(async () => {
            return await createMockPdf();
        }),
        mongoose: actual.mongoose, // Keep actual mongoose instance
        connectToDatabase: actual.connectToDatabase, // Keep actual connectToDatabase
    };
});

vi.mock("fs", async () => {
    const actual = await vi.importActual("fs");
    return {
        ...actual,
        default: {
            existsSync: vi.fn().mockReturnValue(true),
            promises: {
                mkdir: vi.fn().mockResolvedValue(undefined),
                readFile: vi.fn().mockResolvedValue("<html>Mock template</html>"),
                unlink: vi.fn().mockResolvedValue(undefined),
                writeFile: vi.fn().mockResolvedValue(undefined),
            },
            unlinkSync: vi.fn(),
        },
        existsSync: vi.fn().mockReturnValue(true),
        promises: {
            mkdir: vi.fn().mockResolvedValue(undefined),
            readFile: vi.fn().mockResolvedValue("<html>Mock template</html>"),
            unlink: vi.fn().mockResolvedValue(undefined),
            writeFile: vi.fn().mockResolvedValue(undefined),
        },
        unlinkSync: vi.fn(),
    };
});

vi.mock("path", async () => {
    const actual = await vi.importActual("path");
    return {
        ...actual,
        default: actual.default || actual,
    };
});

describe("DocumentController - generatePdf", () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let mockNext: NextFunction;
    let consoleErrorSpy: any;
    let consoleLogSpy: any;

    beforeEach(async () => {
        mockReq = {
            body: {
                stepData: allStepsData.step1,
                userData: allStepsData.userData,
            },
        };

        mockRes = {
            status: vi.fn().mockReturnThis(),
            send: vi.fn().mockReturnThis(),
        };

        mockNext = vi.fn();

        // Suppress console output during tests
        consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
        consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => {});

        vi.clearAllMocks();

        // Reset sendEmail mock to always resolve successfully by default
        const { sendEmail } = await import("@repo/shared");
        (sendEmail as any).mockResolvedValue({ success: true });
    });

    afterEach(() => {
        // Restore console functions
        consoleErrorSpy?.mockRestore();
        consoleLogSpy?.mockRestore();
    });

    describe("Validation Tests", () => {
        it("should validate required patientCode", async () => {
            mockReq.body = allStepsData.invalidData.missingPatientCode;

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: 500,
                    message: "Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.",
                })
            );
        });

        it("should validate required stepName", async () => {
            mockReq.body = allStepsData.invalidData.missingStepName;

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(500);
        });

        it("should handle malformed JSON data", async () => {
            mockReq.body = allStepsData.invalidData.malformedJson;

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(500);
        });
    });

    describe("Step 1 - Resource Diagnostics", () => {
        it("should process step 1 data successfully", async () => {
            mockReq.body = {
                stepData: allStepsData.step1,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: 200,
                    message: "Datei wurde generiert",
                    data: expect.objectContaining({
                        file_name: expect.stringMatching(/TEST001_Ressourcen-Diagnostik_\d{2}\.\d{2}\.\d{4}\.pdf/),
                    }),
                })
            );
        });

        it("should handle empty step 1 data", async () => {
            mockReq.body = {
                stepData: allStepsData.edgeCases.emptyStepData.stepData,
                userData: allStepsData.edgeCases.emptyStepData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(200);
        });

        it("should handle special characters in step 1", async () => {
            mockReq.body = {
                stepData: allStepsData.edgeCases.specialCharacters.stepData,
                userData: allStepsData.edgeCases.specialCharacters.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(200);
            const responseData = (mockRes.send as any).mock.calls[0][0];
            expect(responseData.data.file_name).toContain("Test_Step_with_Ümläuts_&_Spëcial_Chars");
        });
    });

    describe("Step 2 - Social Network Diagnostics", () => {
        it("should process step 2 data successfully", async () => {
            mockReq.body = {
                stepData: allStepsData.step2,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: 200,
                    message: "Datei wurde generiert",
                    data: expect.objectContaining({
                        file_name: expect.stringMatching(/TEST001_Soziales_Netzwerk_\d{2}\.\d{2}\.\d{4}\.pdf/),
                    }),
                })
            );
        });

        it("should handle empty graph data", async () => {
            const emptyStep2Data = {
                ...allStepsData.step2,
                step2: { data: '{"mergedData":[]}' },
            };

            mockReq.body = {
                stepData: emptyStep2Data,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(200);
        });
    });

    describe("Step 3 - Biographical Lifeline", () => {
        it("should process step 3 data successfully", async () => {
            mockReq.body = {
                stepData: allStepsData.step3,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: 200,
                    message: "Datei wurde generiert",
                    data: expect.objectContaining({
                        file_name: expect.stringMatching(/TEST001_Biografische_Lebenslinie_\d{2}\.\d{2}\.\d{4}\.pdf/),
                    }),
                })
            );
        });

        it("should handle empty step 3 data", async () => {
            const emptyStep3Data = {
                ...allStepsData.step3,
                step3: { data: "[]" },
            };

            mockReq.body = {
                stepData: emptyStep3Data,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(200);
        });
    });

    describe("Step 4 - SPORL Analysis", () => {
        it("should process step 4 data successfully", async () => {
            mockReq.body = {
                stepData: allStepsData.step4,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: 200,
                    message: "Datei wurde generiert",
                    data: expect.objectContaining({
                        file_name: expect.stringMatching(/TEST001_SPORL-Analyse_\d{2}\.\d{2}\.\d{4}\.pdf/),
                    }),
                })
            );
        });
    });

    describe("Step 5 - System Analysis", () => {
        it("should process step 5 data successfully", async () => {
            mockReq.body = {
                stepData: allStepsData.step5,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: 200,
                    message: "Datei wurde generiert",
                    data: expect.objectContaining({
                        file_name: expect.stringMatching(/TEST001_System-Analyse_\d{2}\.\d{2}\.\d{4}\.pdf/),
                    }),
                })
            );
        });
    });

    describe("Database Operations", () => {
        it("should create document and download records", async () => {
            mockReq.body = {
                stepData: allStepsData.step1,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            // Verify document was created (check by count since fields are encrypted)
            const documentCount = await DocumentSchema.countDocuments();
            expect(documentCount).toBeGreaterThan(0);

            // Verify download record was created
            const downloadCount = await DownloadSchema.countDocuments();
            expect(downloadCount).toBeGreaterThan(0);

            // Verify response was sent
            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: 200,
                    message: "Datei wurde generiert",
                })
            );
        });

        it("should return error when email is missing (required field)", async () => {
            mockReq.body = {
                stepData: allStepsData.step1,
                userData: allStepsData.edgeCases.noEmail.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            // Email is required for DownloadSchema, so this should fail
            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: 500,
                    message: expect.any(String),
                })
            );
        });
    });

    describe("Error Handling", () => {
        it("should handle PDF generation errors", async () => {
            const { pdfGenerator } = await import("@repo/shared");
            vi.mocked(pdfGenerator).mockRejectedValueOnce(new Error("PDF generation failed"));

            mockReq.body = {
                stepData: allStepsData.step1,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(500);
        });

        it("should handle database errors", async () => {
            const originalCreate = DocumentSchema.create;
            DocumentSchema.create = vi.fn().mockRejectedValueOnce(new Error("Database error"));

            mockReq.body = {
                stepData: allStepsData.step1,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(500);

            // Restore original method
            DocumentSchema.create = originalCreate;
        });
    });

    describe("Email Functionality", () => {
        it("should send email when email is provided", async () => {
            const { sendEmail } = await import("@repo/shared");

            mockReq.body = {
                stepData: allStepsData.step1,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            expect(sendEmail).toHaveBeenCalledWith(
                expect.objectContaining({
                    email: "test@example.com",
                    subject: "Ressourcen-Diagnostik TEST001",
                    emailTemplate: expect.objectContaining({
                        contentFileName: "email",
                        baseData: expect.objectContaining({
                            emailSubject: "Ressourcen-Diagnostik TEST001",
                        }),
                        greetingsData: expect.any(Object),
                        contentData: expect.objectContaining({
                            stepName: "Ressourcen-Diagnostik",
                            patientCode: "TEST001",
                        }),
                    }),
                })
            );
        });

        it("should not send email when email is not provided", async () => {
            const { sendEmail } = await import("@repo/shared");

            mockReq.body = {
                stepData: allStepsData.step1,
                userData: allStepsData.edgeCases.noEmail.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            // Email is required by DownloadSchema, so this fails
            expect(mockRes.status).toHaveBeenCalledWith(500);
        });

        it("should handle email sending errors with invalid credentials", async () => {
            const consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => {});
            const { sendEmail } = await import("@repo/shared");

            // Mock sendEmail to reject with authentication error
            (sendEmail as any).mockRejectedValueOnce(
                new Error("Invalid login: 535-5.7.8 Username and Password not accepted")
            );

            mockReq.body = {
                stepData: allStepsData.step1,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            // Should return 500 error due to email failure
            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: 500,
                    message: "Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.",
                })
            );

            consoleLogSpy.mockRestore();
        });

        it("should handle email sending errors with network timeout", async () => {
            const consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => {});
            const { sendEmail } = await import("@repo/shared");

            // Mock sendEmail to reject with timeout error
            (sendEmail as any).mockRejectedValueOnce(new Error("Connection timeout"));

            mockReq.body = {
                stepData: allStepsData.step1,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            // Should return 500 error due to email failure
            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: 500,
                    message: "Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.",
                })
            );

            consoleLogSpy.mockRestore();
        });
    });

    describe("File Operations", () => {
        it("should generate correct PDF filename format", async () => {
            mockReq.body = {
                stepData: allStepsData.step1,
                userData: allStepsData.userData,
            };

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            const responseData = (mockRes.send as any).mock.calls[0][0];
            const fileName = responseData.data.file_name;

            // Should match pattern: PATIENTCODE_STEPNAME_DD.MM.YYYY.pdf
            expect(fileName).toMatch(/^TEST001_Ressourcen-Diagnostik_\d{2}\.\d{2}\.\d{4}\.pdf$/);
        });

        it("should handle step name with spaces correctly", async () => {
            const dataWithSpaces = {
                stepData: {
                    ...allStepsData.step1,
                    stepName: "Step Name With Spaces",
                },
                userData: allStepsData.userData,
            };

            mockReq.body = dataWithSpaces;

            await generatePdf(mockReq as Request, mockRes as Response, mockNext);

            const responseData = (mockRes.send as any).mock.calls[0][0];
            const fileName = responseData.data.file_name;

            expect(fileName).toContain("Step_Name_With_Spaces");
        });
    });
});
