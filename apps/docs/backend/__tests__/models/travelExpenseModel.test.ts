import { describe, it, expect } from "vitest";
import { TravelExpenseSchema } from "../../api/models/travelExpenseModel";

describe("TravelExpense Model", () => {
    describe("Schema Validation", () => {
        it("should create travel expense with required fields", async () => {
            const travelExpense = await TravelExpenseSchema.create({
                invoiceNumber: "TE30092501",
            });

            expect(travelExpense).toBeDefined();
            expect(travelExpense.invoiceNumber).toBe("TE30092501");
            expect(travelExpense.createdAt).toBeInstanceOf(Date);
        });

        it("should require invoiceNumber field", async () => {
            await expect(TravelExpenseSchema.create({})).rejects.toThrow();
        });

        it("should set createdAt automatically", async () => {
            const travelExpense = await TravelExpenseSchema.create({
                invoiceNumber: "TE30092502",
            });

            expect(travelExpense.createdAt).toBeDefined();
            expect(travelExpense.createdAt).toBeInstanceOf(Date);
        });
    });

    describe("CRUD Operations", () => {
        it("should find travel expense by ID", async () => {
            const travelExpense = await TravelExpenseSchema.create({
                invoiceNumber: "TE30092503",
            });

            const found = await TravelExpenseSchema.findById(travelExpense._id);

            expect(found).toBeDefined();
            expect(found?._id).toEqual(travelExpense._id);
            expect(found?.invoiceNumber).toBe("TE30092503");
        });

        it("should find travel expense by invoice number", async () => {
            await TravelExpenseSchema.create({
                invoiceNumber: "TE30092504",
            });

            const found = await TravelExpenseSchema.findOne({
                invoiceNumber: "TE30092504",
            });

            expect(found).toBeDefined();
            expect(found?.invoiceNumber).toBe("TE30092504");
        });

        it("should delete travel expense by ID", async () => {
            const travelExpense = await TravelExpenseSchema.create({
                invoiceNumber: "TE30092505",
            });

            await TravelExpenseSchema.findByIdAndDelete(travelExpense._id);

            const deleted = await TravelExpenseSchema.findById(travelExpense._id);

            expect(deleted).toBeNull();
        });

        it("should count travel expenses", async () => {
            await TravelExpenseSchema.create({ invoiceNumber: "TE30092506" });
            await TravelExpenseSchema.create({ invoiceNumber: "TE30092507" });

            const count = await TravelExpenseSchema.countDocuments();

            expect(count).toBeGreaterThanOrEqual(2);
        });
    });

    describe("Invoice Number Format", () => {
        it("should accept standard invoice number format", async () => {
            const travelExpense = await TravelExpenseSchema.create({
                invoiceNumber: "TE30092508",
            });

            expect(travelExpense.invoiceNumber).toBe("TE30092508");
        });

        it("should accept invoice numbers with underscores", async () => {
            const travelExpense = await TravelExpenseSchema.create({
                invoiceNumber: "TE_30092509",
            });

            expect(travelExpense.invoiceNumber).toBe("TE_30092509");
        });

        it("should handle long invoice numbers", async () => {
            const longInvoiceNumber = "TE30092510_Extra_Long_Invoice_Number_12345";
            const travelExpense = await TravelExpenseSchema.create({
                invoiceNumber: longInvoiceNumber,
            });

            expect(travelExpense.invoiceNumber).toBe(longInvoiceNumber);
        });
    });

    describe("Edge Cases", () => {
        it("should return null for non-existent ID", async () => {
            const nonExistentId = "507f1f77bcf86cd799439011";
            const found = await TravelExpenseSchema.findById(nonExistentId);

            expect(found).toBeNull();
        });

        it("should handle duplicate invoice numbers", async () => {
            await TravelExpenseSchema.create({ invoiceNumber: "TE30092511" });

            // Should allow duplicates (no unique constraint)
            const duplicate = await TravelExpenseSchema.create({
                invoiceNumber: "TE30092511",
            });

            expect(duplicate).toBeDefined();
        });
    });

    describe("Model Properties", () => {
        it("should have correct model name", async () => {
            expect(TravelExpenseSchema.modelName).toBe("travelExpense");
        });

        it("should have correct collection name", async () => {
            expect(TravelExpenseSchema.collection.name).toBe("travelexpenses");
        });
    });
});
