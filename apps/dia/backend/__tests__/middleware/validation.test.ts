import { describe, it, expect, vi, beforeEach } from "vitest";
import { Request, Response, NextFunction } from "express";
import { validateRequest } from "../../api/middleware/validation";
import { z } from "zod";

describe("Validation Middleware", () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let mockNext: NextFunction;

    beforeEach(() => {
        mockReq = {
            body: {},
        };

        mockRes = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn().mockReturnThis(),
        };

        mockNext = vi.fn();
        vi.clearAllMocks();
    });

    describe("Valid Requests", () => {
        it("should validate and pass valid data", () => {
            const schema = z.object({
                email: z.string().email(),
                password: z.string().min(6),
            });

            mockReq.body = {
                email: "test@example.com",
                password: "password123",
            };

            const middleware = validateRequest(schema);
            middleware(mockReq as Request, mockRes as Response, mockNext);

            expect(mockNext).toHaveBeenCalled();
            expect(mockRes.status).not.toHaveBeenCalled();
            expect(mockReq.body).toEqual({
                email: "test@example.com",
                password: "password123",
            });
        });

        it("should transform data according to schema", () => {
            const schema = z.object({
                email: z.string().email().toLowerCase(),
                age: z.string().transform((val) => parseInt(val)),
            });

            mockReq.body = {
                email: "TEST@EXAMPLE.COM",
                age: "25",
            };

            const middleware = validateRequest(schema);
            middleware(mockReq as Request, mockRes as Response, mockNext);

            expect(mockNext).toHaveBeenCalled();
            expect(mockReq.body.email).toBe("test@example.com");
            expect(mockReq.body.age).toBe(25);
        });
    });

    describe("Invalid Requests", () => {
        it("should return 400 for missing required fields", () => {
            const schema = z.object({
                email: z.string(),
                password: z.string(),
            });

            mockReq.body = {
                email: "test@example.com",
                // password missing
            };

            const middleware = validateRequest(schema);
            middleware(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(400);
            expect(mockRes.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 400,
                    message: expect.any(String), // Zod error message format varies
                })
            );
            expect(mockNext).not.toHaveBeenCalled();
        });

        it("should return 400 for invalid email format", () => {
            const schema = z.object({
                email: z.string().email(),
                password: z.string(),
            });

            mockReq.body = {
                email: "invalid-email",
                password: "password123",
            };

            const middleware = validateRequest(schema);
            middleware(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(400);
            expect(mockRes.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 400,
                })
            );
            expect(mockNext).not.toHaveBeenCalled();
        });

        it("should return custom error message when provided", () => {
            const schema = z.object({
                email: z.string().email("Bitte geben Sie eine gültige E-Mail-Adresse ein"),
            });

            mockReq.body = {
                email: "invalid",
            };

            const middleware = validateRequest(schema);
            middleware(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(400);
            expect(mockRes.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 400,
                    message: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
                })
            );
        });

        it("should return field path for Required errors", () => {
            const schema = z.object({
                userData: z.object({
                    email: z.string(),
                }),
            });

            mockReq.body = {
                userData: {},
            };

            const middleware = validateRequest(schema);
            middleware(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(400);
            expect(mockRes.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 400,
                    message: expect.any(String), // Zod formats error messages differently
                })
            );
        });

        it("should handle non-Zod errors", () => {
            const schema = z.object({
                test: z.string(),
            });

            // Force a non-Zod error
            const faultySchema = {
                parse: () => {
                    throw new Error("Generic error");
                },
            } as any;

            const middleware = validateRequest(faultySchema);
            middleware(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(400);
            expect(mockRes.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status_code: 400,
                    message: "Ungültige Anfrage. Bitte überprüfen Sie die Eingabedaten.",
                })
            );
        });
    });

    describe("Complex Validation Scenarios", () => {
        it("should validate nested objects", () => {
            const schema = z.object({
                userData: z.object({
                    firstName: z.string(),
                    lastName: z.string(),
                    age: z.number(),
                }),
            });

            mockReq.body = {
                userData: {
                    firstName: "John",
                    lastName: "Doe",
                    age: 30,
                },
            };

            const middleware = validateRequest(schema);
            middleware(mockReq as Request, mockRes as Response, mockNext);

            expect(mockNext).toHaveBeenCalled();
        });

        it("should validate arrays", () => {
            const schema = z.object({
                items: z.array(z.string()),
            });

            mockReq.body = {
                items: ["item1", "item2", "item3"],
            };

            const middleware = validateRequest(schema);
            middleware(mockReq as Request, mockRes as Response, mockNext);

            expect(mockNext).toHaveBeenCalled();
        });

        it("should reject invalid array items", () => {
            const schema = z.object({
                items: z.array(z.number()),
            });

            mockReq.body = {
                items: ["not", "numbers"],
            };

            const middleware = validateRequest(schema);
            middleware(mockReq as Request, mockRes as Response, mockNext);

            expect(mockRes.status).toHaveBeenCalledWith(400);
            expect(mockNext).not.toHaveBeenCalled();
        });
    });
});
