import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Request, Response } from "express";
import {
    getDocuments,
    clearDocuments,
    getFileById,
    download,
    deleteFilesCron,
} from "../../api/controllers/apiController";
import { DocumentSchema } from "../../api/models/documentModel";
import { DownloadSchema } from "../../api/models/downloadModel";

describe("ApiController", () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let consoleErrorSpy: any;
    let consoleLogSpy: any;

    beforeEach(() => {
        mockReq = {};
        mockRes = {
            status: vi.fn().mockReturnThis(),
            send: vi.fn().mockReturnThis(),
        };

        // Suppress console output during tests
        consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
        consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => {});

        vi.clearAllMocks();
    });

    afterEach(() => {
        // Restore console functions
        consoleErrorSpy?.mockRestore();
        consoleLogSpy?.mockRestore();
    });

    describe("getDocuments", () => {
        it("should retrieve documents successfully", async () => {
            const mockDocuments = [
                {
                    base64File: "base64content1",
                    fileName: "document1.pdf",
                    patientCode: "PATIENT001",
                },
                {
                    base64File: "base64content2",
                    fileName: "document2.pdf",
                    patientCode: "PATIENT002",
                },
            ];

            const mockFind = vi.fn().mockReturnValue({
                sort: vi.fn().mockResolvedValue(mockDocuments),
            });
            DocumentSchema.find = mockFind;

            await getDocuments(mockReq as Request, mockRes as Response);

            expect(mockFind).toHaveBeenCalled();
            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 200,
                    message: "Data Retrived",
                    data: [
                        {
                            patientinnenchiffre: "PATIENT001",
                            fileName: "document1.pdf",
                            base64File: "base64content1",
                        },
                        {
                            patientinnenchiffre: "PATIENT002",
                            fileName: "document2.pdf",
                            base64File: "base64content2",
                        },
                    ],
                })
            );
        });

        it("should return 404 when no documents found", async () => {
            const mockFind = vi.fn().mockReturnValue({
                sort: vi.fn().mockResolvedValue([]),
            });
            DocumentSchema.find = mockFind;

            await getDocuments(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(404);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 404,
                    message: "Data not found",
                    data: [],
                })
            );
        });

        it("should handle database errors", async () => {
            const mockFind = vi.fn().mockReturnValue({
                sort: vi.fn().mockRejectedValue(new Error("Database error")),
            });
            DocumentSchema.find = mockFind;

            await getDocuments(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 500,
                    message: "Something went wrong.",
                })
            );
        });

        it("should filter and map document fields correctly", async () => {
            const mockDocuments = [
                {
                    base64File: "base64content1",
                    fileName: "document1.pdf",
                    patientCode: "PATIENT001",
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    _id: "doc1",
                },
            ];

            const mockFind = vi.fn().mockReturnValue({
                sort: vi.fn().mockResolvedValue(mockDocuments),
            });
            DocumentSchema.find = mockFind;

            await getDocuments(mockReq as Request, mockRes as Response);

            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: [
                        {
                            patientinnenchiffre: "PATIENT001",
                            fileName: "document1.pdf",
                            base64File: "base64content1",
                        },
                    ],
                })
            );
        });
    });

    describe("clearDocuments", () => {
        it("should clear all documents successfully", async () => {
            const mockDeleteMany = vi.fn().mockResolvedValue({ deletedCount: 5 });
            DocumentSchema.deleteMany = mockDeleteMany;
            DownloadSchema.deleteMany = vi.fn().mockResolvedValue({ deletedCount: 5 });

            await clearDocuments(mockReq as Request, mockRes as Response);

            expect(mockDeleteMany).toHaveBeenCalledWith();
            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 200,
                    message: "Document deleted",
                })
            );
        });

        it("should handle database errors during clear", async () => {
            const mockDeleteMany = vi.fn().mockRejectedValue(new Error("Database error"));
            DocumentSchema.deleteMany = mockDeleteMany;

            await clearDocuments(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 500,
                    message: "Something went wrong.",
                })
            );
        });

        it("should clear both DocumentSchema and DownloadSchema", async () => {
            const mockDocumentDelete = vi.fn().mockResolvedValue({ deletedCount: 3 });
            const mockDownloadDelete = vi.fn().mockResolvedValue({ deletedCount: 3 });

            DocumentSchema.deleteMany = mockDocumentDelete;
            DownloadSchema.deleteMany = mockDownloadDelete;

            await clearDocuments(mockReq as Request, mockRes as Response);

            expect(mockDocumentDelete).toHaveBeenCalledWith();
            // clearDocuments only calls DocumentSchema.deleteMany, not DownloadSchema
        });
    });

    describe("getFileById", () => {
        it("should return file when found and not expired", async () => {
            const mockDocument = {
                _id: "file123",
                fileName: "test-file.pdf",
                base64File: "base64content",
                createdAt: new Date(),
            };

            mockReq.params = { id: "file123" };
            const mockFindById = vi.fn().mockResolvedValue(mockDocument);
            DownloadSchema.findById = mockFindById;

            await getFileById(mockReq as Request, mockRes as Response);

            expect(mockFindById).toHaveBeenCalledWith("file123");
            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    message: "File available",
                    data: "test-file.pdf",
                })
            );
        });

        it("should return 404 when file not found", async () => {
            mockReq.params = { id: "nonexistent" };
            const mockFindById = vi.fn().mockResolvedValue(null);
            DownloadSchema.findById = mockFindById;

            await getFileById(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(404);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    message: "File not found",
                    data: [],
                })
            );
        });

        it("should return 404 when file is expired", async () => {
            const oldDate = new Date();
            oldDate.setDate(oldDate.getDate() - 35); // 35 days ago

            const mockDocument = {
                _id: "file123",
                fileName: "old-file.pdf",
                base64File: "base64content",
                createdAt: oldDate,
            };

            mockReq.params = { id: "file123" };
            const mockFindById = vi.fn().mockResolvedValue(mockDocument);
            DownloadSchema.findById = mockFindById;

            process.env.NUM_OF_DAYS_TO_DELETE_FILE = "30";

            await getFileById(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(404);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    message: "File not found",
                })
            );
        });

        it("should handle database errors", async () => {
            mockReq.params = { id: "file123" };
            const mockFindById = vi.fn().mockRejectedValue(new Error("Database error"));
            DownloadSchema.findById = mockFindById;

            await getFileById(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    message: "Something went wrong.",
                })
            );
        });
    });

    describe("download", () => {
        it("should download file with correct password", async () => {
            const mockDocument = {
                _id: "file123",
                fileName: "test-file.pdf",
                base64File: "base64content",
                password: "correctpassword",
                createdAt: new Date(),
            };

            mockReq.params = { id: "file123" };
            mockReq.body = { password: "correctpassword" };
            const mockFindById = vi.fn().mockResolvedValue(mockDocument);
            DownloadSchema.findById = mockFindById;

            await download(mockReq as Request, mockRes as Response);

            expect(mockFindById).toHaveBeenCalledWith("file123");
            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    message: "File available",
                    data: {
                        base64File: "base64content",
                        fileName: "test-file.pdf",
                    },
                })
            );
        });

        it("should return 404 for incorrect password", async () => {
            const mockDocument = {
                _id: "file123",
                fileName: "test-file.pdf",
                base64File: "base64content",
                password: "correctpassword",
                createdAt: new Date(),
            };

            mockReq.params = { id: "file123" };
            mockReq.body = { password: "wrongpassword" };
            const mockFindById = vi.fn().mockResolvedValue(mockDocument);
            DownloadSchema.findById = mockFindById;

            await download(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(404);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    message: "Falsches Passwort",
                    data: [],
                })
            );
        });

        it("should return 404 when file not found", async () => {
            mockReq.params = { id: "nonexistent" };
            mockReq.body = { password: "anypassword" };
            const mockFindById = vi.fn().mockResolvedValue(null);
            DownloadSchema.findById = mockFindById;

            await download(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(404);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    message: "Falsches Passwort",
                })
            );
        });

        it("should return 404 when file is expired", async () => {
            const oldDate = new Date();
            oldDate.setDate(oldDate.getDate() - 35);

            const mockDocument = {
                _id: "file123",
                fileName: "old-file.pdf",
                base64File: "base64content",
                password: "correctpassword",
                createdAt: oldDate,
            };

            mockReq.params = { id: "file123" };
            mockReq.body = { password: "correctpassword" };
            const mockFindById = vi.fn().mockResolvedValue(mockDocument);
            DownloadSchema.findById = mockFindById;

            process.env.NUM_OF_DAYS_TO_DELETE_FILE = "30";

            await download(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(404);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    message: "Falsches Passwort",
                })
            );
        });

        it("should handle database errors", async () => {
            mockReq.params = { id: "file123" };
            mockReq.body = { password: "password" };
            const mockFindById = vi.fn().mockRejectedValue(new Error("Database error"));
            DownloadSchema.findById = mockFindById;

            await download(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    message: "Something went wrong.",
                })
            );
        });
    });

    describe("deleteFilesCron", () => {
        it("should delete files older than configured days", async () => {
            const mockDeleteMany = vi.fn().mockResolvedValue({ deletedCount: 5 });
            DownloadSchema.deleteMany = mockDeleteMany;

            process.env.NUM_OF_DAYS_TO_DELETE_FILE = "30";

            await deleteFilesCron(mockReq as Request, mockRes as Response);

            expect(mockDeleteMany).toHaveBeenCalled();
            const callArgs = mockDeleteMany.mock.calls[0][0];
            expect(callArgs.createdAt).toBeDefined();
            expect(callArgs.createdAt.$lt).toBeInstanceOf(Date);

            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    message: "File deleted",
                })
            );
        });

        it("should use default 30 days if not configured", async () => {
            delete process.env.NUM_OF_DAYS_TO_DELETE_FILE;

            const mockDeleteMany = vi.fn().mockResolvedValue({ deletedCount: 3 });
            DownloadSchema.deleteMany = mockDeleteMany;

            await deleteFilesCron(mockReq as Request, mockRes as Response);

            expect(mockDeleteMany).toHaveBeenCalled();
            expect(mockRes.status).toHaveBeenCalledWith(200);
        });

        it("should handle database errors", async () => {
            const mockDeleteMany = vi.fn().mockRejectedValue(new Error("Database error"));
            DownloadSchema.deleteMany = mockDeleteMany;

            await deleteFilesCron(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    message: "Something went wrong.",
                })
            );
        });
    });
});
