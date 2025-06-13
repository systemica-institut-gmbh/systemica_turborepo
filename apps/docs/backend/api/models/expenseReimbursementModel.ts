const mongoose = require("mongoose");
const Schema = mongoose.Schema;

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
