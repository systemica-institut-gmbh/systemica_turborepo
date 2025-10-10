import { describe, it, expect, beforeEach } from "vitest";
import { createCompleteTestSetup, createTestSupervisor } from "../helpers/testUtils";
import { SupervisorSchema } from "../../api/models/supervisorModel";
import { Supervisee } from "../../api/models/superviseeModel";
import { SupervisionAppointment } from "../../api/models/supervisionAppointmentModel";
import { SupervisionAppointmentSummary } from "../../api/models/supervisionAppointmentSummaryModel";
import bcrypt from "bcryptjs";

describe("Integration Tests - Complete Workflows", () => {
    beforeEach(async () => {
        await SupervisorSchema.deleteMany({});
        await Supervisee.deleteMany({});
        await SupervisionAppointment.deleteMany({});
        await SupervisionAppointmentSummary.deleteMany({});
    });

    describe("User Registration and Authentication Flow", () => {
        it("should complete full registration and login workflow", async () => {
            // Register user
            const hashedPassword = await bcrypt.hash("TestPassword123!", 10);
            const user = await SupervisorSchema.create({
                email: "workflow@test.com",
                password: hashedPassword,
                status: 1,
            });

            expect(user).toBeDefined();
            expect(user.email).toBe("workflow@test.com");

            // Verify password
            const isPasswordValid = await bcrypt.compare("TestPassword123!", user.password);
            expect(isPasswordValid).toBe(true);

            // User should be pending by default but we set it to active
            expect(user.status).toBe(1);
        });

        it("should handle password reset workflow", async () => {
            const user = await createTestSupervisor();

            // Initiate password reset
            const resetToken = "reset-token-" + Date.now();
            user.token = resetToken;
            await user.save();

            expect(user.token).toBe(resetToken);

            // Change password
            const newPassword = await bcrypt.hash("NewPassword123!", 10);
            user.password = newPassword;
            user.token = "";
            await user.save();

            const isNewPasswordValid = await bcrypt.compare("NewPassword123!", user.password);
            expect(isNewPasswordValid).toBe(true);
            expect(user.token).toBe("");
        });
    });

    describe("Supervisee Management Workflow", () => {
        it("should create and manage supervisees", async () => {
            const setup = await createCompleteTestSetup();

            // Verify supervisee creation
            const supervisees = await Supervisee.find({
                supervisorId: setup.supervisor._id,
            });
            expect(supervisees.length).toBeGreaterThan(0);

            // Update supervisee
            const supervisee = supervisees[0];
            supervisee.email = "updated@test.com";
            await supervisee.save();

            const updated = await Supervisee.findById(supervisee._id);
            expect(updated?.email).toBe("updated@test.com");

            // Delete supervisee
            await Supervisee.findByIdAndDelete(supervisee._id);
            const deleted = await Supervisee.findById(supervisee._id);
            expect(deleted).toBeNull();
        });

        it("should handle multiple supervisees for one supervisor", async () => {
            const supervisor = await createTestSupervisor();

            const supervisee1 = await Supervisee.create({
                supervisorId: supervisor._id,
                firstName: "First",
                lastName: "Supervisee",
                streetAndHouseNumber: "Street 1",
                postalCode: "12345",
                city: "Berlin",
                country: "Deutschland",
                costBearer: "Institut",
            });

            const supervisee2 = await Supervisee.create({
                supervisorId: supervisor._id,
                firstName: "Second",
                lastName: "Supervisee",
                streetAndHouseNumber: "Street 2",
                postalCode: "54321",
                city: "Hamburg",
                country: "Deutschland",
                costBearer: "Selbstzahler",
            });

            const supervisees = await Supervisee.find({
                supervisorId: supervisor._id,
            });
            expect(supervisees).toHaveLength(2);
        });
    });

    describe("Supervision Appointment Workflow", () => {
        it("should create and track appointments", async () => {
            const setup = await createCompleteTestSetup();

            // Verify appointments
            const appointments = await SupervisionAppointment.find({
                supervisorId: setup.supervisor._id,
            });
            expect(appointments.length).toBeGreaterThan(0);
            expect(appointments[0].invoiceCreated).toBe(0);
        });

        it("should manage appointment lifecycle", async () => {
            const setup = await createCompleteTestSetup();

            // Get non-invoiced appointments
            const nonInvoiced = await SupervisionAppointment.find({
                supervisorId: setup.supervisor._id,
                invoiceCreated: 0,
            });
            expect(nonInvoiced.length).toBeGreaterThan(0);

            // Mark as invoiced
            await SupervisionAppointment.updateMany(
                { supervisorId: setup.supervisor._id },
                { $set: { invoiceCreated: 1 } }
            );

            // Verify all marked
            const stillNonInvoiced = await SupervisionAppointment.find({
                supervisorId: setup.supervisor._id,
                invoiceCreated: 0,
            });
            expect(stillNonInvoiced).toHaveLength(0);
        });

        it("should handle appointments for multiple supervisees", async () => {
            const setup = await createCompleteTestSetup();

            // Create second supervisee
            const supervisee2 = await Supervisee.create({
                supervisorId: setup.supervisor._id,
                firstName: "Second",
                lastName: "Supervisee",
                streetAndHouseNumber: "Street 2",
                postalCode: "54321",
                city: "Hamburg",
                country: "Deutschland",
                costBearer: "Institut",
            });

            // Create appointments for second supervisee
            await SupervisionAppointment.create({
                supervisorId: setup.supervisor._id,
                superviseeId: supervisee2._id,
                date: new Date(),
                setting: "Gruppe",
                value: "2",
            });

            // Verify appointments for each supervisee
            const supervisee1Appointments = await SupervisionAppointment.find({
                supervisorId: setup.supervisor._id,
                superviseeId: setup.supervisee._id,
            });

            const supervisee2Appointments = await SupervisionAppointment.find({
                supervisorId: setup.supervisor._id,
                superviseeId: supervisee2._id,
            });

            expect(supervisee1Appointments.length).toBeGreaterThan(0);
            expect(supervisee2Appointments.length).toBeGreaterThan(0);
        });
    });

    describe("Invoice Summary Workflow", () => {
        it("should create and manage invoice summaries", async () => {
            const setup = await createCompleteTestSetup();

            // Create summary
            const summary = await SupervisionAppointmentSummary.create({
                supervisorId: setup.supervisor._id,
                supervisionAppointmentIds: setup.appointments.map((a) => a._id),
                name: "January 2024",
            });

            expect(summary).toBeDefined();
            expect(summary.supervisionAppointmentIds).toHaveLength(3);

            // Update summary name
            summary.name = "January 2024 - Updated";
            await summary.save();

            const updated = await SupervisionAppointmentSummary.findById(summary._id);
            expect(updated?.name).toBe("January 2024 - Updated");
        });

        it("should retrieve summaries by supervisor", async () => {
            const setup = await createCompleteTestSetup();

            await SupervisionAppointmentSummary.create({
                supervisorId: setup.supervisor._id,
                supervisionAppointmentIds: [],
                name: "Summary 1",
            });

            await SupervisionAppointmentSummary.create({
                supervisorId: setup.supervisor._id,
                supervisionAppointmentIds: [],
                name: "Summary 2",
            });

            const summaries = await SupervisionAppointmentSummary.find({
                supervisorId: setup.supervisor._id,
            });

            expect(summaries).toHaveLength(2);
        });
    });

    describe("Account Settings Workflow", () => {
        it("should update supervisor account settings", async () => {
            const supervisor = await createTestSupervisor();

            // Update profile information
            supervisor.firstName = "Updated";
            supervisor.lastName = "Name";
            supervisor.phone = "+49987654321";
            await supervisor.save();

            const updated = await SupervisorSchema.findById(supervisor._id);
            expect(updated?.firstName).toBe("Updated");
            expect(updated?.lastName).toBe("Name");
            expect(updated?.phone).toBe("+49987654321");
        });

        it("should update pricing information", async () => {
            const supervisor = await createTestSupervisor();

            supervisor.priceForSingle = 150;
            supervisor.priceForGroup = 120;
            await supervisor.save();

            const updated = await SupervisorSchema.findById(supervisor._id);
            expect(updated?.priceForSingle).toBe(150);
            expect(updated?.priceForGroup).toBe(120);
        });
    });

    describe("Complete Supervision Cycle", () => {
        it("should handle full supervision workflow from registration to invoice", async () => {
            // 1. Create supervisor
            const supervisor = await createTestSupervisor();

            // 2. Create supervisees
            const supervisee1 = await Supervisee.create({
                supervisorId: supervisor._id,
                firstName: "Anna",
                lastName: "Schmidt",
                streetAndHouseNumber: "Street 1",
                postalCode: "12345",
                city: "Berlin",
                country: "Deutschland",
                email: "anna@test.com",
                costBearer: "Institut",
            });

            const supervisee2 = await Supervisee.create({
                supervisorId: supervisor._id,
                firstName: "Peter",
                lastName: "Müller",
                streetAndHouseNumber: "Street 2",
                postalCode: "54321",
                city: "Hamburg",
                country: "Deutschland",
                email: "peter@test.com",
                costBearer: "Selbstzahler",
            });

            // 3. Create supervision appointments
            const appointment1 = await SupervisionAppointment.create({
                supervisorId: supervisor._id,
                superviseeId: supervisee1._id,
                date: new Date("2024-01-15"),
                setting: "Einzel",
                value: "1",
            });

            const appointment2 = await SupervisionAppointment.create({
                supervisorId: supervisor._id,
                superviseeId: supervisee2._id,
                date: new Date("2024-01-22"),
                setting: "Gruppe",
                value: "2",
            });

            // 4. Get non-invoiced appointments
            const nonInvoiced = await SupervisionAppointment.find({
                supervisorId: supervisor._id,
                invoiceCreated: 0,
            });
            expect(nonInvoiced).toHaveLength(2);

            // 5. Create invoice summary
            const summary = await SupervisionAppointmentSummary.create({
                supervisorId: supervisor._id,
                supervisionAppointmentIds: [appointment1._id, appointment2._id],
                name: "January 2024",
            });

            // 6. Mark appointments as invoiced
            await SupervisionAppointment.updateMany(
                { _id: { $in: [appointment1._id, appointment2._id] } },
                { $set: { invoiceCreated: 1 } }
            );

            // 7. Verify workflow completion
            const invoicedAppointments = await SupervisionAppointment.find({
                supervisorId: supervisor._id,
                invoiceCreated: 1,
            });
            expect(invoicedAppointments).toHaveLength(2);

            const savedSummary = await SupervisionAppointmentSummary.findById(summary._id);
            expect(savedSummary).toBeDefined();
            expect(savedSummary?.supervisionAppointmentIds).toHaveLength(2);
        });
    });

    describe("Data Isolation", () => {
        it("should isolate data between different supervisors", async () => {
            // Create two supervisors with their data
            const supervisor1 = await createTestSupervisor({
                email: "supervisor1@test.com",
            });
            const supervisor2 = await createTestSupervisor({
                email: "supervisor2@test.com",
            });

            const supervisee1 = await Supervisee.create({
                supervisorId: supervisor1._id,
                firstName: "Supervisor1",
                lastName: "Client",
                streetAndHouseNumber: "Street 1",
                postalCode: "12345",
                city: "Berlin",
                country: "Deutschland",
                costBearer: "Institut",
            });

            const supervisee2 = await Supervisee.create({
                supervisorId: supervisor2._id,
                firstName: "Supervisor2",
                lastName: "Client",
                streetAndHouseNumber: "Street 2",
                postalCode: "54321",
                city: "Hamburg",
                country: "Deutschland",
                costBearer: "Selbstzahler",
            });

            // Verify data isolation
            const supervisor1Supervisees = await Supervisee.find({
                supervisorId: supervisor1._id,
            });
            const supervisor2Supervisees = await Supervisee.find({
                supervisorId: supervisor2._id,
            });

            expect(supervisor1Supervisees).toHaveLength(1);
            expect(supervisor2Supervisees).toHaveLength(1);
            expect(supervisor1Supervisees[0]._id).not.toBe(supervisor2Supervisees[0]._id);
        });
    });
});
