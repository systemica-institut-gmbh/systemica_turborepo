import { describe, it, expect, beforeEach, vi } from "vitest";
import express from "express";
import request from "supertest";
import contactRoutes from "../../api/routes/contactRoutes";
import { ContactSchema } from "../../api/models/contactModel";

// Create test app
const app = express();
app.use(express.json());
app.use("/api/contacts", contactRoutes);

describe("Contact Controller", () => {
    beforeEach(async () => {
        await ContactSchema.deleteMany({});
        vi.clearAllMocks();
    });

    describe("POST /contacts/submit", () => {
        it("should create contact successfully without attachment", async () => {
            const contactData = {
                salutation: "Herr",
                title: "Dr.",
                firstName: "Max",
                lastName: "Mustermann",
                email: "test@test.com",
                message: "Test message",
            };

            const response = await request(app).post("/api/contacts/submit").field(contactData);

            expect(response.status).toBe(200);
            expect(response.body.statusCode).toBe(200);
            expect(response.body.message).toBe("Success");
            expect(response.body.data).toBeDefined();

            // Verify contact was saved
            const contacts = await ContactSchema.find({});
            expect(contacts).toHaveLength(1);
            expect(contacts[0].email).toBe("test@test.com");
        });

        it("should create contact without optional title", async () => {
            const contactData = {
                salutation: "Frau",
                firstName: "Maria",
                lastName: "Musterfrau",
                email: "maria@test.com",
                message: "Test message",
            };

            const response = await request(app).post("/api/contacts/submit").field(contactData);

            expect(response.status).toBe(200);
            expect(response.body.data.title).toBeDefined();
        });

        it("should handle missing required fields", async () => {
            const incompleteData = {
                salutation: "Herr",
                firstName: "Max",
                // Missing lastName, email, message
            };

            const response = await request(app).post("/api/contacts/submit").field(incompleteData);

            expect(response.status).toBe(500);
            expect(response.body.statusCode).toBe(500);
        });

        it("should handle salutation as Herr", async () => {
            const contactData = {
                salutation: "2", // Code for Herr
                firstName: "Max",
                lastName: "Mustermann",
                email: "test@test.com",
                message: "Test",
            };

            const response = await request(app).post("/api/contacts/submit").field(contactData);

            expect(response.status).toBe(200);
        });

        it("should handle salutation as Frau", async () => {
            const contactData = {
                salutation: "3", // Code for Frau
                firstName: "Maria",
                lastName: "Musterfrau",
                email: "test@test.com",
                message: "Test",
            };

            const response = await request(app).post("/api/contacts/submit").field(contactData);

            expect(response.status).toBe(200);
        });

        it("should handle special characters in message", async () => {
            const contactData = {
                salutation: "Herr",
                firstName: "Max",
                lastName: "Mustermann",
                email: "test@test.com",
                message: "Test with special chars: äöüß!@#$%",
            };

            const response = await request(app).post("/api/contacts/submit").field(contactData);

            expect(response.status).toBe(200);
        });

        it("should handle long message", async () => {
            const contactData = {
                salutation: "Herr",
                firstName: "Max",
                lastName: "Mustermann",
                email: "test@test.com",
                message: "A".repeat(1000),
            };

            const response = await request(app).post("/api/contacts/submit").field(contactData);

            expect(response.status).toBe(200);
        });
    });

    describe("Error Handling", () => {
        it("should return 500 on database error", async () => {
            const contactData = {
                salutation: "Herr",
                // Missing all required fields to trigger error
            };

            const response = await request(app).post("/api/contacts/submit").field(contactData);

            expect(response.status).toBe(500);
            expect(response.body.message).toBe("Failed");
        });

        it("should handle empty request body", async () => {
            const response = await request(app).post("/api/contacts/submit").send({});

            expect(response.status).toBe(500);
        });
    });
});
