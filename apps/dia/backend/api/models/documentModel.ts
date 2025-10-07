import { Schema } from "mongoose";
import { mongoose } from "@repo/shared";
import encrypt from "mongoose-encryption";

export interface IDocument {
    fileName: string;
    base64File: string;
    patientCode: string;
}

const documentAppSchema = new Schema<IDocument>(
    {
        fileName: {
            required: true,
            type: String,
            trim: true,
        },
        base64File: {
            required: true,
            type: String,
            trim: true,
        },
        patientCode: {
            required: true,
            type: String,
            trim: true,
        },
    },
    { timestamps: true }
);

const encryptionKey = process.env.ENCRYPTION_KEY;
const signingKey = process.env.SIGNING_KEY;

if (!encryptionKey || !signingKey) {
    throw new Error("Encryption and signing keys are required");
}

documentAppSchema.plugin(encrypt, {
    encryptionKey: encryptionKey,
    signingKey: signingKey,
    encryptedFields: ["base64File", "fileName", "patientCode"],
});

export const DocumentSchema = mongoose.models.documents || mongoose.model<IDocument>("documents", documentAppSchema);
