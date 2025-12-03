import { Schema } from "mongoose";
import { mongoose } from "@repo/shared";
import encrypt from "mongoose-encryption";

export interface IFormData {
    serialNumber: number;
    resultData: any[];
    createdAt?: Date;
    updatedAt?: Date;
}

const formDataSchema = new Schema<IFormData>(
    {
        serialNumber: {
            type: Number,
            required: true,
            unique: true,
        },
        resultData: {
            required: true,
            type: Schema.Types.Mixed, // Store as Mixed to handle complex JSON data
        },
    },
    { timestamps: true }
);

const encryptionKey = process.env.ENCRYPTION_KEY;
const signingKey = process.env.SIGNING_KEY;

if (!encryptionKey || !signingKey) {
    throw new Error("Encryption and signing keys are required");
}

formDataSchema.plugin(encrypt, {
    encryptionKey: encryptionKey,
    signingKey: signingKey,
    encryptedFields: ["resultData"],
});

export const FormDataSchema = mongoose.model<IFormData>("formData", formDataSchema);
