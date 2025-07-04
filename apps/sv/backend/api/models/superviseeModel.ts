import { Schema } from "mongoose";
import encrypt from "mongoose-encryption";
import { mongoose } from "@blueprint/shared/config/db/databaseConfig";

const superviseeSchema = new Schema({
    supervisorId: {
        required: true,
        type: Schema.Types.ObjectId,
        ref: "Supervisor",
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
    streetAndHouseNumber: {
        required: true,
        type: String,
        trim: true,
    },
    postalCode: {
        required: true,
        type: String,
        trim: true,
    },
    city: {
        required: true,
        type: String,
        trim: true,
    },
    country: {
        required: true,
        type: String,
        trim: true,
    },
    email: {
        type: String,
        trim: true,
    },
    costBearer: {
        required: true,
        type: String,
        trim: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

superviseeSchema.plugin(encrypt, {
    encryptionKey: process.env.ENCRYPTION_KEY || "",
    signingKey: process.env.SIGNING_KEY || "",
    encryptedFields: [
        "firstName",
        "lastName",
        "streetAndHouseNumber",
        "postalCode",
        "city",
        "country",
        "costBearer",
    ],
});

export const Supervisee = mongoose.model("Supervisee", superviseeSchema);