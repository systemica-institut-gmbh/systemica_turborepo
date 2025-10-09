import { describe, it, expect } from "vitest";
import { connectToDatabase, mongoose } from "@repo/shared";

describe("Database Connection Tests", () => {
    // Use shared MongoDB instance from global setup

    describe("Database Connection", () => {
        it("should connect to MongoDB successfully", async () => {
            // Connection should already be established by global setup
            expect(mongoose.connection.readyState).toBe(1); // Connected
            expect(mongoose.connection.name).toBeDefined();
        });

        it("should use test environment configuration", async () => {
            // Environment should already be set by global setup
            expect(process.env.NODE_ENV).toBe("test");
            expect(mongoose.connection.readyState).toBe(1);
        });
    });

    describe("Database Operations", () => {
        it("should perform basic CRUD operations", async () => {
            // Connection should already be established

            // Test collection creation and document insertion
            const testCollection = mongoose.connection.collection("test_collection");

            const testDoc = { name: "Test Document", value: 123 };
            const insertResult = await testCollection.insertOne(testDoc);

            expect(insertResult.insertedId).toBeDefined();

            // Test document retrieval
            const retrievedDoc = await testCollection.findOne({ _id: insertResult.insertedId });
            expect(retrievedDoc).toMatchObject(testDoc);

            // Test document update
            await testCollection.updateOne({ _id: insertResult.insertedId }, { $set: { value: 456 } });

            const updatedDoc = await testCollection.findOne({ _id: insertResult.insertedId });
            expect(updatedDoc?.value).toBe(456);

            // Test document deletion
            await testCollection.deleteOne({ _id: insertResult.insertedId });

            const deletedDoc = await testCollection.findOne({ _id: insertResult.insertedId });
            expect(deletedDoc).toBeNull();
        });

        it("should handle concurrent operations", async () => {
            // Connection should already be established

            const testCollection = mongoose.connection.collection("test_concurrent");

            // Perform multiple concurrent operations
            const promises = Array.from({ length: 10 }, (_, i) =>
                testCollection.insertOne({ index: i, timestamp: new Date() })
            );

            const results = await Promise.all(promises);

            expect(results).toHaveLength(10);
            results.forEach((result, index) => {
                expect(result.insertedId).toBeDefined();
            });

            // Verify all documents were inserted
            const count = await testCollection.countDocuments();
            expect(count).toBe(10);
        });
    });

    describe("Database Schema Integration", () => {
        it("should work with DocumentSchema", async () => {
            // Connection should already be established

            const { DocumentSchema } = await import("../../api/models/documentModel");

            const testDocument = {
                fileName: "test.pdf",
                base64File: "base64content",
                patientCode: "TEST001",
            };

            const savedDoc = await DocumentSchema.create(testDocument);
            expect(savedDoc._id).toBeDefined();
            expect(savedDoc.fileName).toBe("test.pdf");

            const retrievedDoc = await DocumentSchema.findById(savedDoc._id);
            expect(retrievedDoc).toBeTruthy();
            expect(retrievedDoc?.patientCode).toBe("TEST001");
        });

        it("should work with DownloadSchema", async () => {
            // Connection should already be established

            const { DownloadSchema } = await import("../../api/models/downloadModel");

            const testDownload = {
                fileName: "test.pdf",
                base64File: "base64content",
                email: "test@example.com",
                patientCode: "TEST001",
                password: "testpass",
            };

            const savedDownload = await DownloadSchema.create(testDownload);
            expect(savedDownload._id).toBeDefined();
            expect(savedDownload.email).toBe("test@example.com");

            const retrievedDownload = await DownloadSchema.findById(savedDownload._id);
            expect(retrievedDownload).toBeTruthy();
            expect(retrievedDownload?.patientCode).toBe("TEST001");
        });
    });
});
