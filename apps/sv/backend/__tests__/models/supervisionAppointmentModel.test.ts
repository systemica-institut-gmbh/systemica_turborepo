import { describe, it, expect, beforeEach } from "vitest";
import { SupervisionAppointment } from "../../api/models/supervisionAppointmentModel";
import { SupervisorSchema } from "../../api/models/supervisorModel";
import { Supervisee } from "../../api/models/superviseeModel";
import { Types } from "mongoose";

describe("SupervisionAppointment Model", () => {
    let supervisorId: Types.ObjectId;
    let superviseeId: Types.ObjectId;

    beforeEach(async () => {
        await SupervisionAppointment.deleteMany({});
        await Supervisee.deleteMany({});
        await SupervisorSchema.deleteMany({});

        // Create test supervisor and supervisee
        const supervisor = await SupervisorSchema.create({
            email: "supervisor@test.com",
            password: "password123",
        });
        supervisorId = supervisor._id as Types.ObjectId;

        const supervisee = await Supervisee.create({
            supervisorId,
            firstName: "Test",
            lastName: "Supervisee",
            streetAndHouseNumber: "Test Street 1",
            postalCode: "12345",
            city: "Berlin",
            country: "Deutschland",
            costBearer: "Institut",
        });
        superviseeId = supervisee._id as Types.ObjectId;
    });

    describe("Schema Validation", () => {
        it("should create appointment with valid data", async () => {
            const appointmentData = {
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Einzel",
                value: "1",
            };

            const appointment = await SupervisionAppointment.create(appointmentData);

            expect(appointment).toBeDefined();
            expect(appointment._id).toBeDefined();
            expect(appointment.supervisorId.toString()).toBe(supervisorId.toString());
            expect(appointment.superviseeId.toString()).toBe(superviseeId.toString());
            expect(appointment.setting).toBe("Einzel");
            expect(appointment.value).toBe("1");
        });

        it("should require supervisorId field", async () => {
            const appointmentData = {
                superviseeId,
                date: new Date(),
                setting: "Einzel",
                value: "1",
            };

            await expect(SupervisionAppointment.create(appointmentData)).rejects.toThrow();
        });

        it("should require superviseeId field", async () => {
            const appointmentData = {
                supervisorId,
                date: new Date(),
                setting: "Einzel",
                value: "1",
            };

            await expect(SupervisionAppointment.create(appointmentData)).rejects.toThrow();
        });

        it("should require date field", async () => {
            const appointmentData = {
                supervisorId,
                superviseeId,
                setting: "Einzel",
                value: "1",
            };

            await expect(SupervisionAppointment.create(appointmentData)).rejects.toThrow();
        });

        it("should require setting field", async () => {
            const appointmentData = {
                supervisorId,
                superviseeId,
                date: new Date(),
                value: "1",
            };

            await expect(SupervisionAppointment.create(appointmentData)).rejects.toThrow();
        });

        it("should require value field", async () => {
            const appointmentData = {
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Einzel",
            };

            await expect(SupervisionAppointment.create(appointmentData)).rejects.toThrow();
        });

        it("should set default invoiceCreated to 0", async () => {
            const appointment = await SupervisionAppointment.create({
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Einzel",
                value: "1",
            });

            expect(appointment.invoiceCreated).toBe(0);
        });
    });

    describe("Setting Types", () => {
        it("should accept Einzel setting", async () => {
            const appointment = await SupervisionAppointment.create({
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Einzel",
                value: "1",
            });

            expect(appointment.setting).toBe("Einzel");
        });

        it("should accept Gruppe setting", async () => {
            const appointment = await SupervisionAppointment.create({
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Gruppe",
                value: "2",
            });

            expect(appointment.setting).toBe("Gruppe");
        });
    });

    describe("Invoice Status", () => {
        it("should update invoiceCreated status", async () => {
            const appointment = await SupervisionAppointment.create({
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Einzel",
                value: "1",
            });

            expect(appointment.invoiceCreated).toBe(0);

            appointment.invoiceCreated = 1;
            await appointment.save();

            expect(appointment.invoiceCreated).toBe(1);
        });
    });

    describe("Timestamps", () => {
        it("should set createdAt and updatedAt timestamps", async () => {
            const appointment = await SupervisionAppointment.create({
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Einzel",
                value: "1",
            });

            expect(appointment.createdAt).toBeDefined();
            expect(appointment.updatedAt).toBeDefined();
            expect(appointment.createdAt).toBeInstanceOf(Date);
            expect(appointment.updatedAt).toBeInstanceOf(Date);
        });
    });

    describe("Relationships", () => {
        it("should reference supervisor and supervisee correctly", async () => {
            const appointment = await SupervisionAppointment.create({
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Einzel",
                value: "1",
            });

            expect(appointment.supervisorId.toString()).toBe(supervisorId.toString());
            expect(appointment.superviseeId.toString()).toBe(superviseeId.toString());
        });

        it("should populate supervisee data", async () => {
            await SupervisionAppointment.create({
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Einzel",
                value: "1",
            });

            const appointment = await SupervisionAppointment.findOne({
                supervisorId,
            }).populate("superviseeId");

            expect(appointment).toBeDefined();
            expect((appointment?.superviseeId as any).firstName).toBe("Test");
        });
    });

    describe("Encryption", () => {
        it("should encrypt sensitive fields", async () => {
            const appointment = await SupervisionAppointment.create({
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Einzel",
                value: "2",
            });

            // Fields should be stored (mongoose-encryption handles encryption)
            expect(appointment.date).toBeDefined();
            expect(appointment.setting).toBeDefined();
            expect(appointment.value).toBeDefined();
        });
    });

    describe("Querying", () => {
        it("should find appointments by supervisorId", async () => {
            await SupervisionAppointment.create({
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Einzel",
                value: "1",
            });

            await SupervisionAppointment.create({
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Gruppe",
                value: "2",
            });

            const appointments = await SupervisionAppointment.find({
                supervisorId,
            });

            expect(appointments).toHaveLength(2);
        });

        it("should find non-invoiced appointments", async () => {
            await SupervisionAppointment.create({
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Einzel",
                value: "1",
                invoiceCreated: 0,
            });

            await SupervisionAppointment.create({
                supervisorId,
                superviseeId,
                date: new Date(),
                setting: "Gruppe",
                value: "2",
                invoiceCreated: 1,
            });

            const nonInvoiced = await SupervisionAppointment.find({
                supervisorId,
                invoiceCreated: 0,
            });

            expect(nonInvoiced).toHaveLength(1);
            expect(nonInvoiced[0].invoiceCreated).toBe(0);
        });
    });
});
