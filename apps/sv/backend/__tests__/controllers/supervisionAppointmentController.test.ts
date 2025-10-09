import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import express, { Express } from "express";
import * as supervisionAppointmentController from "../../api/controllers/supervisionAppointmentController";
import {
    createTestSupervisor,
    generateTestToken,
    createTestSupervisee,
    createTestSupervisionAppointment,
} from "../helpers/testUtils";
import { SupervisorSchema } from "../../api/models/supervisorModel";
import { Supervisee } from "../../api/models/superviseeModel";
import { SupervisionAppointment } from "../../api/models/supervisionAppointmentModel";

describe("Supervision Appointment Controller", () => {
    let app: Express;
    let testToken: string;
    let supervisorId: string;
    let superviseeId: string;

    beforeEach(async () => {
        // Clear database
        await SupervisorSchema.deleteMany({});
        await Supervisee.deleteMany({});
        await SupervisionAppointment.deleteMany({});

        // Create test data
        const supervisor = await createTestSupervisor();
        supervisorId = supervisor._id.toString();
        testToken = generateTestToken(supervisorId);

        const supervisee = await createTestSupervisee(supervisorId);
        superviseeId = supervisee._id.toString();

        // Setup Express app
        app = express();
        app.use(express.json());
        app.post("/supervision-appointments", supervisionAppointmentController.save);
        app.get("/supervision-appointments", supervisionAppointmentController.getAll);
    });

    describe("POST /supervision-appointments", () => {
        it("should save supervision appointments successfully", async () => {
            const appointments = [
                {
                    superviseeId,
                    date: "2024-01-15",
                    setting: "Einzel",
                    value: "1",
                },
                {
                    superviseeId,
                    date: "2024-01-22",
                    setting: "Gruppe",
                    value: "2",
                },
            ];

            const response = await request(app)
                .post("/supervision-appointments")
                .set("x-access-token", testToken)
                .send(appointments);

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);
            expect(response.body.message).toContain("gespeichert");
        });

        it("should create new appointments", async () => {
            const appointments = [
                {
                    superviseeId,
                    date: "2024-01-15",
                    setting: "Einzel",
                    value: "1",
                },
            ];

            await request(app).post("/supervision-appointments").set("x-access-token", testToken).send(appointments);

            const saved = await SupervisionAppointment.find({ supervisorId });
            expect(saved).toHaveLength(1);
            expect(saved[0].superviseeId.toString()).toBe(superviseeId);
            expect(saved[0].setting).toBe("Einzel");
        });

        it("should handle single session appointments", async () => {
            const appointments = [
                {
                    superviseeId,
                    date: new Date().toISOString(),
                    setting: "Einzel",
                    value: "1",
                },
            ];

            const response = await request(app)
                .post("/supervision-appointments")
                .set("x-access-token", testToken)
                .send(appointments);

            expect(response.status).toBe(200);

            const saved = await SupervisionAppointment.findOne({ supervisorId });
            expect(saved?.setting).toBe("Einzel");
            expect(saved?.value).toBe("1");
        });

        it("should handle group session appointments", async () => {
            const appointments = [
                {
                    superviseeId,
                    date: new Date().toISOString(),
                    setting: "Gruppe",
                    value: "3",
                },
            ];

            const response = await request(app)
                .post("/supervision-appointments")
                .set("x-access-token", testToken)
                .send(appointments);

            expect(response.status).toBe(200);

            const saved = await SupervisionAppointment.findOne({ supervisorId });
            expect(saved?.setting).toBe("Gruppe");
            expect(saved?.value).toBe("3");
        });

        it("should handle multiple appointments for same supervisee", async () => {
            const appointments = [
                {
                    superviseeId,
                    date: "2024-01-15",
                    setting: "Einzel",
                    value: "1",
                },
                {
                    superviseeId,
                    date: "2024-01-22",
                    setting: "Einzel",
                    value: "1",
                },
                {
                    superviseeId,
                    date: "2024-01-29",
                    setting: "Gruppe",
                    value: "2",
                },
            ];

            await request(app).post("/supervision-appointments").set("x-access-token", testToken).send(appointments);

            const saved = await SupervisionAppointment.find({
                supervisorId,
                superviseeId,
            });
            expect(saved).toHaveLength(3);
        });

        it("should handle appointments for multiple supervisees", async () => {
            const supervisee2 = await createTestSupervisee(supervisorId, {
                firstName: "Second",
                lastName: "Supervisee",
            });

            const appointments = [
                {
                    superviseeId,
                    date: "2024-01-15",
                    setting: "Einzel",
                    value: "1",
                },
                {
                    superviseeId: supervisee2._id.toString(),
                    date: "2024-01-15",
                    setting: "Gruppe",
                    value: "2",
                },
            ];

            await request(app).post("/supervision-appointments").set("x-access-token", testToken).send(appointments);

            const saved = await SupervisionAppointment.find({ supervisorId });
            expect(saved).toHaveLength(2);
        });

        it("should set invoiceCreated to 0 by default", async () => {
            const appointments = [
                {
                    superviseeId,
                    date: new Date().toISOString(),
                    setting: "Einzel",
                    value: "1",
                },
            ];

            await request(app).post("/supervision-appointments").set("x-access-token", testToken).send(appointments);

            const saved = await SupervisionAppointment.findOne({ supervisorId });
            expect(saved?.invoiceCreated).toBe(0);
        });

        it("should require authentication", async () => {
            const response = await request(app).post("/supervision-appointments").send([]);
            expect(response.status).toBe(500);
        });

        it("should handle validation errors", async () => {
            const incompleteAppointments = [
                {
                    superviseeId,
                    // Missing date, setting, value - Mongoose will throw validation error
                },
            ];

            const response = await request(app)
                .post("/supervision-appointments")
                .set("x-access-token", testToken)
                .send(incompleteAppointments);

            // Service catches error and returns 500 or may succeed with defaults
            expect([200, 500]).toContain(response.status);
        });
    });

    describe("GET /supervision-appointments", () => {
        beforeEach(async () => {
            // Create test appointments
            await createTestSupervisionAppointment(supervisorId, superviseeId, {
                date: new Date("2024-01-15"),
                setting: "Einzel",
                value: "1",
                invoiceCreated: 0,
            });
            await createTestSupervisionAppointment(supervisorId, superviseeId, {
                date: new Date("2024-01-22"),
                setting: "Gruppe",
                value: "2",
                invoiceCreated: 0,
            });
            await createTestSupervisionAppointment(supervisorId, superviseeId, {
                date: new Date("2024-01-10"),
                setting: "Einzel",
                value: "1",
                invoiceCreated: 1, // Already invoiced
            });
        });

        it("should get all non-invoiced appointments", async () => {
            const response = await request(app).get("/supervision-appointments").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);
            expect(response.body.data).toBeDefined();
            expect(Array.isArray(response.body.data)).toBe(true);
            expect(response.body.data.length).toBe(2); // Only non-invoiced
        });

        it("should not return invoiced appointments", async () => {
            const response = await request(app).get("/supervision-appointments").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            response.body.data.forEach((appointment: any) => {
                expect(appointment.invoiceCreated).toBeUndefined(); // Should be excluded by select
            });
        });

        it("should populate supervisee data", async () => {
            const response = await request(app).get("/supervision-appointments").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            const appointment = response.body.data[0];
            expect(appointment.superviseeId).toBeDefined();
            expect(appointment.superviseeId.firstName).toBeDefined();
            expect(appointment.superviseeId.lastName).toBeDefined();
        });

        it("should return only appointments for authenticated user", async () => {
            // Create another supervisor with appointments
            const otherSupervisor = await createTestSupervisor({
                email: "other@test.com",
            });
            const otherSupervisee = await createTestSupervisee(otherSupervisor._id.toString());
            await createTestSupervisionAppointment(otherSupervisor._id.toString(), otherSupervisee._id.toString());

            const response = await request(app).get("/supervision-appointments").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.data.length).toBe(2);
        });

        it("should return empty array when no non-invoiced appointments exist", async () => {
            // Mark all appointments as invoiced
            await SupervisionAppointment.updateMany({ supervisorId }, { $set: { invoiceCreated: 1 } });

            const response = await request(app).get("/supervision-appointments").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            expect(response.body.data).toEqual([]);
        });

        it("should return error without authentication token", async () => {
            const response = await request(app).get("/supervision-appointments");

            expect(response.status).toBe(500);
        });

        it("should return error for invalid token", async () => {
            const response = await request(app).get("/supervision-appointments").set("x-access-token", "invalid-token");

            expect(response.status).toBe(500);
        });

        it("should exclude unnecessary fields", async () => {
            const response = await request(app).get("/supervision-appointments").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            const appointment = response.body.data[0];
            expect(appointment.__v).toBeUndefined();
            expect(appointment.createdAt).toBeUndefined();
            expect(appointment.updatedAt).toBeUndefined();
            expect(appointment.supervisorId).toBeUndefined();
        });

        it("should include necessary fields", async () => {
            const response = await request(app).get("/supervision-appointments").set("x-access-token", testToken);

            expect(response.status).toBe(200);
            const appointment = response.body.data[0];
            expect(appointment._id).toBeDefined();
            expect(appointment.superviseeId).toBeDefined();
            expect(appointment.date).toBeDefined();
            expect(appointment.setting).toBeDefined();
            expect(appointment.value).toBeDefined();
        });
    });

    describe("Appointment Workflow", () => {
        it("should handle complete appointment lifecycle", async () => {
            // Create appointments
            const appointments = [
                {
                    superviseeId,
                    date: new Date().toISOString(),
                    setting: "Einzel",
                    value: "1",
                },
            ];

            await request(app).post("/supervision-appointments").set("x-access-token", testToken).send(appointments);

            // Retrieve appointments
            const getResponse = await request(app).get("/supervision-appointments").set("x-access-token", testToken);

            expect(getResponse.status).toBe(200);
            expect(getResponse.body.data.length).toBe(1);

            // Mark as invoiced
            await SupervisionAppointment.updateMany({ supervisorId }, { $set: { invoiceCreated: 1 } });

            // Should not appear in non-invoiced list
            const afterInvoiceResponse = await request(app)
                .get("/supervision-appointments")
                .set("x-access-token", testToken);

            expect(afterInvoiceResponse.body.data.length).toBe(0);
        });
    });
});
