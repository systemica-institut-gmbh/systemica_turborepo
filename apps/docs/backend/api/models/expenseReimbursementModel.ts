import { Schema } from "mongoose";
import { mongoose } from "@blueprint/shared/config/db/databaseConfig";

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
module.exports = { ExpenseReimbursementInvoiceSchema };
