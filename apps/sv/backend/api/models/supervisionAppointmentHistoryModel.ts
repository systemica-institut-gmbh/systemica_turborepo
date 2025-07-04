import { Schema } from "mongoose";
import encrypt from "mongoose-encryption";
import { mongoose } from "@blueprint/shared/config/db/databaseConfig";

const supervisionAppointmentHistorySchema = new Schema({
    supervisorId: { type: Schema.Types.ObjectId, ref: "Supervisor", required: true },
    superviseeId: { type: Schema.Types.ObjectId, ref: "Supervisee", required: true },
    supervisionAppointmentSummaryId: { type: Schema.Types.ObjectId, ref: "SupervisionAppointmentSummary", required: true },
    invoiceDate: { type: Date, trim: true, required: true },
    invoiceNumber: { type: String, trim: true, required: true },
    supervisorData: { type: Object, trim: true, required: true },
    superviseeData: { type: Object, trim: true, required: true },
    createdAt: { type: Date, default: Date.now },
});

supervisionAppointmentHistorySchema.plugin(encrypt, {
    encryptionKey: process.env.ENCRYPTION_KEY || "",
    signingKey: process.env.SIGNING_KEY || "",
    encryptedFields: [
        "invoiceNumber",
        "invoiceDate",
        "supervisorData",
        "superviseeData",
    ],
});

export const SupervisionAppointmentHistory = mongoose.model("SupervisionAppointmentHistory", supervisionAppointmentHistorySchema); 