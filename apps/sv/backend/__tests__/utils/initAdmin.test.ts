import { describe, it, expect, beforeEach, vi } from "vitest";
import { initializeAdmin } from "../../utils/initAdmin";
import { SupervisorSchema } from "../../api/models/supervisorModel";
import * as bcrypt from "bcryptjs";

describe("initializeAdmin", () => {
    const originalEnv = process.env;

    beforeEach(async () => {
        // Clear all supervisors before each test
        await SupervisorSchema.deleteMany({});

        // Reset environment variables
        process.env = { ...originalEnv };

        // Clear console mocks
        vi.clearAllMocks();
    });

    describe("when environment variables are not set", () => {
        it("should skip initialization if ADMIN_EMAIL is not set", async () => {
            delete process.env.ADMIN_EMAIL;
            process.env.ADMIN_PASSWORD = "password123";

            const consoleSpy = vi.spyOn(console, "log");

            await initializeAdmin();

            expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining("Admin credentials not configured"));

            const admins = await SupervisorSchema.find({ isAdmin: 1 });
            expect(admins).toHaveLength(0);
        });

        it("should skip initialization if ADMIN_PASSWORD is not set", async () => {
            process.env.ADMIN_EMAIL = "admin@test.com";
            delete process.env.ADMIN_PASSWORD;

            const consoleSpy = vi.spyOn(console, "log");

            await initializeAdmin();

            expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining("Admin credentials not configured"));

            const admins = await SupervisorSchema.find({ isAdmin: 1 });
            expect(admins).toHaveLength(0);
        });

        it("should skip initialization if both are not set", async () => {
            delete process.env.ADMIN_EMAIL;
            delete process.env.ADMIN_PASSWORD;

            const consoleSpy = vi.spyOn(console, "log");

            await initializeAdmin();

            expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining("Admin credentials not configured"));

            const admins = await SupervisorSchema.find({ isAdmin: 1 });
            expect(admins).toHaveLength(0);
        });
    });

    describe("when no admin exists", () => {
        it("should create a new admin user", async () => {
            process.env.ADMIN_EMAIL = "admin@test.com";
            process.env.ADMIN_PASSWORD = "password123";

            const consoleSpy = vi.spyOn(console, "log");

            await initializeAdmin();

            expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining("created successfully: admin@test.com"));

            const admin = await SupervisorSchema.findOne({
                email: "admin@test.com",
                isAdmin: 1,
            });

            expect(admin).toBeTruthy();
            expect(admin?.email).toBe("admin@test.com");
            expect(admin?.isAdmin).toBe(1);
            expect(admin?.status).toBe(1);

            // Verify password is hashed correctly
            const passwordMatches = await bcrypt.compare("password123", admin!.password);
            expect(passwordMatches).toBe(true);
        });

        it("should lowercase the email", async () => {
            process.env.ADMIN_EMAIL = "Admin@TEST.COM";
            process.env.ADMIN_PASSWORD = "password123";

            await initializeAdmin();

            const admin = await SupervisorSchema.findOne({
                email: "admin@test.com",
                isAdmin: 1,
            });

            expect(admin).toBeTruthy();
            expect(admin?.email).toBe("admin@test.com");
        });
    });

    describe("when admin already exists with matching credentials", () => {
        it("should not update if email and password both match", async () => {
            // Create existing admin
            const hashedPassword = await bcrypt.hash("password123", 10);
            await SupervisorSchema.create({
                email: "admin@test.com",
                password: hashedPassword,
                isAdmin: 1,
                status: 1,
            });

            process.env.ADMIN_EMAIL = "admin@test.com";
            process.env.ADMIN_PASSWORD = "password123";

            const consoleSpy = vi.spyOn(console, "log");

            await initializeAdmin();

            expect(consoleSpy).toHaveBeenCalledWith(
                expect.stringContaining("already exists with matching credentials")
            );

            // Should still have exactly one admin
            const admins = await SupervisorSchema.find({ isAdmin: 1 });
            expect(admins).toHaveLength(1);
        });
    });

    describe("when admin exists but credentials changed", () => {
        it("should delete and recreate if password changed", async () => {
            // Create existing admin with old password
            const oldHashedPassword = await bcrypt.hash("oldPassword123", 10);
            const oldAdmin = await SupervisorSchema.create({
                email: "admin@test.com",
                password: oldHashedPassword,
                isAdmin: 1,
                status: 1,
            });

            process.env.ADMIN_EMAIL = "admin@test.com";
            process.env.ADMIN_PASSWORD = "newPassword456"; // Changed password

            const consoleSpy = vi.spyOn(console, "log");

            await initializeAdmin();

            expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining("Admin credentials changed"));
            expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining("updated successfully: admin@test.com"));

            // Old admin should be deleted
            const deletedAdmin = await SupervisorSchema.findById(oldAdmin._id);
            expect(deletedAdmin).toBeNull();

            // New admin should exist with new password
            const newAdmin = await SupervisorSchema.findOne({
                email: "admin@test.com",
                isAdmin: 1,
            });
            expect(newAdmin).toBeTruthy();
            expect(newAdmin?._id.toString()).not.toBe(oldAdmin._id.toString());

            // Verify new password
            const newPasswordMatches = await bcrypt.compare("newPassword456", newAdmin!.password);
            expect(newPasswordMatches).toBe(true);

            // Should have exactly one admin
            const admins = await SupervisorSchema.find({ isAdmin: 1 });
            expect(admins).toHaveLength(1);
        });

        it("should delete and recreate if email changed", async () => {
            // Create existing admin with old email
            const hashedPassword = await bcrypt.hash("password123", 10);
            const oldAdmin = await SupervisorSchema.create({
                email: "old-admin@test.com",
                password: hashedPassword,
                isAdmin: 1,
                status: 1,
            });

            process.env.ADMIN_EMAIL = "new-admin@test.com"; // Changed email
            process.env.ADMIN_PASSWORD = "password123";

            const consoleSpy = vi.spyOn(console, "log");

            await initializeAdmin();

            expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining("Admin credentials changed"));

            // Old admin should be deleted
            const deletedAdmin = await SupervisorSchema.findById(oldAdmin._id);
            expect(deletedAdmin).toBeNull();

            // New admin should exist with new email
            const newAdmin = await SupervisorSchema.findOne({
                email: "new-admin@test.com",
                isAdmin: 1,
            });
            expect(newAdmin).toBeTruthy();
            expect(newAdmin?._id.toString()).not.toBe(oldAdmin._id.toString());

            // Should have exactly one admin
            const admins = await SupervisorSchema.find({ isAdmin: 1 });
            expect(admins).toHaveLength(1);
        });

        it("should delete and recreate if both email and password changed", async () => {
            // Create existing admin
            const oldHashedPassword = await bcrypt.hash("oldPassword123", 10);
            const oldAdmin = await SupervisorSchema.create({
                email: "old-admin@test.com",
                password: oldHashedPassword,
                isAdmin: 1,
                status: 1,
            });

            process.env.ADMIN_EMAIL = "new-admin@test.com"; // Changed
            process.env.ADMIN_PASSWORD = "newPassword456"; // Changed

            await initializeAdmin();

            // Old admin should be deleted
            const deletedAdmin = await SupervisorSchema.findById(oldAdmin._id);
            expect(deletedAdmin).toBeNull();

            // New admin should exist
            const newAdmin = await SupervisorSchema.findOne({
                email: "new-admin@test.com",
                isAdmin: 1,
            });
            expect(newAdmin).toBeTruthy();

            // Verify new password
            const passwordMatches = await bcrypt.compare("newPassword456", newAdmin!.password);
            expect(passwordMatches).toBe(true);

            // Should have exactly one admin
            const admins = await SupervisorSchema.find({ isAdmin: 1 });
            expect(admins).toHaveLength(1);
        });
    });

    describe("error handling", () => {
        it("should not throw error if database operation fails", async () => {
            process.env.ADMIN_EMAIL = "admin@test.com";
            process.env.ADMIN_PASSWORD = "password123";

            // Mock SupervisorSchema.create to throw error
            vi.spyOn(SupervisorSchema.prototype, "save").mockRejectedValueOnce(new Error("Database error"));

            const consoleErrorSpy = vi.spyOn(console, "error");

            // Should not throw
            await expect(initializeAdmin()).resolves.not.toThrow();

            expect(consoleErrorSpy).toHaveBeenCalledWith(
                expect.stringContaining("Error initializing admin user"),
                expect.any(Error)
            );
        });
    });
});
