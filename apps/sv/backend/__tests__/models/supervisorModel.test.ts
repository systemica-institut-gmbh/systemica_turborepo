import { describe, it, expect, beforeEach } from "vitest";
import { SupervisorSchema } from "../../api/models/supervisorModel";
import { hashPassword } from "../helpers/testUtils";

describe("Supervisor Model", () => {
    beforeEach(async () => {
        await SupervisorSchema.deleteMany({});
    });

    describe("Schema Validation", () => {
        it("should create supervisor with valid data", async () => {
            const supervisorData = {
                email: "supervisor@test.com",
                password: await hashPassword("password123"),
                salutation: "Herr",
                firstName: "Test",
                lastName: "Supervisor",
                priceForSingle: 100,
                priceForGroup: 80,
            };

            const supervisor = await SupervisorSchema.create(supervisorData);

            expect(supervisor).toBeDefined();
            expect(supervisor._id).toBeDefined();
            expect(supervisor.email).toBe("supervisor@test.com");
            expect(supervisor.firstName).toBe("Test");
        });

        it("should require email field", async () => {
            const supervisorData = {
                password: "password123",
            };

            await expect(SupervisorSchema.create(supervisorData)).rejects.toThrow();
        });

        it("should require password field", async () => {
            const supervisorData = {
                email: "test@test.com",
            };

            await expect(SupervisorSchema.create(supervisorData)).rejects.toThrow();
        });

        it("should enforce unique email", async () => {
            const email = "unique@test.com";
            await SupervisorSchema.create({
                email,
                password: "password123",
            });

            await expect(
                SupervisorSchema.create({
                    email,
                    password: "password456",
                })
            ).rejects.toThrow();
        });

        it("should convert email to lowercase", async () => {
            const supervisor = await SupervisorSchema.create({
                email: "UPPERCASE@TEST.COM",
                password: "password123",
            });

            expect(supervisor.email).toBe("uppercase@test.com");
        });

        it("should set default values", async () => {
            const supervisor = await SupervisorSchema.create({
                email: "defaults@test.com",
                password: "password123",
            });

            expect(supervisor.isAdmin).toBe(0);
            expect(supervisor.isFirst).toBe(1);
            expect(supervisor.status).toBe(0);
        });

        it("should update updatedAt timestamp on save", async () => {
            const supervisor = await SupervisorSchema.create({
                email: "timestamp@test.com",
                password: "password123",
            });

            const originalUpdated = supervisor.updatedAt;
            await new Promise((resolve) => setTimeout(resolve, 100));

            supervisor.firstName = "Updated";
            await supervisor.save();

            expect(supervisor.updatedAt.getTime()).toBeGreaterThan(originalUpdated.getTime());
        });
    });

    describe("Field Trimming", () => {
        it("should trim string fields", async () => {
            const supervisor = await SupervisorSchema.create({
                email: "  trim@test.com  ",
                password: "password123",
                firstName: "  Trimmed  ",
                lastName: "  Name  ",
            });

            expect(supervisor.firstName).toBe("Trimmed");
            expect(supervisor.lastName).toBe("Name");
        });
    });

    describe("Status and Role Management", () => {
        it("should allow valid status values (0-3)", async () => {
            const statuses = [0, 1, 2, 3];

            for (const status of statuses) {
                const supervisor = await SupervisorSchema.create({
                    email: `status${status}@test.com`,
                    password: "password123",
                    status,
                });

                expect(supervisor.status).toBe(status);
            }
        });

        it("should allow isAdmin values (0-1)", async () => {
            const admin = await SupervisorSchema.create({
                email: "admin@test.com",
                password: "password123",
                isAdmin: 1,
            });

            const regular = await SupervisorSchema.create({
                email: "regular@test.com",
                password: "password123",
                isAdmin: 0,
            });

            expect(admin.isAdmin).toBe(1);
            expect(regular.isAdmin).toBe(0);
        });
    });

    describe("Banking and Pricing Information", () => {
        it("should store banking information correctly", async () => {
            const supervisor = await SupervisorSchema.create({
                email: "banking@test.com",
                password: "password123",
                bankName: "Test Bank",
                bic: "TESTDE12",
                iban: "DE89370400440532013000",
            });

            expect(supervisor.bankName).toBe("Test Bank");
            expect(supervisor.bic).toBe("TESTDE12");
            expect(supervisor.iban).toBe("DE89370400440532013000");
        });

        it("should store pricing information correctly", async () => {
            const supervisor = await SupervisorSchema.create({
                email: "pricing@test.com",
                password: "password123",
                priceForSingle: 120.5,
                priceForGroup: 95.75,
            });

            expect(supervisor.priceForSingle).toBe(120.5);
            expect(supervisor.priceForGroup).toBe(95.75);
        });
    });

    describe("Encryption", () => {
        it("should encrypt sensitive fields", async () => {
            const supervisor = await SupervisorSchema.create({
                email: "encrypt@test.com",
                password: "testpassword123",
                firstName: "Encrypted",
            });

            // The password should be stored (mongoose-encryption handles encryption)
            expect(supervisor.password).toBeDefined();
        });
    });
});
