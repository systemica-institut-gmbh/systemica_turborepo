import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Request, Response, NextFunction } from "express";
import { login, register } from "../../api/controllers/authController";
import { User } from "../../api/models/userModel";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Mock bcrypt
vi.mock("bcryptjs", async () => {
    const actual = await vi.importActual("bcryptjs");
    return {
        ...actual,
        default: {
            compare: vi.fn(),
            hash: vi.fn(),
        },
        compare: vi.fn(),
        hash: vi.fn(),
    };
});

// Mock jsonwebtoken
vi.mock("jsonwebtoken", () => ({
    default: {
        sign: vi.fn().mockImplementation((payload, secret, options) => "mock-jwt-token"),
        verify: vi.fn(),
    },
    sign: vi.fn().mockImplementation((payload, secret, options) => "mock-jwt-token"),
    verify: vi.fn(),
}));

describe("AuthController - login", () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let mockNext: NextFunction;
    let consoleErrorSpy: any;
    let consoleLogSpy: any;

    beforeEach(() => {
        mockReq = {
            body: {
                email: "test@example.com",
                password: "testpassword123",
            },
        };

        mockRes = {
            status: vi.fn().mockReturnThis(),
            send: vi.fn().mockReturnThis(),
        };

        mockNext = vi.fn();

        // Suppress console output during tests
        consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
        consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    });

    afterEach(() => {
        // Restore console functions
        consoleErrorSpy?.mockRestore();
        consoleLogSpy?.mockRestore();
        vi.clearAllMocks();

        // Ensure TOKEN_KEY is set for JWT signing
        process.env.TOKEN_KEY = process.env.TOKEN_KEY || "test-jwt-secret-key-for-testing";
    });

    describe("Successful Login", () => {
        it("should login successfully with valid credentials", async () => {
            const mockUser = {
                _id: "user123",
                email: "test@example.com",
                password: "hashedpassword",
                patientCode: "TEST001",
            };

            // Mock database findOne
            const mockFindOne = vi.fn().mockResolvedValue(mockUser);
            User.findOne = mockFindOne;

            // Mock bcrypt compare
            vi.mocked(bcrypt.compare).mockResolvedValue(true as never);

            // Mock jwt sign
            vi.mocked(jwt.sign).mockReturnValue("mock-jwt-token" as never);

            await login(mockReq as Request, mockRes as Response);

            expect(mockFindOne).toHaveBeenCalled();
            expect(bcrypt.compare).toHaveBeenCalledWith("testpassword123", "hashedpassword");
            expect(jwt.sign).toHaveBeenCalledWith(
                { user_id: "user123", email: "test@example.com" },
                process.env.TOKEN_KEY,
                { expiresIn: "30m" }
            );
            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 200,
                    message: "Token created",
                    token: "mock-jwt-token",
                })
            );
        });
    });

    describe("Failed Login", () => {
        it("should return error when user not found", async () => {
            const mockFindOne = vi.fn().mockResolvedValue(null);
            User.findOne = mockFindOne;

            await login(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(400);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 400,
                    message: "Invalid credentials",
                })
            );
        });

        it("should return error when password is incorrect", async () => {
            const mockUser = {
                _id: "user123",
                email: "test@example.com",
                password: "hashedpassword",
                patientCode: "TEST001",
            };

            const mockFindOne = vi.fn().mockResolvedValue(mockUser);
            User.findOne = mockFindOne;

            vi.mocked(bcrypt.compare).mockResolvedValue(false as never);

            await login(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(400);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 400,
                    message: "Invalid credentials",
                })
            );
        });

        it("should return error when email is missing", async () => {
            mockReq.body = {
                password: "testpassword123",
            };

            await login(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(400);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 400,
                    message: "Invalid credentials",
                })
            );
        });

        it("should return error when password is missing", async () => {
            mockReq.body = {
                email: "test@example.com",
            };

            await login(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(400);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 400,
                    message: "Invalid credentials",
                })
            );
        });
    });

    describe("Database Errors", () => {
        it("should handle database errors gracefully", async () => {
            const mockFindOne = vi.fn().mockRejectedValue(new Error("Database connection failed"));
            User.findOne = mockFindOne;

            await login(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 500,
                    message: "Something went wrong.",
                })
            );
        });
    });

    describe("JWT Token Generation", () => {
        it("should generate JWT token with correct payload", async () => {
            const mockUser = {
                _id: "user123",
                email: "test@example.com",
                password: "hashedpassword",
                patientCode: "TEST001",
            };

            const mockFindOne = vi.fn().mockResolvedValue(mockUser);
            User.findOne = mockFindOne;

            vi.mocked(bcrypt.compare).mockResolvedValue(true as never);
            vi.mocked(jwt.sign).mockReturnValue("mock-jwt-token" as never);

            await login(mockReq as Request, mockRes as Response);

            expect(jwt.sign).toHaveBeenCalledWith(
                { user_id: "user123", email: "test@example.com" },
                process.env.TOKEN_KEY,
                { expiresIn: "30m" }
            );
        });

        it("should handle JWT signing errors", async () => {
            const mockUser = {
                _id: "user123",
                email: "test@example.com",
                password: "hashedpassword",
                patientCode: "TEST001",
            };

            const mockFindOne = vi.fn().mockResolvedValue(mockUser);
            User.findOne = mockFindOne;

            vi.mocked(bcrypt.compare).mockResolvedValue(true as never);
            vi.mocked(jwt.sign).mockImplementation(() => {
                throw new Error("JWT signing failed");
            });

            await login(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 500,
                    message: "Something went wrong.",
                })
            );
        });
    });
});

describe("AuthController - register", () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let consoleErrorSpy: any;
    let consoleLogSpy: any;

    beforeEach(() => {
        mockReq = {
            body: {
                email: "newuser@example.com",
                password: "newpassword123",
            },
            headers: {
                "x-access-token": "valid-token",
            },
        };

        mockRes = {
            status: vi.fn().mockReturnThis(),
            send: vi.fn().mockReturnThis(),
        };

        // Suppress console output during tests
        consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
        consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => {});

        vi.clearAllMocks();
    });

    afterEach(() => {
        // Restore console functions
        consoleErrorSpy?.mockRestore();
        consoleLogSpy?.mockRestore();
        process.env.TOKEN_KEY = "test-token-key-for-registration";
    });

    describe("Successful Registration", () => {
        it("should register/update user with valid token", async () => {
            const mockExistingUser = {
                _id: "user123",
                email: "old@example.com",
                password: "oldpassword",
            };

            const mockFindOne = vi.fn().mockResolvedValue(mockExistingUser);
            const mockDeleteMany = vi.fn().mockResolvedValue({ deletedCount: 1 });
            const mockCreate = vi.fn().mockResolvedValue({
                email: "newuser@example.com",
                password: "hashedpassword",
            });

            User.findOne = mockFindOne;
            User.deleteMany = mockDeleteMany;
            User.create = mockCreate;

            vi.mocked(jwt.verify).mockReturnValue({ user_id: "user123", email: "old@example.com" } as any);
            vi.mocked(bcrypt.hash).mockResolvedValue("hashedpassword" as never);

            await register(mockReq as Request, mockRes as Response);

            expect(jwt.verify).toHaveBeenCalledWith("valid-token", process.env.TOKEN_KEY);
            expect(bcrypt.hash).toHaveBeenCalledWith("newpassword123", 10);
            expect(mockDeleteMany).toHaveBeenCalled();
            expect(mockCreate).toHaveBeenCalledWith({
                email: "newuser@example.com",
                password: "hashedpassword",
            });
            expect(mockRes.status).toHaveBeenCalledWith(200);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 200,
                    message: "User Added/Updated",
                })
            );
        });
    });

    describe("Failed Registration", () => {
        it("should return 401 when no token provided", async () => {
            mockReq.headers = {};

            await register(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(401);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 401,
                    message: "Invalid Token",
                })
            );
        });

        it("should return 401 when TOKEN_KEY not configured", async () => {
            delete process.env.TOKEN_KEY;

            await register(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(401);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 401,
                    message: "Invalid Token",
                })
            );
        });

        it("should return 401 for invalid token", async () => {
            const mockFindOne = vi.fn().mockResolvedValue({
                _id: "user123",
                email: "test@example.com",
            });

            User.findOne = mockFindOne;

            vi.mocked(jwt.verify).mockReturnValue({ user_id: "different-user", email: "other@example.com" } as any);

            await register(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(401);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 401,
                    message: "Invalid Token",
                })
            );
        });

        it("should return 401 when user not found", async () => {
            const mockFindOne = vi.fn().mockResolvedValue(null);
            User.findOne = mockFindOne;

            vi.mocked(jwt.verify).mockReturnValue({ user_id: "user123", email: "test@example.com" } as any);

            await register(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(401);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 401,
                    message: "Invalid Token",
                })
            );
        });
    });

    describe("Registration Error Handling", () => {
        it("should handle JWT verification errors", async () => {
            vi.mocked(jwt.verify).mockImplementation(() => {
                throw new Error("Invalid token");
            });

            await register(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 500,
                    message: "Something went wrong.",
                })
            );
        });

        it("should handle database errors", async () => {
            const mockFindOne = vi.fn().mockRejectedValue(new Error("Database error"));
            User.findOne = mockFindOne;

            vi.mocked(jwt.verify).mockReturnValue({ user_id: "user123", email: "test@example.com" } as any);

            await register(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 500,
                    message: "Something went wrong.",
                })
            );
        });

        it("should handle bcrypt hashing errors", async () => {
            const mockExistingUser = {
                _id: "user123",
                email: "old@example.com",
            };

            User.findOne = vi.fn().mockResolvedValue(mockExistingUser);
            vi.mocked(jwt.verify).mockReturnValue({ user_id: "user123", email: "old@example.com" } as any);
            vi.mocked(bcrypt.hash).mockRejectedValue(new Error("Hashing failed") as never);

            await register(mockReq as Request, mockRes as Response);

            expect(mockRes.status).toHaveBeenCalledWith(500);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 500,
                    message: "Something went wrong.",
                })
            );
        });
    });
});
