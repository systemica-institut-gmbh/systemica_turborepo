import { describe, it, expect } from "vitest";
import { CancellationFeeInvoiceSchema } from "../../api/models/cancellationFeeModel";

describe("CancellationFee Model", () => {
    describe("Schema Validation", () => {
        it("should create cancellation fee with required fields", async () => {
            const cancellationFee = await CancellationFeeInvoiceSchema.create({
                invoiceNumber: "AH30092501",
            });

            expect(cancellationFee).toBeDefined();
            expect(cancellationFee.invoiceNumber).toBe("AH30092501");
            expect(cancellationFee.createdAt).toBeInstanceOf(Date);
        });

        it("should require invoiceNumber field", async () => {
            await expect(CancellationFeeInvoiceSchema.create({})).rejects.toThrow();
        });

        it("should set createdAt automatically", async () => {
            const cancellationFee = await CancellationFeeInvoiceSchema.create({
                invoiceNumber: "AH30092502",
            });

            expect(cancellationFee.createdAt).toBeDefined();
            expect(cancellationFee.createdAt).toBeInstanceOf(Date);
        });
    });

    describe("CRUD Operations", () => {
        it("should find cancellation fee by ID", async () => {
            const cancellationFee = await CancellationFeeInvoiceSchema.create({
                invoiceNumber: "AH30092503",
            });

            const found = await CancellationFeeInvoiceSchema.findById(cancellationFee._id);

            expect(found).toBeDefined();
            expect(found?._id).toEqual(cancellationFee._id);
            expect(found?.invoiceNumber).toBe("AH30092503");
        });

        it("should find cancellation fee by invoice number", async () => {
            await CancellationFeeInvoiceSchema.create({
                invoiceNumber: "AH30092504",
            });

            const found = await CancellationFeeInvoiceSchema.findOne({
                invoiceNumber: "AH30092504",
            });

            expect(found).toBeDefined();
            expect(found?.invoiceNumber).toBe("AH30092504");
        });

        it("should delete cancellation fee by ID", async () => {
            const cancellationFee = await CancellationFeeInvoiceSchema.create({
                invoiceNumber: "AH30092505",
            });

            await CancellationFeeInvoiceSchema.findByIdAndDelete(cancellationFee._id);

            const deleted = await CancellationFeeInvoiceSchema.findById(cancellationFee._id);

            expect(deleted).toBeNull();
        });

        it("should count cancellation fees", async () => {
            await CancellationFeeInvoiceSchema.create({ invoiceNumber: "AH30092506" });
            await CancellationFeeInvoiceSchema.create({ invoiceNumber: "AH30092507" });

            const count = await CancellationFeeInvoiceSchema.countDocuments();

            expect(count).toBeGreaterThanOrEqual(2);
        });
    });

    describe("Invoice Number Format", () => {
        it("should handle various invoice number formats", async () => {
            const cf1 = await CancellationFeeInvoiceSchema.create({ invoiceNumber: "AH30092508" });
            expect(cf1.invoiceNumber).toBe("AH30092508");

            const cf2 = await CancellationFeeInvoiceSchema.create({ invoiceNumber: "AH_30092509" });
            expect(cf2.invoiceNumber).toBe("AH_30092509");

            const longNumber = "AH30092510_Extra_Long_Invoice_Number_12345";
            const cf3 = await CancellationFeeInvoiceSchema.create({ invoiceNumber: longNumber });
            expect(cf3.invoiceNumber).toBe(longNumber);
        });
    });

    describe("Edge Cases", () => {
        it("should handle non-existent ID and allow duplicates", async () => {
            const found = await CancellationFeeInvoiceSchema.findById("507f1f77bcf86cd799439011");
            expect(found).toBeNull();

            await CancellationFeeInvoiceSchema.create({ invoiceNumber: "AH30092511" });
            const duplicate = await CancellationFeeInvoiceSchema.create({ invoiceNumber: "AH30092511" });
            expect(duplicate).toBeDefined();
        });
    });

    describe("Model Properties", () => {
        it("should have correct model and collection names", async () => {
            expect(CancellationFeeInvoiceSchema.modelName).toBe("cancellationFeeInvoice");
            expect(CancellationFeeInvoiceSchema.collection.name).toBe("cancellationfeeinvoices");
        });
    });
});
