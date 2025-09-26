import { Schema } from "mongoose";
import { mongoose } from "@repo/shared";

const expenseReimbursementInvoiceAppSchema = new Schema({
    // Rechnungsnummer
    invoiceNumber: {
        required: true,
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const ExpenseReimbursementInvoiceSchema = mongoose.model(
    "expenseReimbursementInvoice",
    expenseReimbursementInvoiceAppSchema
);
export { ExpenseReimbursementInvoiceSchema };
