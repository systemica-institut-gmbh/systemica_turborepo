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
        it("should find document by ID", async () => {
            const documentData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
                patientCode: "PATIENT001",
            };

            const createdDocument = await DocumentSchema.create(documentData);
            const foundDocument = await DocumentSchema.findById(createdDocument._id);

            expect(foundDocument).toBeTruthy();
            expect(foundDocument?.fileName).toBe("test-document.pdf");
            expect(foundDocument?.patientCode).toBe("PATIENT001");
        });

        it("should return null when document not found", async () => {
            const foundDocument = await DocumentSchema.findById("507f1f77bcf86cd799439011");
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
            document.fileName = "updated-document.pdf";
            const updatedDocument = await document.save();

            expect(updatedDocument?.fileName).toBe("updated-document.pdf");
            expect(updatedDocument?.patientCode).toBe("PATIENT001");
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
