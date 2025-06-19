import { Schema } from "mongoose";
import { mongoose } from "@blueprint/shared/config/db/databaseConfig";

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
