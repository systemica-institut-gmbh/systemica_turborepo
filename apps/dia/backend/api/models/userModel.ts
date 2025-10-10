import { mongoose } from "@repo/shared";
import encrypt from "mongoose-encryption";

export interface IUser {
    email: string;
    password: string;
    _id?: string;
}

const userAppSchema = new mongoose.Schema<IUser>({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
});

const encryptionKey = process.env.ENCRYPTION_KEY;
const signingKey = process.env.SIGNING_KEY;

if (!encryptionKey || !signingKey) {
    throw new Error("Encryption and signing keys are required");
}

userAppSchema.plugin(encrypt, {
    encryptionKey: encryptionKey,
    signingKey: signingKey,
    encryptedFields: ["password", "email"],
});

export const User = mongoose.models.User || mongoose.model<IUser>("User", userAppSchema);
