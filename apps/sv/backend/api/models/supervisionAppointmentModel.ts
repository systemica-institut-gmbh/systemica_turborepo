import { Schema } from "mongoose";
import { mongoose } from "@blueprint/shared/config/db/databaseConfig";
import encrypt from "mongoose-encryption";

const supervisionAppointmentSchema = new Schema({
    supervisorId: { type: Schema.Types.ObjectId, ref: "Supervisor", required: true },
    superviseeId: { type: Schema.Types.ObjectId, ref: "Supervisee", required: true },
    date: { type: Date, trim: true, required: true },
    setting: { type: String, trim: true, required: true },
    value: { type: String, trim: true, required: true },
    invoiceCreated: { type: Number, default: 0, required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

supervisionAppointmentSchema.plugin(encrypt, {
    encryptionKey: process.env.ENCRYPTION_KEY || "",
    signingKey: process.env.SIGNING_KEY || "",
    encryptedFields: ["date", "setting", "value"],
});

export const SupervisionAppointment = mongoose.model("SupervisionAppointment", supervisionAppointmentSchema);