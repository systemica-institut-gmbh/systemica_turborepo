import { describe, it, expect, beforeEach } from "vitest";
import * as accountSettingsService from "../../api/services/accountSettingsService";
import { createTestSupervisor } from "../helpers/testUtils";
import { SupervisorSchema } from "../../api/models/supervisorModel";
import bcrypt from "bcryptjs";

describe("Account Settings Service", () => {
    let supervisorId: string;

    beforeEach(async () => {
        await SupervisorSchema.deleteMany({});
        const supervisor = await createTestSupervisor();
        supervisorId = supervisor._id.toString();
    });

    describe("saveAccountSettings", () => {
        it("should update supervisor settings", async () => {
            const result = await accountSettingsService.saveAccountSettings(supervisorId, {
                firstName: "Updated",
                lastName: "Name",
                phone: "+49123456789",
            });

            expect(result).toBeDefined();
            expect(result?.firstName).toBe("Updated");
            expect(result?.lastName).toBe("Name");
        });

        it("should hash password when provided", async () => {
            const newPassword = "NewSecurePass123!";

            const result = await accountSettingsService.saveAccountSettings(supervisorId, {
                password: newPassword,
            });

            expect(result?.password).not.toBe(newPassword);
            const isValid = await bcrypt.compare(newPassword, result!.password);
            expect(isValid).toBe(true);
        });

        it("should send registration email for first-time users", async () => {
            const sendEmail = (await import("@repo/shared")).sendEmail;

            // Create a first-time user
            const firstUser = await SupervisorSchema.create({
                email: "first@test.com",
                password: "hashedpass",
                isFirst: 1,
            });

            await accountSettingsService.saveAccountSettings(firstUser._id.toString(), {
                firstName: "First",
                lastName: "User",
                title: "Dr.",
            });

            expect(sendEmail).toHaveBeenCalledWith(
                expect.objectContaining({
                    email: expect.any(String),
                    subject: expect.stringContaining("New Supervisor"),
                    emailTemplate: expect.objectContaining({
                        contentFileName: "registration",
                    }),
                })
            );
        });

        it("should send email to team for new registrations", async () => {
            const sendEmail = (await import("@repo/shared")).sendEmail;

            const firstUser = await SupervisorSchema.create({
                email: "firstreg@test.com",
                password: "hashedpass",
                isFirst: 1,
            });

            await accountSettingsService.saveAccountSettings(firstUser._id.toString(), {
                firstName: "New",
                lastName: "Supervisor",
            });

            const emailCall = (sendEmail as any).mock.calls.find((call: any) =>
                call[0].subject.includes("New Supervisor")
            );

            expect(emailCall).toBeDefined();
            // teamEmail is imported from @repo/shared, not env
            expect(emailCall[0].email).toBeDefined();
            expect(emailCall[0].email).toContain("@");
        });

        it("should include admin portal link in registration email", async () => {
            const sendEmail = (await import("@repo/shared")).sendEmail;

            const firstUser = await SupervisorSchema.create({
                email: "link@test.com",
                password: "hashedpass",
                isFirst: 1,
            });

            await accountSettingsService.saveAccountSettings(firstUser._id.toString(), {
                firstName: "Link",
                lastName: "Test",
            });

            const emailCall = (sendEmail as any).mock.calls.find((call: any) =>
                call[0].subject.includes("New Supervisor")
            );

            expect(emailCall[0].emailTemplate.contentData.adminPortalLink).toContain(process.env.FRONTEND_URL);
            expect(emailCall[0].emailTemplate.contentData.adminPortalLink).toContain("admin");
        });

        it("should set isFirst to 0 after first save", async () => {
            const firstUser = await SupervisorSchema.create({
                email: "first@test.com",
                password: "hashedpass",
                isFirst: 1,
            });

            const result = await accountSettingsService.saveAccountSettings(firstUser._id.toString(), {
                firstName: "Test",
            });

            expect(result?.isFirst).toBe(0);
        });

        it("should return null for non-existent user", async () => {
            const result = await accountSettingsService.saveAccountSettings("507f1f77bcf86cd799439011", {});

            expect(result).toBeNull();
        });

        it("should update pricing information", async () => {
            const result = await accountSettingsService.saveAccountSettings(supervisorId, {
                priceForSingle: 150,
                priceForGroup: 120,
            });

            expect(result?.priceForSingle).toBe(150);
            expect(result?.priceForGroup).toBe(120);
        });
    });

    describe("getAccountSettings", () => {
        it("should retrieve supervisor settings", async () => {
            const result = await accountSettingsService.getAccountSettings(supervisorId);

            expect(result).toBeDefined();
            expect(result?._id.toString()).toBe(supervisorId);
        });

        it("should exclude sensitive fields", async () => {
            const result = await accountSettingsService.getAccountSettings(supervisorId);

            expect(result).toBeDefined();
            expect((result as any)?.password).toBeUndefined();
            expect((result as any)?.token).toBeUndefined();
            expect((result as any)?.__v).toBeUndefined();
        });
    });

    describe("getAllSupervisors", () => {
        beforeEach(async () => {
            // Create various supervisors
            await createTestSupervisor({ email: "active@test.com", isFirst: 0, status: 1 });
            await createTestSupervisor({ email: "pending@test.com", isFirst: 0, status: 0 });
            await createTestSupervisor({ email: "inactive@test.com", isFirst: 0, status: 2 });
            await createTestSupervisor({ email: "admin@test.com", isAdmin: 1, isFirst: 0 });
            await createTestSupervisor({ email: "first@test.com", isFirst: 1, status: 1 });
        });

        it("should return non-admin supervisors", async () => {
            const result = await accountSettingsService.getAllSupervisors();

            expect(Array.isArray(result)).toBe(true);
            result.forEach((supervisor: any) => {
                expect(supervisor.isAdmin).not.toBe(1);
            });
        });

        it("should exclude deleted users (status 3)", async () => {
            const result = await accountSettingsService.getAllSupervisors();

            result.forEach((supervisor: any) => {
                expect(supervisor.status).not.toBe(3);
            });
        });

        it("should exclude first-time users (isFirst 1)", async () => {
            const result = await accountSettingsService.getAllSupervisors();

            result.forEach((supervisor: any) => {
                expect(supervisor.isFirst).not.toBe(1);
            });
        });

        it("should exclude sensitive fields", async () => {
            const result = await accountSettingsService.getAllSupervisors();

            result.forEach((supervisor: any) => {
                expect(supervisor.password).toBeUndefined();
                expect(supervisor.token).toBeUndefined();
                expect(supervisor.__v).toBeUndefined();
            });
        });
    });
});
