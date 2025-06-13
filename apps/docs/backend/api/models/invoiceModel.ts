const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const travelExpenseAppSchema = new Schema({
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

const TravelExpenseSchema = mongoose.model(
    "travelExpense",
    travelExpenseAppSchema
);
module.exports = { TravelExpenseSchema };
