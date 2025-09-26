import { Schema } from "mongoose";
import { mongoose } from "@repo/shared";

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

const CancellationFeeInvoiceSchema = mongoose.model("cancellationFeeInvoice", cancellationFeeInvoiceAppSchema);

export { CancellationFeeInvoiceSchema };
