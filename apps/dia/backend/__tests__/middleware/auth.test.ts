import { describe, it, expect, vi, beforeEach } from "vitest";
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Mock jsonwebtoken
vi.mock("jsonwebtoken", () => ({
    default: {
        verify: vi.fn(),
    },
    verify: vi.fn(),
}));

describe("Auth Middleware", () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let mockNext: NextFunction;
    let authMiddleware: (req: Request, res: Response, next: NextFunction) => void;

    beforeEach(async () => {
        // Import auth middleware after mocks are set up
        const authModule = await import("../../api/middleware/auth");
        authMiddleware = authModule.default;

        mockReq = {
            headers: {
                "x-access-token": "valid-token",
            },
        };

        mockRes = {
            status: vi.fn().mockReturnThis(),
            send: vi.fn().mockReturnThis(),
        };

        mockNext = vi.fn();
        vi.clearAllMocks();
        process.env.TOKEN_KEY = "test-token-key";
    });

    describe("Authentication", () => {
        it("should allow request with valid token", () => {
            vi.mocked(jwt.verify).mockReturnValue({ user_id: "user123", email: "test@example.com" } as any);

            authMiddleware(mockReq as Request, mockRes as Response, mockNext);

            expect(jwt.verify).toHaveBeenCalledWith("valid-token", process.env.TOKEN_KEY);
            expect(mockNext).toHaveBeenCalled();
            expect(mockRes.status).not.toHaveBeenCalled();
        });

        it("should return 403 when no token provided", () => {
            mockReq.headers = {};

            authMiddleware(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(403);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 403,
                    message: "A token is required for authentication",
                })
            );
            expect(mockNext).not.toHaveBeenCalled();
        });

        it("should return 401 for invalid token", () => {
            vi.mocked(jwt.verify).mockImplementation(() => {
                throw new Error("Invalid token");
            });

            authMiddleware(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(401);
            expect(mockRes.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 401,
                    message: "Invalid Token",
                })
            );
            expect(mockNext).not.toHaveBeenCalled();
        });

        it("should return 403 when TOKEN_KEY not configured", () => {
            delete process.env.TOKEN_KEY;
            mockReq.headers = {};

            authMiddleware(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(403);
            expect(mockNext).not.toHaveBeenCalled();
        });
    });
});

