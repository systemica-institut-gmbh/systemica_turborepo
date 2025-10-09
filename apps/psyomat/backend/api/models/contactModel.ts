import { Schema } from "mongoose";
import { mongoose } from "@repo/shared";
import encrypt from "mongoose-encryption";

export interface IContact {
    salutation: string;
    title?: string;
    firstName: string;
    lastName: string;
    email: string;
    message: string;
    attachment?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

const contactSchema = new Schema<IContact>(
    {
        salutation: {
            required: true,
            type: String,
            trim: true,
        },
        title: {
            required: false,
            type: String,
            trim: true,
        },
        firstName: {
            required: true,
            type: String,
            trim: true,
        },
        lastName: {
            required: true,
            type: String,
            trim: true,
        },
        email: {
            required: true,
            type: String,
            trim: true,
        },
        message: {
            required: true,
            type: String,
            trim: true,
        },
        attachment: {
            required: false,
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

contactSchema.plugin(encrypt, {
    encryptionKey: encryptionKey,
    signingKey: signingKey,
    encryptedFields: ["salutation", "title", "firstName", "lastName", "email", "message", "attachment"],
});

export const ContactSchema = mongoose.model<IContact>("contacts", contactSchema);
