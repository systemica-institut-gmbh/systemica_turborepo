import { Schema } from "mongoose";
import { mongoose } from "@repo/shared";
import encrypt from "mongoose-encryption";

export interface IDownload {
    fileName: string;
    base64File: string;
    email: string;
    password: string;
    patientCode: string;
}

const downloadAppSchema = new Schema<IDownload>(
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
        email: {
            required: true,
            type: String,
            trim: true,
        },
        password: {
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

downloadAppSchema.plugin(encrypt, {
    encryptionKey: encryptionKey,
    signingKey: signingKey,
    encryptedFields: ["base64File", "fileName", "email", "password", "patientCode"],
});

export const DownloadSchema = mongoose.models.downloads || mongoose.model<IDownload>("downloads", downloadAppSchema);
