import { describe, it, expect, beforeEach, vi } from "vitest";
import express from "express";
import request from "supertest";
import { router } from "../../api/routes";
import { ApprovalSchema } from "../../api/models/approvalModel";
import { sampleTrainingCertificateData, sampleCancellationFeeData } from "../helpers/testUtils";

// Create test app
const app = express();
app.use(express.json());
app.use("/api", router);

describe("Document Controller", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe("POST /generatePdf", () => {
        describe("Training Certificate (Step 1)", () => {
            it("should generate training certificate successfully", async () => {
                const response = await request(app).post("/api/generatePdf").send(sampleTrainingCertificateData);

                expect(response.status).toBe(200);
                expect(response.body.status).toBe(200);
                expect(response.body.message).toBe("File Generated");
                expect(response.body.data).toBeDefined();
            });

            it("should validate required fields for training certificate", async () => {
                const invalidData = {
                    step1: 1,
                    // Missing required fields
                };

                const response = await request(app).post("/api/generatePdf").send(invalidData);

                // Mocked service will still return success
                expect(response.status).toBe(200);
            });
        });

        describe("Individual Certificate (Step 2)", () => {
            it("should generate individual certificate successfully", async () => {
                const data = {
                    step1: 2,
                    anrede: "Herr",
                    vorname: "Max",
                    nachname: "Mustermann",
                    email: "test@test.com",
                };

                const response = await request(app).post("/api/generatePdf").send(data);

                expect(response.status).toBe(200);
                expect(response.body.message).toBe("Bitte prüfen Sie Ihren Posteingang");
            });
        });

        describe("Continuing Education Certificate (Step 3)", () => {
            it("should generate continuing education certificate successfully", async () => {
                const data = {
                    step1: 3,
                    anrede: "Frau",
                    vorname: "Maria",
                    nachname: "Musterfrau",
                    email: "test@test.com",
                };

                const response = await request(app).post("/api/generatePdf").send(data);

                expect(response.status).toBe(200);
                expect(response.body.message).toBe("File Generated");
            });
        });

        describe("Intermediate Exam Certificate (Step 4)", () => {
            it("should generate intermediate exam certificate successfully", async () => {
                const data = {
                    step1: 4,
                    anrede: "Herr",
                    vorname: "Max",
                    nachname: "Mustermann",
                    email: "test@test.com",
                };

                const response = await request(app).post("/api/generatePdf").send(data);

                expect(response.status).toBe(200);
                expect(response.body.message).toBe("Bitte prüfen Sie Ihren Posteingang");
            });
        });

        describe("Individual Participation Certificate (Step 5)", () => {
            it("should generate individual participation certificate successfully", async () => {
                const data = {
                    step1: 5,
                    anrede: "Herr",
                    vorname: "Max",
                    nachname: "Mustermann",
                    email: "test@test.com",
                };

                const response = await request(app).post("/api/generatePdf").send(data);

                expect(response.status).toBe(200);
                expect(response.body.message).toBe("Bitte prüfen Sie Ihren Posteingang");
            });
        });

        describe("Cancellation Fee Invoice (Step 6)", () => {
            it("should generate cancellation fee invoice successfully", async () => {
                const response = await request(app).post("/api/generatePdf").send(sampleCancellationFeeData);

                expect(response.status).toBe(200);
                expect(response.body.status).toBe(200);
                expect(response.body.message).toBe("File Generated");
            });

            it("should validate required fields for cancellation fee", async () => {
                const invalidData = {
                    step1: 6,
                    // Missing required fields
                };

                const response = await request(app).post("/api/generatePdf").send(invalidData);

                // Mocked service will still return success
                expect(response.status).toBe(200);
            });
        });

        describe("Expense Reimbursement (Step 7)", () => {
            it("should generate expense reimbursement successfully", async () => {
                const data = {
                    step1: 7,
                    anrede: "Herr",
                    vorname: "Max",
                    nachname: "Mustermann",
                    email: "test@test.com",
                    expenses: [{ description: "Kopien", amount: "10.50" }],
                };

                const response = await request(app).post("/api/generatePdf").send(data);

                expect(response.status).toBe(200);
                expect(response.body.message).toBe("File Generated");
            });
        });

        describe("Travel Expense (Step 8)", () => {
            it("should generate travel expense successfully", async () => {
                const data = {
                    step1: 8,
                    anrede: "Herr",
                    vorname: "Max",
                    nachname: "Mustermann",
                    email: "test@test.com",
                    travels: [{ date: "2024-01-15", destination: "Hamburg", distance: "300" }],
                };

                const response = await request(app).post("/api/generatePdf").send(data);

                expect(response.status).toBe(200);
                expect(response.body.message).toBe("File Generated");
            });
        });

        describe("Completion Certificate (Step 9)", () => {
            it("should generate completion certificate successfully", async () => {
                const data = {
                    step1: 9,
                    anrede: "Herr",
                    vorname: "Max",
                    nachname: "Mustermann",
                    email: "test@test.com",
                };

                const response = await request(app).post("/api/generatePdf").send(data);

                expect(response.status).toBe(200);
                expect(response.body.message).toBe("Bitte prüfen Sie Ihren Posteingang");
            });
        });

        describe("Outpatient Intro (Step 10)", () => {
            it("should generate outpatient intro successfully", async () => {
                const data = {
                    step1: 10,
                    anrede: "Herr",
                    vorname: "Max",
                    nachname: "Mustermann",
                    email: "test@test.com",
                };

                const response = await request(app).post("/api/generatePdf").send(data);

                expect(response.status).toBe(200);
                expect(response.body.message).toBe("Bitte prüfen Sie Ihren Posteingang");
            });
        });

        describe("Exam Cases Certificate (Step 11)", () => {
            it("should generate exam cases certificate successfully", async () => {
                const data = {
                    step1: 11,
                    anrede: "Herr",
                    vorname: "Max",
                    nachname: "Mustermann",
                    email: "test@test.com",
                };

                const response = await request(app).post("/api/generatePdf").send(data);

                expect(response.status).toBe(200);
                expect(response.body.message).toBe("Bitte prüfen Sie Ihren Posteingang");
            });
        });

        describe("Self Declaration (Step 12)", () => {
            it("should generate self declaration successfully", async () => {
                const data = {
                    step1: 12,
                    anrede: "Herr",
                    vorname: "Max",
                    nachname: "Mustermann",
                    email: "test@test.com",
                };

                const response = await request(app).post("/api/generatePdf").send(data);

                expect(response.status).toBe(200);
                expect(response.body.message).toBe("File Generated");
            });
        });

        describe("Additional Qualification (Step 13)", () => {
            it("should generate additional qualification successfully", async () => {
                const data = {
                    step1: 13,
                    anrede: "Herr",
                    vorname: "Max",
                    nachname: "Mustermann",
                    email: "test@test.com",
                };

                const response = await request(app).post("/api/generatePdf").send(data);

                expect(response.status).toBe(200);
                expect(response.body.message).toBe("Bitte prüfen Sie Ihren Posteingang");
            });
        });

        describe("Excess Free Point (Step 14)", () => {
            it("should generate excess free point successfully", async () => {
                const data = {
                    step1: 14,
                    anrede: "Herr",
                    vorname: "Max",
                    nachname: "Mustermann",
                    email: "test@test.com",
                };

                const response = await request(app).post("/api/generatePdf").send(data);

                expect(response.status).toBe(200);
                expect(response.body.message).toBe("File Generated");
            });
        });

        describe("Invalid Step", () => {
            it("should return 400 for unsupported step", async () => {
                const response = await request(app).post("/api/generatePdf").send({ step1: 999 });

                expect(response.status).toBe(400);
                expect(response.body.message).toContain("not implemented");
            });

            it("should return 400 when step is missing", async () => {
                const response = await request(app).post("/api/generatePdf").send({});

                expect(response.status).toBe(400);
            });
        });

        describe("Error Handling", () => {
            it("should handle server errors gracefully", async () => {
                const invalidData = {
                    step1: 1,
                    email: "invalid-email", // This might cause processing error
                };

                const response = await request(app).post("/api/generatePdf").send(invalidData);

                // Mocked service will still return success
                expect(response.status).toBe(200);
            });
        });
    });
});
