import { describe, it, expect, beforeEach, vi } from "vitest";
import request from "supertest";
import express, { Express } from "express";
import * as invoiceController from "../../api/controllers/invoiceController";
import {
    createTestSupervisor,
    generateTestToken,
    createTestSupervisee,
    createMultipleTestAppointments,
} from "../helpers/testUtils";
import { SupervisorSchema } from "../../api/models/supervisorModel";
import { Supervisee } from "../../api/models/superviseeModel";
import { SupervisionAppointment } from "../../api/models/supervisionAppointmentModel";
import { SupervisionAppointmentSummary } from "../../api/models/supervisionAppointmentSummaryModel";
import { SupervisionAppointmentHistory } from "../../api/models/supervisionAppointmentHistoryModel";

describe("Invoice Controller", () => {
    let app: Express;
    let testToken: string;
    let supervisorId: string;
    let superviseeId: string;

    beforeEach(async () => {
        // Clear database
        await SupervisorSchema.deleteMany({});
        await Supervisee.deleteMany({});
        await SupervisionAppointment.deleteMany({});
        await SupervisionAppointmentSummary.deleteMany({});
        await SupervisionAppointmentHistory.deleteMany({});

        // Create test data with pricing
        const supervisor = await createTestSupervisor({
            priceForSingle: 100,
            priceForGroup: 80,
        });
        supervisorId = supervisor._id.toString();
        testToken = generateTestToken(supervisorId);

        const supervisee = await createTestSupervisee(supervisorId);
        superviseeId = supervisee._id.toString();

        // Setup Express app
        app = express();
        app.use(express.json());
        app.post("/create-invoice", invoiceController.createInvoice);
        app.get("/downloadZip/:id", invoiceController.downloadZip);
        app.get("/getSummary", invoiceController.getSummary);
        app.post("/updateInvoiceName", invoiceController.updateInvoiceName);
        app.post("/testRun", invoiceController.testRunInvoices);
    });

    describe("GET /getSummary", () => {
        it("should get empty summaries for new user", async () => {
            const response = await request(app).get("/getSummary").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);
            expect(response.body.data).toBeDefined();
            expect(response.body.data.list).toEqual([]);
            expect(Array.isArray(response.body.data.supervisionAppointments)).toBe(true);
        });

        it("should return summaries and appointments", async () => {
            // Create appointments
            await createMultipleTestAppointments(supervisorId, superviseeId, 3);

            // Create a summary
            const appointments = await SupervisionAppointment.find({ supervisorId });
            const summary = await SupervisionAppointmentSummary.create({
                supervisorId,
                supervisionAppointmentIds: appointments.map((a) => a._id),
                name: "Test Summary",
            });

            const response = await request(app).get("/getSummary").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.data.list.length).toBe(1);
            expect(response.body.data.list[0].name).toBe("Test Summary");
            expect(response.body.data.supervisionAppointments.length).toBe(3);
        });

        it("should return only summaries for authenticated user", async () => {
            // Create summary for current user
            await SupervisionAppointmentSummary.create({
                supervisorId,
                supervisionAppointmentIds: [],
                name: "My Summary",
            });

            // Create another supervisor and their summary
            const otherSupervisor = await createTestSupervisor({
                email: "other@test.com",
            });
            await SupervisionAppointmentSummary.create({
                supervisorId: otherSupervisor._id,
                supervisionAppointmentIds: [],
                name: "Other Summary",
            });

            const response = await request(app).get("/getSummary").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.data.list.length).toBe(1);
            expect(response.body.data.list[0].name).toBe("My Summary");
        });

        it("should sort summaries by creation date (newest first)", async () => {
            await SupervisionAppointmentSummary.create({
                supervisorId,
                supervisionAppointmentIds: [],
                name: "First",
                createdAt: new Date("2024-01-01"),
            });

            await SupervisionAppointmentSummary.create({
                supervisorId,
                supervisionAppointmentIds: [],
                name: "Second",
                createdAt: new Date("2024-01-02"),
            });

            const response = await request(app).get("/getSummary").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.data.list[0].name).toBe("Second");
            expect(response.body.data.list[1].name).toBe("First");
        });

        it("should return error without authentication", async () => {
            const response = await request(app).get("/getSummary");

            expect(response.status).toBe(500);
        });
    });

    describe("POST /updateInvoiceName", () => {
        let summaryId: string;

        beforeEach(async () => {
            const summary = await SupervisionAppointmentSummary.create({
                supervisorId,
                supervisionAppointmentIds: [],
                name: "Original Name",
            });
            summaryId = summary._id.toString();
        });

        it("should update invoice name successfully", async () => {
            const response = await request(app).post("/updateInvoiceName").set("x-access-token", testToken).send({
                summaryId,
                name: "Updated Name",
            });

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);

            const updated = await SupervisionAppointmentSummary.findById(summaryId);
            expect(updated?.name).toBe("Updated Name");
        });

        it("should handle non-existent summary ID gracefully", async () => {
            const response = await request(app).post("/updateInvoiceName").set("x-access-token", testToken).send({
                summaryId: "507f1f77bcf86cd799439011",
                name: "New Name",
            });

            expect(response.status).toBe(200); // Still returns 200 even if not found
        });

        it("should accept update without validation", async () => {
            const response = await request(app).post("/updateInvoiceName").set("x-access-token", testToken).send({
                summaryId,
                // Missing name - controller doesn't validate
            });

            // Controller accepts undefined name, doesn't validate
            expect(response.status).toBe(200);
        });
    });

    describe("POST /create-invoice", () => {
        beforeEach(async () => {
            // Create non-invoiced appointments
            await createMultipleTestAppointments(supervisorId, superviseeId, 3);
        });

        it("should return error when no appointments exist", async () => {
            // Clear all appointments
            await SupervisionAppointment.deleteMany({});

            const response = await request(app).post("/create-invoice").set("x-access-token", testToken).send({
                name: "Test Invoice",
            });

            expect(response.status).toBe(200);
            expect(response.body.message).toContain("Supervisionstermine");
        });

        it("should validate name parameter", async () => {
            const response = await request(app).post("/create-invoice").set("x-access-token", testToken).send({
                // Missing name
            });

            expect(response.status).toBe(500);
        });

        it("should require authentication", async () => {
            const response = await request(app).post("/create-invoice").send({
                name: "Test Invoice",
            });

            expect(response.status).toBe(500);
        });
    });

    describe("POST /testRun", () => {
        beforeEach(async () => {
            // Create non-invoiced appointments
            await createMultipleTestAppointments(supervisorId, superviseeId, 3);
        });

        it("should return error when no appointments exist", async () => {
            // Clear all appointments
            await SupervisionAppointment.deleteMany({});

            const response = await request(app).post("/testRun").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.message).toContain("Keine Rechnungen");
        });

        it("should require authentication", async () => {
            const response = await request(app).post("/testRun");

            expect(response.status).toBe(500);
        });
    });

    describe("GET /downloadZip/:id", () => {
        let summaryId: string;

        beforeEach(async () => {
            const appointments = await createMultipleTestAppointments(supervisorId, superviseeId, 2);

            const summary = await SupervisionAppointmentSummary.create({
                supervisorId,
                supervisionAppointmentIds: appointments.map((a) => a._id),
                name: "Download Test",
            });
            summaryId = summary._id.toString();
        });

        it("should return error for non-existent summary", async () => {
            const response = await request(app)
                .get("/downloadZip/507f1f77bcf86cd799439011")
                .set("x-access-token", testToken);

            expect(response.status).toBe(404);
            expect(response.body.status_code).toBe(404);
        });

        it("should require authentication", async () => {
            const response = await request(app).get(`/downloadZip/${summaryId}`);

            expect(response.status).toBe(500);
        });

        it("should validate summary ID format", async () => {
            const response = await request(app).get("/downloadZip/invalid-id").set("x-access-token", testToken);

            expect(response.status).toBeGreaterThanOrEqual(400);
        });
    });

    describe("Invoice Number Generation", () => {
        it("should store invoice history", async () => {
            const today = new Date();
            const year = today.getFullYear().toString().slice(-2);
            const month = (today.getMonth() + 1).toString().padStart(2, "0");
            const day = today.getDate().toString().padStart(2, "0");
            const expectedPrefix = `SV${year}${month}${day}`;

            // Create a summary first (required field)
            const summary = await SupervisionAppointmentSummary.create({
                supervisorId,
                supervisionAppointmentIds: [],
                name: "Test",
            });

            // Create history entry
            await SupervisionAppointmentHistory.create({
                supervisorId,
                superviseeId,
                supervisionAppointmentSummaryId: summary._id,
                invoiceNumber: `${expectedPrefix}01`,
                invoiceDate: today,
                supervisorData: {},
                superviseeData: {},
            });

            const histories = await SupervisionAppointmentHistory.find({});
            expect(histories[0].invoiceNumber).toContain(expectedPrefix);
        });
    });

    describe("Error Handling", () => {
        it("should handle database errors gracefully", async () => {
            vi.spyOn(SupervisionAppointment, "find").mockRejectedValueOnce(new Error("Database error"));

            const response = await request(app).post("/create-invoice").set("x-access-token", testToken).send({
                name: "Test Invoice",
            });

            expect(response.status).toBe(500);
            expect(response.body.status_code).toBe(500);
        });

        it("should handle invalid token gracefully", async () => {
            const response = await request(app).get("/getSummary").set("x-access-token", "invalid-token");

            expect(response.status).toBe(500);
        });
    });
});
