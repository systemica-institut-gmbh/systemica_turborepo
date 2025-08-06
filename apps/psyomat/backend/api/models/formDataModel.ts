import { Schema } from "mongoose";
import { mongoose } from "@blueprint/shared/config/db/databaseConfig";
import encrypt from "mongoose-encryption";

export interface IFormData {
    resultData: any[];
}

const formDataSchema = new Schema<IFormData>(
    {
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
