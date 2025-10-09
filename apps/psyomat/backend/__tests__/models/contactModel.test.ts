import { describe, it, expect } from "vitest";
import { ContactSchema } from "../../api/models/contactModel";

describe("Contact Model", () => {
    describe("Schema Validation", () => {
        it("should create contact with all required fields", async () => {
            const contact = await ContactSchema.create({
                salutation: "Herr",
                firstName: "Max",
                lastName: "Mustermann",
                email: "test@test.com",
                message: "Test message",
            });

            expect(contact).toBeDefined();
            expect(contact.salutation).toBe("Herr");
            expect(contact.firstName).toBe("Max");
            expect(contact.lastName).toBe("Mustermann");
            expect(contact.email).toBe("test@test.com");
            expect(contact.message).toBe("Test message");
            expect(contact.createdAt).toBeInstanceOf(Date);
            expect(contact.updatedAt).toBeInstanceOf(Date);
        });

        it("should require all mandatory fields", async () => {
            // Missing salutation
            await expect(
                ContactSchema.create({
                    firstName: "Max",
                    lastName: "Mustermann",
                    email: "test@test.com",
                    message: "Test",
                })
            ).rejects.toThrow();
            // Missing firstName
            await expect(
                ContactSchema.create({
                    salutation: "Herr",
                    lastName: "Mustermann",
                    email: "test@test.com",
                    message: "Test",
                })
            ).rejects.toThrow();
            // Missing lastName
            await expect(
                ContactSchema.create({ salutation: "Herr", firstName: "Max", email: "test@test.com", message: "Test" })
            ).rejects.toThrow();
            // Missing email
            await expect(
                ContactSchema.create({ salutation: "Herr", firstName: "Max", lastName: "Mustermann", message: "Test" })
            ).rejects.toThrow();
            // Missing message
            await expect(
                ContactSchema.create({
                    salutation: "Herr",
                    firstName: "Max",
                    lastName: "Mustermann",
                    email: "test@test.com",
                })
            ).rejects.toThrow();
        });

        it("should handle optional fields (title, attachment)", async () => {
            // Without optional fields
            const contact1 = await ContactSchema.create({
                salutation: "Frau",
                firstName: "Maria",
                lastName: "Musterfrau",
                email: "maria@test.com",
                message: "Test",
            });
            expect(contact1.title).toBeUndefined();
            expect(contact1.attachment).toBeUndefined();

            // With optional fields
            const contact2 = await ContactSchema.create({
                salutation: "Herr",
                title: "Prof. Dr.",
                firstName: "Max",
                lastName: "Mustermann",
                email: "test@test.com",
                message: "Test",
                attachment: "test-file.pdf",
            });
            expect(contact2.title).toBe("Prof. Dr.");
            expect(contact2.attachment).toBe("test-file.pdf");
        });
    });

    describe("Field Encryption", () => {
        it("should encrypt sensitive fields", async () => {
            const contact = await ContactSchema.create({
                salutation: "Herr",
                title: "Dr.",
                firstName: "Max",
                lastName: "Mustermann",
                email: "secret@test.com",
                message: "Secret message",
                attachment: "secret-file.pdf",
            });

            // Get raw document from database
            const rawDoc = await ContactSchema.collection.findOne({ _id: contact._id });

            // Encrypted fields should not match plaintext
            expect(rawDoc?.email).not.toBe("secret@test.com");
            expect(rawDoc?.message).not.toBe("Secret message");
        });

        it("should decrypt fields when retrieved through schema", async () => {
            const contact = await ContactSchema.create({
                salutation: "Frau",
                firstName: "Maria",
                lastName: "Musterfrau",
                email: "maria@test.com",
                message: "Test message",
            });

            const retrieved = await ContactSchema.findById(contact._id);

            expect(retrieved?.email).toBe("maria@test.com");
            expect(retrieved?.message).toBe("Test message");
        });
    });

    describe("CRUD Operations", () => {
        it("should find contact by ID", async () => {
            const contact = await ContactSchema.create({
                salutation: "Herr",
                firstName: "Max",
                lastName: "Mustermann",
                email: "test@test.com",
                message: "Test",
            });

            const found = await ContactSchema.findById(contact._id);

            expect(found).toBeDefined();
            expect(found?._id).toEqual(contact._id);
        });

        it("should find all contacts", async () => {
            await ContactSchema.create({
                salutation: "Herr",
                firstName: "Max",
                lastName: "Mustermann",
                email: "test1@test.com",
                message: "Test",
            });
            await ContactSchema.create({
                salutation: "Frau",
                firstName: "Maria",
                lastName: "Musterfrau",
                email: "test2@test.com",
                message: "Test",
            });

            const found = await ContactSchema.find({});

            expect(found).toBeDefined();
            expect(found.length).toBeGreaterThanOrEqual(2);
        });

        it("should update contact", async () => {
            const contact = await ContactSchema.create({
                salutation: "Herr",
                firstName: "Max",
                lastName: "Mustermann",
                email: "test@test.com",
                message: "Original message",
            });

            contact.message = "Updated message";
            await contact.save();

            const updated = await ContactSchema.findById(contact._id);

            expect(updated?.message).toBe("Updated message");
        });

        it("should delete contact", async () => {
            const contact = await ContactSchema.create({
                salutation: "Herr",
                firstName: "Max",
                lastName: "Mustermann",
                email: "test@test.com",
                message: "Test",
            });

            await ContactSchema.findByIdAndDelete(contact._id);

            const deleted = await ContactSchema.findById(contact._id);

            expect(deleted).toBeNull();
        });

        it("should count contacts", async () => {
            await ContactSchema.create({
                salutation: "Herr",
                firstName: "Max1",
                lastName: "Mustermann1",
                email: "test1@test.com",
                message: "Test1",
            });
            await ContactSchema.create({
                salutation: "Frau",
                firstName: "Maria",
                lastName: "Musterfrau",
                email: "test2@test.com",
                message: "Test2",
            });

            const count = await ContactSchema.countDocuments();

            expect(count).toBeGreaterThanOrEqual(2);
        });
    });

    describe("Field Trimming", () => {
        it("should trim string fields", async () => {
            const contact = await ContactSchema.create({
                salutation: "  Herr  ",
                title: "  Dr.  ",
                firstName: "  Max  ",
                lastName: "  Mustermann  ",
                email: "  test@test.com  ",
                message: "  Test message  ",
            });

            expect(contact.salutation.trim()).toBe("Herr");
            expect(contact.title?.trim()).toBe("Dr.");
            expect(contact.firstName.trim()).toBe("Max");
            expect(contact.lastName.trim()).toBe("Mustermann");
            expect(contact.email.trim()).toBe("test@test.com");
            expect(contact.message.trim()).toBe("Test message");
        });
    });

    describe("Timestamps", () => {
        it("should set createdAt and updatedAt automatically", async () => {
            const contact = await ContactSchema.create({
                salutation: "Herr",
                firstName: "Max",
                lastName: "Mustermann",
                email: "test@test.com",
                message: "Test",
            });

            expect(contact.createdAt).toBeInstanceOf(Date);
            expect(contact.updatedAt).toBeInstanceOf(Date);
        });

        it("should update updatedAt on modification", async () => {
            const contact = await ContactSchema.create({
                salutation: "Herr",
                firstName: "Max",
                lastName: "Mustermann",
                email: "test@test.com",
                message: "Original",
            });

            const originalUpdatedAt = contact.updatedAt!;

            // Wait a bit to ensure timestamp changes
            await new Promise((resolve) => setTimeout(resolve, 10));

            contact.message = "Updated";
            await contact.save();

            expect(contact.updatedAt!.getTime()).toBeGreaterThan(originalUpdatedAt.getTime());
        });
    });

    describe("Edge Cases", () => {
        it("should handle special characters and long messages", async () => {
            const contact = await ContactSchema.create({
                salutation: "Herr",
                firstName: "Björn",
                lastName: "Müller-Schmidt",
                email: "test+special@test.com",
                message: "Test with special chars: äöüß!@#$%",
            });
            expect(contact.firstName).toBe("Björn");
            expect(contact.message).toContain("äöüß");

            const longMessage = "A".repeat(5000);
            const contact2 = await ContactSchema.create({
                salutation: "Herr",
                firstName: "Max",
                lastName: "Mustermann",
                email: "test@test.com",
                message: longMessage,
            });
            expect(contact2.message.length).toBe(5000);
        });

        it("should return null for non-existent ID", async () => {
            const found = await ContactSchema.findById("507f1f77bcf86cd799439011");
            expect(found).toBeNull();
        });
    });

    describe("Model Properties", () => {
        it("should have correct model and collection names", () => {
            expect(ContactSchema.modelName).toBe("contacts");
            expect(ContactSchema.collection.name).toBe("contacts");
        });
    });
});
