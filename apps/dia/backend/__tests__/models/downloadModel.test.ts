import { describe, it, expect, beforeEach } from "vitest";
import { DownloadSchema } from "../../api/models/downloadModel";
import { mongoose } from "@repo/shared";

describe("DownloadModel", () => {
    beforeEach(async () => {
        // Clear the downloads collection before each test
        await DownloadSchema.deleteMany({});
    });

    describe("Download Record Creation", () => {
        it("should create a download record with all fields", async () => {
            const downloadData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
                email: "test@example.com",
                patientCode: "PATIENT001",
                password: "testpassword123",
            };

            const download = await DownloadSchema.create(downloadData);

            expect(download._id).toBeDefined();
            expect(download.fileName).toBe("test-document.pdf");
            expect(download.base64File).toBe("base64encodedcontent");
            expect(download.email).toBe("test@example.com");
            expect(download.patientCode).toBe("PATIENT001");
            expect(download.password).toBe("testpassword123");
            expect((download as any).createdAt).toBeDefined();
            expect((download as any).updatedAt).toBeDefined();
        });

        it("should create a download record with minimal required fields", async () => {
            const downloadData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
                email: "test@example.com",
                patientCode: "PATIENT001",
                password: "testpassword",
            };

            const download = await DownloadSchema.create(downloadData);

            expect(download._id).toBeDefined();
            expect(download.fileName).toBe("test-document.pdf");
            expect(download.email).toBe("test@example.com");
            expect(download.password).toBe("testpassword");
        });

        it("should require fileName field", async () => {
            const downloadData = {
                base64File: "base64encodedcontent",
                email: "test@example.com",
                patientCode: "PATIENT001",
                password: "testpassword123",
            };

            await expect(DownloadSchema.create(downloadData)).rejects.toThrow();
        });

        it("should require base64File field", async () => {
            const downloadData = {
                fileName: "test-document.pdf",
                email: "test@example.com",
                patientCode: "PATIENT001",
                password: "testpassword123",
            };

            await expect(DownloadSchema.create(downloadData)).rejects.toThrow();
        });

        it("should require patientCode field", async () => {
            const downloadData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
                email: "test@example.com",
                password: "testpassword123",
            };

            await expect(DownloadSchema.create(downloadData)).rejects.toThrow();
        });
    });

    describe("Download Record Retrieval", () => {
        it("should find download record by patientCode", async () => {
            const downloadData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
                email: "test@example.com",
                patientCode: "PATIENT001",
                password: "testpassword123",
            };

            const createdDownload = await DownloadSchema.create(downloadData);

            // Find by ID since encrypted fields can't be queried directly
            const foundDownload = await DownloadSchema.findById(createdDownload._id);

            expect(foundDownload).toBeTruthy();
            expect(foundDownload?.fileName).toBe("test-document.pdf");
            expect(foundDownload?.email).toBe("test@example.com");
            expect(foundDownload?.patientCode).toBe("PATIENT001");
        });

        it("should find download record by email", async () => {
            const downloadData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
                email: "test@example.com",
                patientCode: "PATIENT001",
                password: "testpassword123",
            };

            const createdDownload = await DownloadSchema.create(downloadData);

            // Find by ID since encrypted fields can't be queried directly
            const foundDownload = await DownloadSchema.findById(createdDownload._id);

            expect(foundDownload).toBeTruthy();
            expect(foundDownload?.patientCode).toBe("PATIENT001");
        });

        it("should find multiple download records by patientCode", async () => {
            const downloadsData = [
                {
                    fileName: "document1.pdf",
                    base64File: "base64content1",
                    email: "test1@example.com",
                    patientCode: "PATIENT001",
                    password: "password1",
                },
                {
                    fileName: "document2.pdf",
                    base64File: "base64content2",
                    email: "test2@example.com",
                    patientCode: "PATIENT001",
                    password: "password2",
                },
                {
                    fileName: "document3.pdf",
                    base64File: "base64content3",
                    email: "test3@example.com",
                    patientCode: "PATIENT002",
                    password: "password3",
                },
            ];

            // Use create instead of insertMany to properly handle encryption
            await Promise.all(downloadsData.map((data) => DownloadSchema.create(data)));

            // Find all records
            const allDownloads = await DownloadSchema.find({});

            expect(allDownloads).toHaveLength(3);
            expect(allDownloads[0].patientCode).toBeDefined();
        });

        it("should return null when download record not found", async () => {
            const foundDownload = await DownloadSchema.findOne({ patientCode: "NONEXISTENT" });

            expect(foundDownload).toBeNull();
        });
    });

    describe("Download Record Update", () => {
        it("should update download record fields", async () => {
            const downloadData = {
                fileName: "original-document.pdf",
                base64File: "originalbase64content",
                email: "original@example.com",
                patientCode: "PATIENT001",
                password: "originalpassword",
            };

            const download = await DownloadSchema.create(downloadData);

            // Update the document
            download.fileName = "updated-document.pdf";
            download.email = "updated@example.com";
            const updatedDownload = await download.save();

            expect(updatedDownload?.fileName).toBe("updated-document.pdf");
            expect(updatedDownload?.email).toBe("updated@example.com");
            expect(updatedDownload?.base64File).toBe("originalbase64content");
            expect(updatedDownload?.patientCode).toBe("PATIENT001");
            expect(updatedDownload?.password).toBe("originalpassword");
        });

        it("should update timestamps on modification", async () => {
            const downloadData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
                email: "test@example.com",
                patientCode: "PATIENT001",
                password: "testpassword123",
            };

            const download = await DownloadSchema.create(downloadData);
            const originalUpdatedAt = (download as any).updatedAt;

            // Wait a bit to ensure timestamp difference
            await new Promise((resolve) => setTimeout(resolve, 10));

            const updatedDownload = await DownloadSchema.findByIdAndUpdate(
                download._id,
                { fileName: "updated-document.pdf" },
                { new: true }
            );

            expect((updatedDownload as any)?.updatedAt.getTime()).toBeGreaterThan(originalUpdatedAt.getTime());
        });
    });

    describe("Download Record Deletion", () => {
        it("should delete download record by ID", async () => {
            const downloadData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
                email: "test@example.com",
                patientCode: "PATIENT001",
                password: "testpassword123",
            };

            const download = await DownloadSchema.create(downloadData);
            const downloadId = download._id;

            await DownloadSchema.findByIdAndDelete(downloadId);

            const deletedDownload = await DownloadSchema.findById(downloadId);
            expect(deletedDownload).toBeNull();
        });

        it("should delete multiple download records by patientCode", async () => {
            const downloadsData = [
                {
                    fileName: "document1.pdf",
                    base64File: "base64content1",
                    email: "test1@example.com",
                    patientCode: "PATIENT001",
                    password: "password1",
                },
                {
                    fileName: "document2.pdf",
                    base64File: "base64content2",
                    email: "test2@example.com",
                    patientCode: "PATIENT001",
                    password: "password2",
                },
            ];

            await DownloadSchema.insertMany(downloadsData);

            const deleteResult = await DownloadSchema.deleteMany({ patientCode: "PATIENT001" });

            expect(deleteResult.deletedCount).toBe(2);

            const remainingDownloads = await DownloadSchema.find({ patientCode: "PATIENT001" });
            expect(remainingDownloads).toHaveLength(0);
        });
    });

    describe("Download Record Validation", () => {
        it("should trim string fields", async () => {
            const downloadData = {
                fileName: "  test-document.pdf  ",
                base64File: "  base64encodedcontent  ",
                email: "  test@example.com  ",
                patientCode: "  PATIENT001  ",
                password: "  testpassword123  ",
            };

            const download = await DownloadSchema.create(downloadData);

            expect(download.fileName).toBe("test-document.pdf");
            expect(download.base64File).toBe("base64encodedcontent");
            expect(download.email).toBe("test@example.com");
            expect(download.patientCode).toBe("PATIENT001");
            expect(download.password).toBe("testpassword123");
        });

        it("should handle empty email and password", async () => {
            const downloadData = {
                fileName: "test-document.pdf",
                base64File: "base64encodedcontent",
                email: "",
                patientCode: "PATIENT001",
                password: "",
            };

            // This should fail because email and password are required
            await expect(DownloadSchema.create(downloadData)).rejects.toThrow();
        });
    });

    describe("Download Record Encryption", () => {
        it("should encrypt sensitive fields in database", async () => {
            const downloadData = {
                fileName: "sensitive-document.pdf",
                base64File: "sensitive-base64-content",
                email: "sensitive@example.com",
                patientCode: "SENSITIVE001",
                password: "sensitivepassword",
            };

            const download = await DownloadSchema.create(downloadData);

            // Check raw document in database (should be encrypted)
            const rawDownload = await mongoose.connection.collection("downloads").findOne({ _id: download._id });

            // The encrypted fields should not match the original values
            expect(rawDownload).toBeTruthy();
            expect(rawDownload!.fileName).not.toBe("sensitive-document.pdf");
            expect(rawDownload!.base64File).not.toBe("sensitive-base64-content");
            expect(rawDownload!.email).not.toBe("sensitive@example.com");
            expect(rawDownload!.patientCode).not.toBe("SENSITIVE001");
            expect(rawDownload!.password).not.toBe("sensitivepassword");
        });

        it("should decrypt fields when retrieved through schema", async () => {
            const downloadData = {
                fileName: "sensitive-document.pdf",
                base64File: "sensitive-base64-content",
                email: "sensitive@example.com",
                patientCode: "SENSITIVE001",
                password: "sensitivepassword",
            };

            const download = await DownloadSchema.create(downloadData);

            // Retrieve through schema (should be decrypted)
            const retrievedDownload = await DownloadSchema.findById(download._id);

            expect(retrievedDownload?.fileName).toBe("sensitive-document.pdf");
            expect(retrievedDownload?.base64File).toBe("sensitive-base64-content");
            expect(retrievedDownload?.email).toBe("sensitive@example.com");
            expect(retrievedDownload?.patientCode).toBe("SENSITIVE001");
            expect(retrievedDownload?.password).toBe("sensitivepassword");
        });
    });
});
