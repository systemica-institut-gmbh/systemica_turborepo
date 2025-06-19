import { Schema } from "mongoose";
import { mongoose } from "@blueprint/shared/config/db/databaseConfig";

const cancellationFeeInvoiceAppSchema = new Schema({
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

const CancellationFeeInvoiceSchema = mongoose.model(
    "cancellationFeeInvoice",
    cancellationFeeInvoiceAppSchema
);
module.exports = { CancellationFeeInvoiceSchema };
