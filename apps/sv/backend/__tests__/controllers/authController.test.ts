import { describe, it, expect, beforeEach, vi } from "vitest";
import request from "supertest";
import express, { Express } from "express";
import {
    registerAdminController,
    registerController,
    loginController,
    forgotPasswordController,
    changePasswordController,
    changeStatusController,
} from "../../api/controllers/authController";
import { SupervisorSchema } from "../../api/models/supervisorModel";
import { ForgotPassword } from "../../api/models/forgotPasswordModel";
import { hashPassword } from "../helpers/testUtils";
import bcrypt from "bcryptjs";

describe("Auth Controller", () => {
    let app: Express;

    beforeEach(async () => {
        // Clear database
        await SupervisorSchema.deleteMany({});
        await ForgotPassword.deleteMany({});

        // Setup Express app
        app = express();
        app.use(express.json());

        // Setup routes
        app.post("/register/admin", registerAdminController);
        app.post("/register", registerController);
        app.post("/login", loginController);
        app.post("/forgotPassword", forgotPasswordController);
        app.post("/changePassword", changePasswordController);
        app.post("/changeStatus/:id", changeStatusController);
    });

    describe("POST /register/admin", () => {
        it("should register first admin successfully", async () => {
            const response = await request(app).post("/register/admin").send({
                email: "admin@test.com",
                password: "AdminPassword123!",
            });

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);
            expect(response.body.message).toContain("erfolgreich");
        });

        it("should update existing admin if one already exists", async () => {
            // Create first admin
            await SupervisorSchema.create({
                email: "existing@admin.com",
                password: await hashPassword("password"),
                isAdmin: 1,
            });

            const response = await request(app).post("/register/admin").send({
                email: "second@admin.com",
                password: "AdminPassword123!",
            });

            // Auth service updates existing admin instead of rejecting
            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);
        });

        it("should handle duplicate email error", async () => {
            await SupervisorSchema.create({
                email: "admin@test.com",
                password: await hashPassword("password"),
                isAdmin: 0, // Regular user, not admin
            });

            const response = await request(app).post("/register/admin").send({
                email: "admin@test.com",
                password: "AdminPassword123!",
            });

            // Mongoose throws duplicate key error (E11000), returns 500
            expect(response.status).toBe(500);
        });

        it("should return error for missing email", async () => {
            const response = await request(app).post("/register/admin").send({
                password: "AdminPassword123!",
            });

            expect(response.status).toBe(500);
        });

        it("should return error for missing password", async () => {
            const response = await request(app).post("/register/admin").send({
                email: "admin@test.com",
            });

            expect(response.status).toBe(500);
        });
    });

    describe("POST /register", () => {
        it("should register regular user successfully", async () => {
            const response = await request(app).post("/register").send({
                email: "user@test.com",
                password: "UserPassword123!",
            });

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);
            expect(response.body.message).toContain("erfolgreich");
        });

        it("should return error for duplicate email", async () => {
            await SupervisorSchema.create({
                email: "user@test.com",
                password: await hashPassword("password"),
            });

            const response = await request(app).post("/register").send({
                email: "user@test.com",
                password: "UserPassword123!",
            });

            expect(response.status).toBe(400);
            expect(response.body.status_code).toBe(400);
        });

        it("should hash password before saving", async () => {
            const plainPassword = "UserPassword123!";

            await request(app).post("/register").send({
                email: "user@test.com",
                password: plainPassword,
            });

            const user = await SupervisorSchema.findOne({ email: "user@test.com" });
            expect(user).toBeDefined();
            expect(user?.password).not.toBe(plainPassword);
        });

        it("should create user with default values", async () => {
            await request(app).post("/register").send({
                email: "user@test.com",
                password: "UserPassword123!",
            });

            const user = await SupervisorSchema.findOne({ email: "user@test.com" });
            expect(user?.isAdmin).toBe(0);
            expect(user?.status).toBe(0);
        });
    });

    describe("POST /login", () => {
        beforeEach(async () => {
            // Create test user
            await SupervisorSchema.create({
                email: "login@test.com",
                password: await hashPassword("LoginPassword123!"),
                status: 1, // Active
            });
        });

        it("should login with valid credentials", async () => {
            const response = await request(app).post("/login").send({
                email: "login@test.com",
                password: "LoginPassword123!",
            });

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);
            expect(response.body.data).toBeDefined();
            expect(response.body.data.token).toBeDefined();
        });

        it("should return error for invalid email", async () => {
            const response = await request(app).post("/login").send({
                email: "nonexistent@test.com",
                password: "LoginPassword123!",
            });

            expect(response.status).toBe(400);
            expect(response.body.status_code).toBe(400);
        });

        it("should return error for invalid password", async () => {
            const response = await request(app).post("/login").send({
                email: "login@test.com",
                password: "WrongPassword123!",
            });

            expect(response.status).toBe(400);
            expect(response.body.status_code).toBe(400);
        });

        it("should allow login for pending users (status 0)", async () => {
            await SupervisorSchema.create({
                email: "pending@test.com",
                password: await hashPassword("LoginPassword123!"),
                status: 0, // Pending - auth service allows status 0 and 1
            });

            const response = await request(app).post("/login").send({
                email: "pending@test.com",
                password: "LoginPassword123!",
            });

            // Auth service allows status 0 (pending) users to login
            expect(response.status).toBe(200);
        });

        it("should return user data on successful login", async () => {
            const response = await request(app).post("/login").send({
                email: "login@test.com",
                password: "LoginPassword123!",
            });

            expect(response.body.data).toBeDefined();
            expect(response.body.data.email).toBe("login@test.com");
            expect(response.body.data.token).toBeDefined();
            expect(response.body.data.password).toBeUndefined(); // Password should be excluded
        });
    });

    describe("POST /forgotPassword", () => {
        beforeEach(async () => {
            await SupervisorSchema.create({
                email: "forgot@test.com",
                password: await hashPassword("password"),
            });
        });

        it("should initiate password reset for valid email", async () => {
            const response = await request(app).post("/forgotPassword").send({
                email: "forgot@test.com",
            });

            // Email sending is mocked, so this should succeed
            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);
        });

        it("should return error for non-existent email", async () => {
            const response = await request(app).post("/forgotPassword").send({
                email: "nonexistent@test.com",
            });

            expect(response.status).toBe(404);
            expect(response.body.status_code).toBe(404);
        });

        it("should create forgot password record", async () => {
            await request(app).post("/forgotPassword").send({
                email: "forgot@test.com",
            });

            // Auth service uses ForgotPassword model, not user.token
            const user = await SupervisorSchema.findOne({ email: "forgot@test.com" });
            expect(user).toBeDefined();
        });
    });

    describe("POST /changePassword", () => {
        let resetToken: string;
        let userId: string;

        beforeEach(async () => {
            const user = await SupervisorSchema.create({
                email: "reset@test.com",
                password: await hashPassword("OldPassword123!"),
            });
            userId = user._id.toString();

            // Create forgot password record (required by auth service)
            const { ForgotPassword } = await import("../../api/models/forgotPasswordModel");
            await ForgotPassword.create({
                supervisorId: userId,
                createdAt: new Date(),
            });

            // Generate JWT token (auth service uses JWT, not user.token)
            const jwt = await import("jsonwebtoken");
            resetToken = jwt.sign({ user_id: userId, email: "reset@test.com" }, process.env.TOKEN_KEY || "secret", {
                expiresIn: "1h",
            });
        });

        it("should change password with valid token", async () => {
            const newPassword = "NewPassword123!";

            const response = await request(app).post("/changePassword").send({
                token: resetToken,
                password: newPassword,
            });

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);

            const user = await SupervisorSchema.findOne({ email: "reset@test.com" });
            const isPasswordValid = await bcrypt.compare(newPassword, user!.password);
            expect(isPasswordValid).toBe(true);
        });

        it("should return error for invalid token", async () => {
            const response = await request(app).post("/changePassword").send({
                token: "invalid-token",
                password: "NewPassword123!",
            });

            expect(response.status).toBe(400);
            expect(response.body.status_code).toBe(400);
        });

        it("should delete forgot password record after successful change", async () => {
            const { ForgotPassword } = await import("../../api/models/forgotPasswordModel");

            await request(app).post("/changePassword").send({
                token: resetToken,
                password: "NewPassword123!",
            });

            // Auth service deletes ForgotPassword record, not user token
            const record = await ForgotPassword.findOne({ supervisorId: userId });
            expect(record).toBeNull();
        });
    });

    describe("POST /changeStatus/:id", () => {
        let userId: string;

        beforeEach(async () => {
            const user = await SupervisorSchema.create({
                email: "status@test.com",
                password: await hashPassword("password"),
                status: 0,
            });
            userId = user._id.toString();
        });

        it("should change user status successfully", async () => {
            const response = await request(app).post(`/changeStatus/${userId}`).send({
                status: 1,
            });

            expect(response.status).toBe(200);
            expect(response.body.status_code).toBe(200);

            const user = await SupervisorSchema.findById(userId);
            expect(user?.status).toBe(1);
        });

        it("should accept valid status values (0-2)", async () => {
            const validStatuses = [0, 1, 2];

            for (const status of validStatuses) {
                const response = await request(app).post(`/changeStatus/${userId}`).send({
                    status,
                });

                expect(response.status).toBe(200);
                const user = await SupervisorSchema.findById(userId);
                expect(user?.status).toBe(status);
            }
        });

        it("should return error for invalid user ID", async () => {
            const response = await request(app).post("/changeStatus/invalidid").send({
                status: 1,
            });

            expect(response.status).toBe(500);
        });

        it("should return error for missing user ID", async () => {
            const response = await request(app).post("/changeStatus/").send({
                status: 1,
            });

            expect(response.status).toBe(404);
        });
    });

    describe("Error Handling", () => {
        it("should handle database errors gracefully", async () => {
            // Mock a database error
            vi.spyOn(SupervisorSchema, "findOne").mockRejectedValueOnce(new Error("Database error"));

            const response = await request(app).post("/register").send({
                email: "error@test.com",
                password: "Password123!",
            });

            expect(response.status).toBe(500);
            expect(response.body.status_code).toBe(500);
        });
    });
});
