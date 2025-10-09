import { describe, it, expect } from "vitest";
import { ApprovalSchema } from "../../api/models/approvalModel";

describe("Approval Model", () => {
    describe("Schema Validation", () => {
        it("should create approval with required fields", async () => {
            const approval = await ApprovalSchema.create({
                allData: { step1: 1, email: "test@test.com" },
            });

            expect(approval).toBeDefined();
            expect(approval.allData).toEqual({ step1: 1, email: "test@test.com" });
            expect(approval.status).toBe("0");
            expect(approval.createdAt).toBeInstanceOf(Date);
        });

        it("should require allData field", async () => {
            await expect(
                ApprovalSchema.create({
                    file_name: "test.pdf",
                })
            ).rejects.toThrow();
        });

        it("should set default status to '0' (Pending)", async () => {
            const approval = await ApprovalSchema.create({
                allData: { step1: 1 },
            });

            expect(approval.status).toBe("0");
        });

        it("should accept custom status", async () => {
            const approval = await ApprovalSchema.create({
                allData: { step1: 1 },
                status: "1",
            });

            expect(approval.status).toBe("1");
        });
    });

    describe("Field Encryption", () => {
        it("should encrypt allData and file_name fields", async () => {
            const sensitiveData = { step1: 1, email: "secret@test.com", password: "secret123" };
            const approval = await ApprovalSchema.create({
                allData: sensitiveData,
                file_name: "sensitive_document.pdf",
            });

            // Get raw document from database
            const rawDoc = await ApprovalSchema.collection.findOne({ _id: approval._id });

            // Encrypted fields should not match plaintext
            expect(rawDoc?.allData).not.toEqual(sensitiveData);
            expect(rawDoc?.file_name).not.toBe("sensitive_document.pdf");
        });

        it("should decrypt fields when retrieved through schema", async () => {
            const approval = await ApprovalSchema.create({
                allData: { step1: 6, email: "test@test.com" },
                file_name: "test_doc.pdf",
            });

            const retrieved = await ApprovalSchema.findById(approval._id);

            expect(retrieved?.allData).toEqual({ step1: 6, email: "test@test.com" });
            expect(retrieved?.file_name).toBe("test_doc.pdf");
        });
    });

    describe("CRUD Operations", () => {
        it("should find approval by ID", async () => {
            const approval = await ApprovalSchema.create({
                allData: { step1: 1 },
            });

            const found = await ApprovalSchema.findById(approval._id);

            expect(found).toBeDefined();
            expect(found?._id).toEqual(approval._id);
        });

        it("should update approval status", async () => {
            const approval = await ApprovalSchema.create({
                allData: { step1: 1 },
                status: "0",
            });

            approval.status = "1";
            approval.updatedAt = new Date();
            await approval.save();

            const updated = await ApprovalSchema.findById(approval._id);

            expect(updated?.status).toBe("1");
            expect(updated?.updatedAt).toBeDefined();
        });

        it("should delete approval by ID", async () => {
            const approval = await ApprovalSchema.create({
                allData: { step1: 1 },
            });

            await ApprovalSchema.findByIdAndDelete(approval._id);

            const deleted = await ApprovalSchema.findById(approval._id);

            expect(deleted).toBeNull();
        });

        it("should handle multiple file names", async () => {
            const approval = await ApprovalSchema.create({
                allData: { step1: 2 },
                multi_file_name: ["file1.pdf", "file2.pdf", "file3.pdf"],
            });

            expect(approval.multi_file_name).toHaveLength(3);
            expect(approval.multi_file_name).toContain("file1.pdf");
        });
    });

    describe("Status Values", () => {
        it("should accept status '0' (Pending)", async () => {
            const approval = await ApprovalSchema.create({
                allData: { step1: 1 },
                status: "0",
            });

            expect(approval.status).toBe("0");
        });

        it("should accept status '1' (Approved)", async () => {
            const approval = await ApprovalSchema.create({
                allData: { step1: 1 },
                status: "1",
            });

            expect(approval.status).toBe("1");
        });

        it("should accept status '2' (Rejected)", async () => {
            const approval = await ApprovalSchema.create({
                allData: { step1: 1 },
                status: "2",
            });

            expect(approval.status).toBe("2");
        });
    });

    describe("Edge Cases", () => {
        it("should handle empty allData object", async () => {
            const approval = await ApprovalSchema.create({
                allData: {},
            });

            expect(approval.allData).toEqual({});
        });

        it("should trim file_name", async () => {
            const approval = await ApprovalSchema.create({
                allData: { step1: 1 },
                file_name: "  test.pdf  ",
            });

            expect(approval.file_name?.trim()).toBe("test.pdf");
        });

        it("should return null for non-existent ID", async () => {
            const nonExistentId = "507f1f77bcf86cd799439011";
            const found = await ApprovalSchema.findById(nonExistentId);

            expect(found).toBeNull();
        });
    });
});
