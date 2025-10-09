import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import express, { Express } from "express";
import * as accountSettingsController from "../../api/controllers/accountSettingsController";
import { createTestSupervisor, generateTestToken } from "../helpers/testUtils";
import { SupervisorSchema } from "../../api/models/supervisorModel";

describe("Account Settings Controller", () => {
    let app: Express;
    let testToken: string;
    let supervisorId: string;

    beforeEach(async () => {
        // Clear database
        await SupervisorSchema.deleteMany({});

        // Create test supervisor
        const supervisor = await createTestSupervisor();
        supervisorId = supervisor._id.toString();
        testToken = generateTestToken(supervisorId);

        // Setup Express app
        app = express();
        app.use(express.json());
        app.post("/account-settings", accountSettingsController.save);
        app.get("/account-settings", accountSettingsController.get);
        app.get("/account-settings/all", accountSettingsController.getAllSupervisor);
    });

    describe("POST /account-settings", () => {
        it("should save account settings successfully", async () => {
            const updateData = {
                firstName: "Updated",
                lastName: "Name",
                phone: "+49987654321",
                priceForSingle: 120,
                priceForGroup: 90,
            };

            const response = await request(app)
                .post("/account-settings")
                .set("x-access-token", testToken)
                .send(updateData);

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);
            expect(response.body.data).toBeDefined();
            expect(response.body.data.firstName).toBe("Updated");
            expect(response.body.data.lastName).toBe("Name");
        });

        it("should update personal information", async () => {
            const updateData = {
                salutation: "Frau",
                title: "Prof. Dr.",
                firstName: "Jane",
                lastName: "Doe",
            };

            const response = await request(app)
                .post("/account-settings")
                .set("x-access-token", testToken)
                .send(updateData);

            expect(response.status).toBe(200);
            expect(response.body.data.salutation).toBe("Frau");
            expect(response.body.data.title).toBe("Prof. Dr.");
            expect(response.body.data.firstName).toBe("Jane");
        });

        it("should update address information", async () => {
            const updateData = {
                streetAndHouseNumber: "Neue Straße 99",
                postalCode: "54321",
                city: "München",
                country: "Deutschland",
            };

            const response = await request(app)
                .post("/account-settings")
                .set("x-access-token", testToken)
                .send(updateData);

            expect(response.status).toBe(200);
            expect(response.body.data.streetAndHouseNumber).toBe("Neue Straße 99");
            expect(response.body.data.city).toBe("München");
        });

        it("should update banking information", async () => {
            const updateData = {
                bankName: "New Bank",
                bic: "NEWBIC12",
                iban: "DE12345678901234567890",
            };

            const response = await request(app)
                .post("/account-settings")
                .set("x-access-token", testToken)
                .send(updateData);

            expect(response.status).toBe(200);
            expect(response.body.data.bankName).toBe("New Bank");
            expect(response.body.data.bic).toBe("NEWBIC12");
            expect(response.body.data.iban).toBe("DE12345678901234567890");
        });

        it("should update pricing information", async () => {
            const updateData = {
                priceForSingle: 150,
                priceForGroup: 100,
                standardSalesTax: "19",
            };

            const response = await request(app)
                .post("/account-settings")
                .set("x-access-token", testToken)
                .send(updateData);

            expect(response.status).toBe(200);
            expect(response.body.data.priceForSingle).toBe(150);
            expect(response.body.data.priceForGroup).toBe(100);
        });

        it("should update password if provided", async () => {
            const updateData = {
                password: "NewSecurePassword123!",
            };

            const response = await request(app)
                .post("/account-settings")
                .set("x-access-token", testToken)
                .send(updateData);

            expect(response.status).toBe(200);
            expect(response.body.data.password).toBeDefined();
            expect(response.body.data.password).not.toBe("NewSecurePassword123!"); // Should be hashed
        });

        it("should return error without authentication token", async () => {
            const response = await request(app).post("/account-settings").send({
                firstName: "Test",
            });

            expect(response.status).toBe(500);
        });

        it("should return error for invalid token", async () => {
            const response = await request(app).post("/account-settings").set("x-access-token", "invalid-token").send({
                firstName: "Test",
            });

            expect(response.status).toBe(500);
        });

        it("should return error for non-existent user", async () => {
            const nonExistentId = "507f1f77bcf86cd799439011";
            const invalidToken = generateTestToken(nonExistentId);

            const response = await request(app).post("/account-settings").set("x-access-token", invalidToken).send({
                firstName: "Test",
            });

            expect(response.status).toBe(400);
            expect(response.body.status_code).toBe(400);
        });

        it("should handle partial updates", async () => {
            const response = await request(app).post("/account-settings").set("x-access-token", testToken).send({
                phone: "+49111222333",
            });

            expect(response.status).toBe(200);
            expect(response.body.data.phone).toBe("+49111222333");
            // Other fields should remain unchanged
            expect(response.body.data.firstName).toBe("Test");
        });
    });

    describe("GET /account-settings", () => {
        it("should get account settings successfully", async () => {
            const response = await request(app).get("/account-settings").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);
            expect(response.body.data).toBeDefined();
            expect(response.body.data._id).toBe(supervisorId);
            expect(response.body.data.email).toBe("test@example.com");
        });

        it("should return user data without sensitive fields", async () => {
            const response = await request(app).get("/account-settings").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.data.password).toBeUndefined();
            expect(response.body.data.token).toBeUndefined();
        });

        it("should return error without authentication token", async () => {
            const response = await request(app).get("/account-settings");

            expect(response.status).toBe(500);
        });

        it("should return error for invalid token", async () => {
            const response = await request(app).get("/account-settings").set("x-access-token", "invalid-token");

            expect(response.status).toBe(500);
        });

        it("should return error for non-existent user", async () => {
            const nonExistentId = "507f1f77bcf86cd799439011";
            const invalidToken = generateTestToken(nonExistentId);

            const response = await request(app).get("/account-settings").set("x-access-token", invalidToken);

            expect(response.status).toBe(400);
            expect(response.body.status_code).toBe(400);
        });
    });

    describe("GET /account-settings/all", () => {
        beforeEach(async () => {
            // Create multiple supervisors
            await createTestSupervisor({ email: "supervisor1@test.com", status: 1 });
            await createTestSupervisor({ email: "supervisor2@test.com", status: 1 });
            await createTestSupervisor({ email: "supervisor3@test.com", status: 0 }); // Pending
        });

        it("should get all supervisors", async () => {
            const response = await request(app).get("/account-settings/all").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);
            expect(response.body.data).toBeDefined();
            expect(Array.isArray(response.body.data)).toBe(true);
            expect(response.body.data.length).toBeGreaterThan(0);
        });

        it("should return active supervisors", async () => {
            const response = await request(app).get("/account-settings/all").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            const activeSupervisors = response.body.data.filter((s: any) => s.status === 1);
            expect(activeSupervisors.length).toBeGreaterThanOrEqual(2);
        });

        it("should not include sensitive data in response", async () => {
            const response = await request(app).get("/account-settings/all").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            response.body.data.forEach((supervisor: any) => {
                expect(supervisor.password).toBeUndefined();
                expect(supervisor.token).toBeUndefined();
            });
        });

        it("should work without authentication token (public endpoint)", async () => {
            const response = await request(app).get("/account-settings/all");

            expect(response.status).toBe(200);
            expect(response.body.data).toBeDefined();
        });
    });
});
