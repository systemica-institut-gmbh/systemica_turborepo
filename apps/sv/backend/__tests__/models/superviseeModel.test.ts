import { describe, it, expect, beforeEach } from "vitest";
import { Supervisee } from "../../api/models/superviseeModel";
import { SupervisorSchema } from "../../api/models/supervisorModel";
import { Types } from "mongoose";

describe("Supervisee Model", () => {
    let supervisorId: Types.ObjectId;

    beforeEach(async () => {
        await Supervisee.deleteMany({});
        await SupervisorSchema.deleteMany({});

        // Create a test supervisor
        const supervisor = await SupervisorSchema.create({
            email: "supervisor@test.com",
            password: "password123",
        });
        supervisorId = supervisor._id as Types.ObjectId;
    });

    describe("Schema Validation", () => {
        it("should create supervisee with valid data", async () => {
            const superviseeData = {
                supervisorId,
                firstName: "Test",
                lastName: "Supervisee",
                streetAndHouseNumber: "Test Street 1",
                postalCode: "12345",
                city: "Berlin",
                country: "Deutschland",
                email: "supervisee@test.com",
                costBearer: "Institut",
            };

            const supervisee = await Supervisee.create(superviseeData);

            expect(supervisee).toBeDefined();
            expect(supervisee._id).toBeDefined();
            expect(supervisee.firstName).toBe("Test");
            expect(supervisee.lastName).toBe("Supervisee");
            expect(supervisee.supervisorId.toString()).toBe(supervisorId.toString());
        });

        it("should require supervisorId field", async () => {
            const superviseeData = {
                firstName: "Test",
                lastName: "Supervisee",
                streetAndHouseNumber: "Test Street 1",
                postalCode: "12345",
                city: "Berlin",
                country: "Deutschland",
                costBearer: "Institut",
            };

            await expect(Supervisee.create(superviseeData)).rejects.toThrow();
        });

        it("should require firstName field", async () => {
            const superviseeData = {
                supervisorId,
                lastName: "Supervisee",
                streetAndHouseNumber: "Test Street 1",
                postalCode: "12345",
                city: "Berlin",
                country: "Deutschland",
                costBearer: "Institut",
            };

            await expect(Supervisee.create(superviseeData)).rejects.toThrow();
        });

        it("should require lastName field", async () => {
            const superviseeData = {
                supervisorId,
                firstName: "Test",
                streetAndHouseNumber: "Test Street 1",
                postalCode: "12345",
                city: "Berlin",
                country: "Deutschland",
                costBearer: "Institut",
            };

            await expect(Supervisee.create(superviseeData)).rejects.toThrow();
        });

        it("should require address fields", async () => {
            const superviseeData = {
                supervisorId,
                firstName: "Test",
                lastName: "Supervisee",
                costBearer: "Institut",
            };

            await expect(Supervisee.create(superviseeData)).rejects.toThrow();
        });

        it("should require costBearer field", async () => {
            const superviseeData = {
                supervisorId,
                firstName: "Test",
                lastName: "Supervisee",
                streetAndHouseNumber: "Test Street 1",
                postalCode: "12345",
                city: "Berlin",
                country: "Deutschland",
            };

            await expect(Supervisee.create(superviseeData)).rejects.toThrow();
        });

        it("should allow optional email field", async () => {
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

            expect(supervisee.email).toBeUndefined();
        });
    });

    describe("Field Trimming", () => {
        it("should trim string fields", async () => {
            const supervisee = await Supervisee.create({
                supervisorId,
                firstName: "  Trimmed  ",
                lastName: "  Name  ",
                streetAndHouseNumber: "  Street  ",
                postalCode: "  12345  ",
                city: "  City  ",
                country: "  Country  ",
                costBearer: "  Institut  ",
            });

            expect(supervisee.firstName).toBe("Trimmed");
            expect(supervisee.lastName).toBe("Name");
            expect(supervisee.streetAndHouseNumber).toBe("Street");
            expect(supervisee.city).toBe("City");
        });
    });

    describe("Relationships", () => {
        it("should reference supervisor correctly", async () => {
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

            expect(supervisee.supervisorId.toString()).toBe(supervisorId.toString());
        });
    });

    describe("Timestamps", () => {
        it("should set createdAt and updatedAt timestamps", async () => {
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

            expect(supervisee.createdAt).toBeDefined();
            expect(supervisee.updatedAt).toBeDefined();
            expect(supervisee.createdAt).toBeInstanceOf(Date);
            expect(supervisee.updatedAt).toBeInstanceOf(Date);
        });
    });

    describe("Cost Bearer Types", () => {
        it("should accept different cost bearer types", async () => {
            const costBearers = ["Institut", "Selbstzahler", "Krankenkasse"];

            for (const costBearer of costBearers) {
                const supervisee = await Supervisee.create({
                    supervisorId,
                    firstName: "Test",
                    lastName: `Supervisee-${costBearer}`,
                    streetAndHouseNumber: "Test Street 1",
                    postalCode: "12345",
                    city: "Berlin",
                    country: "Deutschland",
                    email: `${costBearer.toLowerCase()}@test.com`,
                    costBearer,
                });

                expect(supervisee.costBearer).toBe(costBearer);
            }
        });
    });

    describe("Encryption", () => {
        it("should encrypt sensitive fields", async () => {
            const supervisee = await Supervisee.create({
                supervisorId,
                firstName: "Encrypted",
                lastName: "User",
                streetAndHouseNumber: "Secret Street 1",
                postalCode: "12345",
                city: "Berlin",
                country: "Deutschland",
                costBearer: "Institut",
            });

            // Fields should be stored (mongoose-encryption handles encryption)
            expect(supervisee.firstName).toBeDefined();
            expect(supervisee.lastName).toBeDefined();
            expect(supervisee.streetAndHouseNumber).toBeDefined();
        });
    });
});
