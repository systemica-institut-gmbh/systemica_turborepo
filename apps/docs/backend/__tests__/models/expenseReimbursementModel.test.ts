import { describe, it, expect } from "vitest";
import { ExpenseReimbursementInvoiceSchema } from "../../api/models/expenseReimbursementModel";

describe("ExpenseReimbursement Model", () => {
    describe("Schema Validation", () => {
        it("should create expense reimbursement with required fields", async () => {
            const expenseReimbursement = await ExpenseReimbursementInvoiceSchema.create({
                invoiceNumber: "ER30092501",
            });

            expect(expenseReimbursement).toBeDefined();
            expect(expenseReimbursement.invoiceNumber).toBe("ER30092501");
            expect(expenseReimbursement.createdAt).toBeInstanceOf(Date);
        });

        it("should require invoiceNumber field", async () => {
            await expect(ExpenseReimbursementInvoiceSchema.create({})).rejects.toThrow();
        });

        it("should set createdAt automatically", async () => {
            const expenseReimbursement = await ExpenseReimbursementInvoiceSchema.create({
                invoiceNumber: "ER30092502",
            });

            expect(expenseReimbursement.createdAt).toBeDefined();
            expect(expenseReimbursement.createdAt).toBeInstanceOf(Date);
        });
    });

    describe("CRUD Operations", () => {
        it("should find expense reimbursement by ID", async () => {
            const expenseReimbursement = await ExpenseReimbursementInvoiceSchema.create({
                invoiceNumber: "ER30092503",
            });

            const found = await ExpenseReimbursementInvoiceSchema.findById(expenseReimbursement._id);

            expect(found).toBeDefined();
            expect(found?._id).toEqual(expenseReimbursement._id);
            expect(found?.invoiceNumber).toBe("ER30092503");
        });

        it("should find expense reimbursement by invoice number", async () => {
            await ExpenseReimbursementInvoiceSchema.create({
                invoiceNumber: "ER30092504",
            });

            const found = await ExpenseReimbursementInvoiceSchema.findOne({
                invoiceNumber: "ER30092504",
            });

            expect(found).toBeDefined();
            expect(found?.invoiceNumber).toBe("ER30092504");
        });

        it("should delete expense reimbursement by ID", async () => {
            const expenseReimbursement = await ExpenseReimbursementInvoiceSchema.create({
                invoiceNumber: "ER30092505",
            });

            await ExpenseReimbursementInvoiceSchema.findByIdAndDelete(expenseReimbursement._id);

            const deleted = await ExpenseReimbursementInvoiceSchema.findById(expenseReimbursement._id);

            expect(deleted).toBeNull();
        });

        it("should count expense reimbursements", async () => {
            await ExpenseReimbursementInvoiceSchema.create({ invoiceNumber: "ER30092506" });
            await ExpenseReimbursementInvoiceSchema.create({ invoiceNumber: "ER30092507" });

            const count = await ExpenseReimbursementInvoiceSchema.countDocuments();

            expect(count).toBeGreaterThanOrEqual(2);
        });
    });

    describe("Invoice Number Format", () => {
        it("should accept standard invoice number format", async () => {
            const expenseReimbursement = await ExpenseReimbursementInvoiceSchema.create({
                invoiceNumber: "ER30092508",
            });

            expect(expenseReimbursement.invoiceNumber).toBe("ER30092508");
        });

        it("should accept invoice numbers with underscores", async () => {
            const expenseReimbursement = await ExpenseReimbursementInvoiceSchema.create({
                invoiceNumber: "ER_30092509",
            });

            expect(expenseReimbursement.invoiceNumber).toBe("ER_30092509");
        });

        it("should handle long invoice numbers", async () => {
            const longInvoiceNumber = "ER30092510_Extra_Long_Invoice_Number_12345";
            const expenseReimbursement = await ExpenseReimbursementInvoiceSchema.create({
                invoiceNumber: longInvoiceNumber,
            });

            expect(expenseReimbursement.invoiceNumber).toBe(longInvoiceNumber);
        });
    });

    describe("Edge Cases", () => {
        it("should return null for non-existent ID", async () => {
            const nonExistentId = "507f1f77bcf86cd799439011";
            const found = await ExpenseReimbursementInvoiceSchema.findById(nonExistentId);

            expect(found).toBeNull();
        });

        it("should handle duplicate invoice numbers", async () => {
            await ExpenseReimbursementInvoiceSchema.create({ invoiceNumber: "ER30092511" });

            // Should allow duplicates (no unique constraint)
            const duplicate = await ExpenseReimbursementInvoiceSchema.create({
                invoiceNumber: "ER30092511",
            });

            expect(duplicate).toBeDefined();
        });
    });

    describe("Model Properties", () => {
        it("should have correct model name", async () => {
            expect(ExpenseReimbursementInvoiceSchema.modelName).toBe("expenseReimbursementInvoice");
        });

        it("should have correct collection name", async () => {
            expect(ExpenseReimbursementInvoiceSchema.collection.name).toBe("expensereimbursementinvoices");
        });
    });
});
