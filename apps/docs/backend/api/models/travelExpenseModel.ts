import { Schema } from "mongoose";
import { mongoose } from "@repo/shared";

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

const TravelExpenseSchema = mongoose.model("travelExpense", travelExpenseAppSchema);
export { TravelExpenseSchema };
