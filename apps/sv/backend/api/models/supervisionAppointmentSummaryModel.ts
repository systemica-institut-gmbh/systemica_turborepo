import { Schema } from "mongoose";
import encrypt from "mongoose-encryption";
import { mongoose } from "@blueprint/shared/config/db/databaseConfig";

const supervisionAppointmentSummarySchema = new Schema({
    supervisorId: { type: Schema.Types.ObjectId, ref: "Supervisor", required: true },
    supervisionAppointmentIds: [
        {
            type: Schema.Types.ObjectId,
            ref: "SupervisionAppointment",
        },
    ],
    name: {
        type: String,
        trim: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

supervisionAppointmentSummarySchema.plugin(encrypt, {
    encryptionKey: process.env.ENCRYPTION_KEY || "",
    signingKey: process.env.SIGNING_KEY || "",
    encryptedFields: ["supervisionAppointmentIds", "name"],
});

export const SupervisionAppointmentSummary = mongoose.model("SupervisionAppointmentSummary", supervisionAppointmentSummarySchema); 