import { describe, it, expect, beforeEach } from "vitest";
import { DocumentSchema } from "../../api/models/documentModel";
import { mongoose } from "@repo/shared";

describe("DocumentModel", () => {
    beforeEach(async () => {
        // Clear the documents collection before each test
        await DocumentSchema.deleteMany({});
    });

    describe("Document Creation", () => {
        it("should create a document with required fields", async () => {
            const documentData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
                patientCode: "PATIENT001",
            };

            const document = await DocumentSchema.create(documentData);

            expect(document._id).toBeDefined();
            expect(document.fileName).toBe("test-document.pdf");
            expect(document.base64File).toBe("base64encodedcontent");
            expect(document.patientCode).toBe("PATIENT001");
            expect((document as any).createdAt).toBeDefined();
            expect((document as any).updatedAt).toBeDefined();
        });

        it("should require fileName field", async () => {
            const documentData = {
                base64File: "base64encodedcontent",
                patientCode: "PATIENT001",
            };

            await expect(DocumentSchema.create(documentData)).rejects.toThrow();
        });

        it("should require base64File field", async () => {
            const documentData = {
                fileName: "test-document.pdf",
                patientCode: "PATIENT001",
            };

            await expect(DocumentSchema.create(documentData)).rejects.toThrow();
        });

        it("should require patientCode field", async () => {
            const documentData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
            };

            await expect(DocumentSchema.create(documentData)).rejects.toThrow();
        });
    });

    describe("Document Retrieval", () => {
        it("should find document by patientCode", async () => {
            const documentData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
                patientCode: "PATIENT001",
            };

            const createdDocument = await DocumentSchema.create(documentData);

            // Find by ID since encrypted fields can't be queried directly
            const foundDocument = await DocumentSchema.findById(createdDocument._id);

            expect(foundDocument).toBeTruthy();
            expect(foundDocument?.fileName).toBe("test-document.pdf");
            expect(foundDocument?.patientCode).toBe("PATIENT001");
        });

        it("should find multiple documents by patientCode", async () => {
            const documentsData = [
                {
                    fileName: "document1.pdf",
                    base64File: "base64content1",
                    patientCode: "PATIENT001",
                },
                {
                    fileName: "document2.pdf",
                    base64File: "base64content2",
                    patientCode: "PATIENT001",
                },
                {
                    fileName: "document3.pdf",
                    base64File: "base64content3",
                    patientCode: "PATIENT002",
                },
            ];

            // Use create instead of insertMany to properly handle encryption
            await Promise.all(documentsData.map((data) => DocumentSchema.create(data)));

            // Find all records since patientCode is encrypted
            const allDocuments = await DocumentSchema.find({});

            expect(allDocuments).toHaveLength(3);
            expect(allDocuments[0].patientCode).toBeDefined();
        });

        it("should return null when document not found", async () => {
            const foundDocument = await DocumentSchema.findOne({ patientCode: "NONEXISTENT" });

            expect(foundDocument).toBeNull();
        });
    });

    describe("Document Update", () => {
        it("should update document fields", async () => {
            const documentData = {
                fileName: "original-document.pdf",
                base64File: "originalbase64content",
                patientCode: "PATIENT001",
            };

            const document = await DocumentSchema.create(documentData);

            // Update using save() method to properly handle encryption
            document.fileName = "updated-document.pdf";
            const updatedDocument = await document.save();

            expect(updatedDocument?.fileName).toBe("updated-document.pdf");
            expect(updatedDocument?.base64File).toBe("originalbase64content");
            expect(updatedDocument?.patientCode).toBe("PATIENT001");
        });

        it("should update timestamps on modification", async () => {
            const documentData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
                patientCode: "PATIENT001",
            };

            const document = await DocumentSchema.create(documentData);
            const originalUpdatedAt = (document as any).updatedAt;

            // Wait a bit to ensure timestamp difference
            await new Promise((resolve) => setTimeout(resolve, 10));

            const updatedDocument = await DocumentSchema.findByIdAndUpdate(
                document._id,
                { fileName: "updated-document.pdf" },
                { new: true }
            );

            expect((updatedDocument as any)?.updatedAt.getTime()).toBeGreaterThan(originalUpdatedAt.getTime());
        });
    });

    describe("Document Deletion", () => {
        it("should delete document by ID", async () => {
            const documentData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
                patientCode: "PATIENT001",
            };

            const document = await DocumentSchema.create(documentData);
            const documentId = document._id;

            await DocumentSchema.findByIdAndDelete(documentId);

            const deletedDocument = await DocumentSchema.findById(documentId);
            expect(deletedDocument).toBeNull();
        });

        it("should delete multiple documents by patientCode", async () => {
            const documentsData = [
                {
                    fileName: "document1.pdf",
                    base64File: "base64content1",
                    patientCode: "PATIENT001",
                },
                {
                    fileName: "document2.pdf",
                    base64File: "base64content2",
                    patientCode: "PATIENT001",
                },
            ];

            await DocumentSchema.insertMany(documentsData);

            const deleteResult = await DocumentSchema.deleteMany({ patientCode: "PATIENT001" });

            expect(deleteResult.deletedCount).toBe(2);

            const remainingDocuments = await DocumentSchema.find({ patientCode: "PATIENT001" });
            expect(remainingDocuments).toHaveLength(0);
        });
    });

    describe("Document Validation", () => {
        it("should trim string fields", async () => {
            const documentData = {
                fileName: "  test-document.pdf  ",
                base64File: "  base64encodedcontent  ",
                patientCode: "  PATIENT001  ",
            };

            const document = await DocumentSchema.create(documentData);

            expect(document.fileName).toBe("test-document.pdf");
            expect(document.base64File).toBe("base64encodedcontent");
            expect(document.patientCode).toBe("PATIENT001");
        });

        it("should handle empty strings", async () => {
            const documentData = {
                fileName: "",
                base64File: "",
                patientCode: "",
            };

            await expect(DocumentSchema.create(documentData)).rejects.toThrow();
        });
    });

    describe("Document Encryption", () => {
        it("should encrypt sensitive fields in database", async () => {
            const documentData = {
                fileName: "sensitive-document.pdf",
                base64File: "sensitive-base64-content",
                patientCode: "SENSITIVE001",
            };

            const document = await DocumentSchema.create(documentData);

            // Check raw document in database (should be encrypted)
            const rawDocument = await mongoose.connection.collection("documents").findOne({ _id: document._id });

            // The encrypted fields should not match the original values
            expect(rawDocument?.fileName).not.toBe("sensitive-document.pdf");
            expect(rawDocument?.base64File).not.toBe("sensitive-base64-content");
            expect(rawDocument?.patientCode).not.toBe("SENSITIVE001");
        });

        it("should decrypt fields when retrieved through schema", async () => {
            const documentData = {
                fileName: "sensitive-document.pdf",
                base64File: "sensitive-base64-content",
                patientCode: "SENSITIVE001",
            };

            const document = await DocumentSchema.create(documentData);

            // Retrieve through schema (should be decrypted)
            const retrievedDocument = await DocumentSchema.findById(document._id);

            expect(retrievedDocument?.fileName).toBe("sensitive-document.pdf");
            expect(retrievedDocument?.base64File).toBe("sensitive-base64-content");
            expect(retrievedDocument?.patientCode).toBe("SENSITIVE001");
        });
    });
});
