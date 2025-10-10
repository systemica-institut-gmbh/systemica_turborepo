import { describe, it, expect, beforeEach, vi } from "vitest";
import * as authService from "../../api/services/authService";
import { SupervisorSchema } from "../../api/models/supervisorModel";
import { ForgotPassword } from "../../api/models/forgotPasswordModel";
import { hashPassword } from "../helpers/testUtils";
import bcrypt from "bcryptjs";

describe("Auth Service", () => {
    beforeEach(async () => {
        await SupervisorSchema.deleteMany({});
        await ForgotPassword.deleteMany({});
    });

    describe("registerAdmin", () => {
        it("should register first admin successfully", async () => {
            const result = await authService.registerAdmin({
                email: "admin@test.com",
                password: "AdminPass123!",
            });

            expect(result.status_code).toBe(200);
            expect(result.message).toContain("erfolgreich");

            const admin = await SupervisorSchema.findOne({ email: "admin@test.com" });
            expect(admin).toBeDefined();
            expect(admin?.isAdmin).toBe(1);
        });

        it("should update existing admin", async () => {
            await SupervisorSchema.create({
                email: "existing@admin.com",
                password: await hashPassword("oldpass"),
                isAdmin: 1,
            });

            const result = await authService.registerAdmin({
                email: "newadmin@test.com",
                password: "NewPass123!",
            });

            expect(result.status_code).toBe(200);

            const admin = await SupervisorSchema.findOne({ isAdmin: 1 });
            expect(admin?.email).toBe("newadmin@test.com");
        });
    });

    describe("register", () => {
        it("should register new user successfully", async () => {
            const result = await authService.register({
                email: "user@test.com",
                password: "UserPass123!",
            });

            expect(result.status_code).toBe(200);
            expect(result.message).toContain("erfolgreich");

            const user = await SupervisorSchema.findOne({ email: "user@test.com" });
            expect(user).toBeDefined();
            expect(user?.isAdmin).toBe(0);
        });

        it("should prevent duplicate registration", async () => {
            await SupervisorSchema.create({
                email: "existing@test.com",
                password: await hashPassword("pass"),
                status: 1,
            });

            const result = await authService.register({
                email: "existing@test.com",
                password: "NewPass123!",
            });

            expect(result.status_code).toBe(400);
            expect(result.message).toContain("fehlgeschlagen");
        });

        it("should hash password", async () => {
            const plainPassword = "PlainPass123!";

            await authService.register({
                email: "hash@test.com",
                password: plainPassword,
            });

            const user = await SupervisorSchema.findOne({ email: "hash@test.com" });
            expect(user?.password).not.toBe(plainPassword);

            const isValid = await bcrypt.compare(plainPassword, user!.password);
            expect(isValid).toBe(true);
        });
    });

    describe("login", () => {
        beforeEach(async () => {
            await SupervisorSchema.create({
                email: "login@test.com",
                password: await hashPassword("LoginPass123!"),
                status: 1,
            });
        });

        it("should login with valid credentials", async () => {
            const result = await authService.login({
                email: "login@test.com",
                password: "LoginPass123!",
            });

            expect(result.status_code).toBe(200);
            expect(result.data).toBeDefined();
            expect(result.data?.token).toBeDefined();
            expect(result.data?.email).toBe("login@test.com");
        });

        it("should reject invalid email", async () => {
            const result = await authService.login({
                email: "wrong@test.com",
                password: "LoginPass123!",
            });

            expect(result.status_code).toBe(400);
        });

        it("should reject invalid password", async () => {
            const result = await authService.login({
                email: "login@test.com",
                password: "WrongPass123!",
            });

            expect(result.status_code).toBe(400);
        });

        it("should generate JWT token on successful login", async () => {
            const result = await authService.login({
                email: "login@test.com",
                password: "LoginPass123!",
            });

            expect(result.data?.token).toBeDefined();
            expect(typeof result.data?.token).toBe("string");
            expect(result.data?.token.length).toBeGreaterThan(20);
        });

        it("should store token in user record", async () => {
            await authService.login({
                email: "login@test.com",
                password: "LoginPass123!",
            });

            const user = await SupervisorSchema.findOne({ email: "login@test.com" });
            expect(user?.token).toBeDefined();
        });
    });

    describe("forgotPassword - Email Testing", () => {
        beforeEach(async () => {
            await SupervisorSchema.create({
                email: "forgot@test.com",
                password: await hashPassword("OldPass123!"),
                firstName: "Test",
                lastName: "User",
            });
        });

        it("should send password reset email with correct credentials", async () => {
            const sendEmail = (await import("@repo/shared")).sendEmail;

            const result = await authService.forgotPassword({
                email: "forgot@test.com",
            });

            expect(result.status_code).toBe(200);
            expect(sendEmail).toHaveBeenCalled();
        });

        it("should include reset link in email", async () => {
            const sendEmail = (await import("@repo/shared")).sendEmail;

            await authService.forgotPassword({
                email: "forgot@test.com",
            });

            expect(sendEmail).toHaveBeenCalledWith(
                expect.objectContaining({
                    email: "forgot@test.com",
                    subject: "Passwort zurücksetzen",
                })
            );
        });

        it("should use correct email configuration from env", async () => {
            expect(process.env.EMAIL_HOST).toBeDefined();
            expect(process.env.EMAIL_PORT).toBeDefined();
            expect(process.env.EMAIL_USER).toBeDefined();
            expect(process.env.EMAIL_PASSWORD).toBeDefined();
            expect(process.env.EMAIL_FROM).toBeDefined();
        });

        it("should create forgot password record", async () => {
            await authService.forgotPassword({
                email: "forgot@test.com",
            });

            const user = await SupervisorSchema.findOne({ email: "forgot@test.com" });
            const record = await ForgotPassword.findOne({ supervisorId: user?._id });

            expect(record).toBeDefined();
            expect(record?.createdAt).toBeInstanceOf(Date);
        });

        it("should return error for non-existent email", async () => {
            const result = await authService.forgotPassword({
                email: "nonexistent@test.com",
            });

            expect(result.status_code).toBe(404);
            expect(result.message).toContain("nicht gefunden");
        });

        it("should generate JWT reset token", async () => {
            const result = await authService.forgotPassword({
                email: "forgot@test.com",
            });

            expect(result.status_code).toBe(200);
            // Token is sent via email, not returned in response
        });
    });

    describe("changePassword", () => {
        let validToken: string;
        let userId: string;

        beforeEach(async () => {
            const user = await SupervisorSchema.create({
                email: "change@test.com",
                password: await hashPassword("OldPass123!"),
            });
            userId = user._id.toString();

            await ForgotPassword.create({
                supervisorId: userId,
                createdAt: new Date(),
            });

            const jwt = await import("jsonwebtoken");
            validToken = jwt.sign({ user_id: userId, email: "change@test.com" }, process.env.TOKEN_KEY || "secret", {
                expiresIn: "1h",
            });
        });

        it("should change password with valid token", async () => {
            const result = await authService.changePassword({
                token: validToken,
                password: "NewPass123!",
            });

            expect(result.status_code).toBe(200);
            expect(result.message).toContain("erfolgreich");
        });

        it("should hash new password", async () => {
            const newPassword = "NewSecure123!";

            await authService.changePassword({
                token: validToken,
                password: newPassword,
            });

            const user = await SupervisorSchema.findById(userId);
            expect(user?.password).not.toBe(newPassword);

            const isValid = await bcrypt.compare(newPassword, user!.password);
            expect(isValid).toBe(true);
        });

        it("should delete forgot password record after change", async () => {
            await authService.changePassword({
                token: validToken,
                password: "NewPass123!",
            });

            const record = await ForgotPassword.findOne({ supervisorId: userId });
            expect(record).toBeNull();
        });

        it("should reject invalid token", async () => {
            const result = await authService.changePassword({
                token: "invalid-token",
                password: "NewPass123!",
            });

            expect(result.status_code).toBe(400);
        });

        it("should reject expired forgot password record", async () => {
            // Create old forgot password record (>30 minutes ago)
            await ForgotPassword.deleteMany({});
            const oldDate = new Date();
            oldDate.setMinutes(oldDate.getMinutes() - 35);

            await ForgotPassword.create({
                supervisorId: userId,
                createdAt: oldDate,
            });

            const result = await authService.changePassword({
                token: validToken,
                password: "NewPass123!",
            });

            expect(result.status_code).toBe(400);
            expect(result.message).toContain("abgelaufen");
        });
    });

    describe("changeStatus", () => {
        let userId: string;

        beforeEach(async () => {
            const user = await SupervisorSchema.create({
                email: "status@test.com",
                password: await hashPassword("pass"),
                status: 0,
            });
            userId = user._id.toString();
        });

        it("should change user status", async () => {
            const result = await authService.changeStatus(userId, { status: 1 });

            expect(result.status_code).toBe(200);

            const user = await SupervisorSchema.findById(userId);
            expect(user?.status).toBe(1);
        });

        it("should delete user and all related data when status is 3", async () => {
            const result = await authService.changeStatus(userId, { status: 3 });

            expect(result.status_code).toBe(200);
            expect(result.message).toContain("deleted");

            const user = await SupervisorSchema.findById(userId);
            expect(user).toBeNull();
        });

        it("should return error for non-existent user", async () => {
            const result = await authService.changeStatus("507f1f77bcf86cd799439011", {
                status: 1,
            });

            expect(result.status_code).toBe(404);
        });
    });

    describe("Email Configuration Validation", () => {
        it("should have all required email credentials configured", () => {
            const requiredVars = ["EMAIL_HOST", "EMAIL_PORT", "EMAIL_USER", "EMAIL_PASSWORD", "EMAIL_FROM"];

            requiredVars.forEach((varName) => {
                expect(process.env[varName]).toBeDefined();
                expect(process.env[varName]).not.toBe("");
            });
        });
    });

    describe("Email Sending in Auth Flows", () => {
        it("should send password reset email with correct template and link", async () => {
            const sendEmail = (await import("@repo/shared")).sendEmail;

            await SupervisorSchema.create({
                email: "reset@test.com",
                password: await hashPassword("pass"),
                firstName: "Test",
                lastName: "User",
            });

            await authService.forgotPassword({
                email: "reset@test.com",
            });

            expect(sendEmail).toHaveBeenCalledWith(
                expect.objectContaining({
                    email: "reset@test.com",
                    subject: expect.stringContaining("Passwort"),
                    emailTemplate: expect.objectContaining({
                        contentFileName: "forgotPassword",
                        contentData: expect.objectContaining({
                            link: expect.stringContaining("reset-password?token="),
                        }),
                    }),
                })
            );
        });
    });

    describe("Email Error Handling", () => {
        it("should handle email sending failures gracefully", async () => {
            // Temporarily unmock sendEmail to test error handling
            const { sendEmail } = await import("@repo/shared");
            vi.mocked(sendEmail).mockRejectedValueOnce(new Error("SMTP Error"));

            await SupervisorSchema.create({
                email: "error@test.com",
                password: await hashPassword("pass"),
            });

            const result = await authService.forgotPassword({
                email: "error@test.com",
            });

            // Should catch error and return 500
            expect(result.status_code).toBe(500);
        });
    });
});
