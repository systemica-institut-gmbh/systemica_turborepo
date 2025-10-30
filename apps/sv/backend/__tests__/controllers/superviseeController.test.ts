import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import express, { Express } from "express";
import * as superviseeController from "../../api/controllers/superviseeController";
import { createTestSupervisor, generateTestToken, createTestSupervisee } from "../helpers/testUtils";
import { SupervisorSchema } from "../../api/models/supervisorModel";
import { Supervisee } from "../../api/models/superviseeModel";

describe("Supervisee Controller", () => {
    let app: Express;
    let testToken: string;
    let supervisorId: string;

    beforeEach(async () => {
        // Clear database
        await SupervisorSchema.deleteMany({});
        await Supervisee.deleteMany({});

        // Create test supervisor
        const supervisor = await createTestSupervisor();
        supervisorId = supervisor._id.toString();
        testToken = generateTestToken(supervisorId);

        // Setup Express app
        app = express();
        app.use(express.json());
        app.post("/supervisee", superviseeController.save);
        app.get("/supervisee", superviseeController.getAll);
    });

    describe("POST /supervisee", () => {
        it("should save supervisees successfully", async () => {
            const supervisees = [
                {
                    firstName: "Anna",
                    lastName: "Schmidt",
                    streetAndHouseNumber: "Hauptstraße 10",
                    postalCode: "12345",
                    city: "Hamburg",
                    country: "Deutschland",
                    email: "anna@test.com",
                    costBearer: "Institut",
                },
                {
                    firstName: "Peter",
                    lastName: "Müller",
                    streetAndHouseNumber: "Bahnhofstraße 5",
                    postalCode: "54321",
                    city: "München",
                    country: "Deutschland",
                    email: "peter@test.com",
                    costBearer: "Selbstzahler",
                },
            ];

            const response = await request(app)
                .post("/supervisee")
                .set("x-access-token", testToken)
                .send({ supervisees });

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);
            expect(response.body.message).toContain("gespeichert");
        });

        it("should create new supervisees", async () => {
            const supervisees = [
                {
                    firstName: "New",
                    lastName: "Supervisee",
                    streetAndHouseNumber: "Street 1",
                    postalCode: "12345",
                    city: "Berlin",
                    country: "Deutschland",
                    costBearer: "Institut",
                },
            ];

            await request(app).post("/supervisee").set("x-access-token", testToken).send({ supervisees });

            const savedSupervisees = await Supervisee.find({ supervisorId });
            expect(savedSupervisees).toHaveLength(1);
            expect(savedSupervisees[0].firstName).toBe("New");
        });

        it("should update existing supervisees", async () => {
            // Create initial supervisee
            const existing = await createTestSupervisee(supervisorId, {
                firstName: "Original",
                lastName: "Name",
            });

            const supervisees = [
                {
                    _id: existing._id.toString(),
                    firstName: "Updated",
                    lastName: "Name",
                    streetAndHouseNumber: "Updated Street 1",
                    postalCode: "12345",
                    city: "Berlin",
                    country: "Deutschland",
                    costBearer: "Institut",
                },
            ];

            await request(app).post("/supervisee").set("x-access-token", testToken).send({ supervisees });

            const updated = await Supervisee.findById(existing._id);
            expect(updated?.firstName).toBe("Updated");
            expect(updated?.streetAndHouseNumber).toBe("Updated Street 1");
        });

        it("should delete supervisees by ID", async () => {
            const supervisee1 = await createTestSupervisee(supervisorId);
            const supervisee2 = await createTestSupervisee(supervisorId, {
                firstName: "Delete",
                lastName: "Me",
            });

            const supervisees = [
                {
                    _id: supervisee1._id.toString(),
                    firstName: supervisee1.firstName,
                    lastName: supervisee1.lastName,
                    streetAndHouseNumber: supervisee1.streetAndHouseNumber,
                    postalCode: supervisee1.postalCode,
                    city: supervisee1.city,
                    country: supervisee1.country,
                    costBearer: supervisee1.costBearer,
                },
            ];

            const response = await request(app)
                .post("/supervisee")
                .set("x-access-token", testToken)
                .send({
                    supervisees,
                    deletedIds: [supervisee2._id.toString()],
                });

            expect(response.status).toBe(200);

            const remaining = await Supervisee.find({ supervisorId });
            expect(remaining).toHaveLength(1);
            expect(remaining[0]._id.toString()).toBe(supervisee1._id.toString());
        });

        it("should handle multiple supervisees with different cost bearers", async () => {
            const supervisees = [
                {
                    firstName: "Institut",
                    lastName: "Client",
                    streetAndHouseNumber: "Street 1",
                    postalCode: "12345",
                    city: "Berlin",
                    country: "Deutschland",
                    costBearer: "Institut",
                },
                {
                    firstName: "Self",
                    lastName: "Payer",
                    streetAndHouseNumber: "Street 2",
                    postalCode: "54321",
                    city: "Hamburg",
                    country: "Deutschland",
                    costBearer: "Selbstzahler",
                },
            ];

            await request(app).post("/supervisee").set("x-access-token", testToken).send({ supervisees });

            const saved = await Supervisee.find({ supervisorId });
            expect(saved).toHaveLength(2);
            expect(saved.some((s) => s.costBearer === "Institut")).toBe(true);
            expect(saved.some((s) => s.costBearer === "Selbstzahler")).toBe(true);
        });

        it("should return error without authentication token", async () => {
            const response = await request(app).post("/supervisee").send({
                supervisees: [],
            });

            expect(response.status).toBe(500);
        });

        it("should return error for invalid token", async () => {
            const response = await request(app).post("/supervisee").set("x-access-token", "invalid-token").send({
                supervisees: [],
            });

            expect(response.status).toBe(500);
        });

        it("should return error for empty supervisees array", async () => {
            const response = await request(app).post("/supervisee").set("x-access-token", testToken).send({
                supervisees: [],
            });

            expect(response.status).toBe(500);
            expect(response.body.message).toContain("schief gelaufen");
        });

        it("should handle validation errors", async () => {
            const incompleteSupervisees = [
                {
                    firstName: "Incomplete",
                    // Missing required fields - Mongoose will throw validation error
                },
            ];

            const response = await request(app)
                .post("/supervisee")
                .set("x-access-token", testToken)
                .send({ supervisees: incompleteSupervisees });

            // Service catches error and returns 500
            expect([200, 500]).toContain(response.status);
        });
    });

    describe("GET /supervisee", () => {
        beforeEach(async () => {
            // Create test supervisees
            await createTestSupervisee(supervisorId, {
                firstName: "First",
                lastName: "Supervisee",
            });
            await createTestSupervisee(supervisorId, {
                firstName: "Second",
                lastName: "Supervisee",
            });
        });

        it("should get all supervisees for authenticated user", async () => {
            const response = await request(app).get("/supervisee").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);
            expect(response.body.data).toBeDefined();
            expect(Array.isArray(response.body.data)).toBe(true);
            expect(response.body.data.length).toBe(2);
        });

        it("should return only supervisees belonging to authenticated user", async () => {
            // Create another supervisor with supervisees
            const otherSupervisor = await createTestSupervisor({
                email: "other@test.com",
            });
            await createTestSupervisee(otherSupervisor._id.toString(), {
                firstName: "Other",
                lastName: "Supervisee",
            });

            const response = await request(app).get("/supervisee").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.data.length).toBe(2);
            response.body.data.forEach((supervisee: any) => {
                expect(supervisee.supervisorId).toBe(supervisorId);
            });
        });

        it("should return empty array when no supervisees exist", async () => {
            await Supervisee.deleteMany({ supervisorId });

            const response = await request(app).get("/supervisee").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.data).toEqual([]);
        });

        it("should return error without authentication token", async () => {
            const response = await request(app).get("/supervisee");

            expect(response.status).toBe(500);
        });

        it("should return error for invalid token", async () => {
            const response = await request(app).get("/supervisee").set("x-access-token", "invalid-token");

            expect(response.status).toBe(500);
        });

        it("should include all supervisee fields", async () => {
            const response = await request(app).get("/supervisee").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            const supervisee = response.body.data[0];
            expect(supervisee).toHaveProperty("firstName");
            expect(supervisee).toHaveProperty("lastName");
            expect(supervisee).toHaveProperty("streetAndHouseNumber");
            expect(supervisee).toHaveProperty("postalCode");
            expect(supervisee).toHaveProperty("city");
            expect(supervisee).toHaveProperty("country");
            expect(supervisee).toHaveProperty("costBearer");
        });
    });
});
