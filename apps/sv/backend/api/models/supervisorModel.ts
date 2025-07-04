import { Schema } from "mongoose";
import { mongoose } from "@blueprint/shared/config/db/databaseConfig";
import encrypt from "mongoose-encryption";

const supervisorSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        trim: true,
    },
    salutation: { type: String },
    title: { type: String, trim: true },
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },
    streetAndHouseNumber: { type: String, trim: true },
    postalCode: { type: String, trim: true },
    city: { type: String, trim: true },
    country: { type: String, trim: true },
    phone: { type: String, trim: true },
    jobTitle: { type: String, trim: true },
    taxNumber: { type: String, trim: true },
    bankName: { type: String, trim: true },
    bic: { type: String, trim: true },
    iban: { type: String, trim: true },
    invoiceEmail: { type: String, trim: true },
    priceForSingle: { type: Number },
    priceForGroup: { type: Number },
    standardSalesTax: { type: String, trim: true },
    token: { type: String, trim: true },
    isAdmin: {
        type: Number,
        default: 0,
        enum: [0, 1], // 0 = regular user, 1 = admin
    },
    isFirst: {
        type: Number,
        default: 0,
        enum: [0, 1], // 0 = not first, 1 = first user
    },
    status: {
        type: Number,
        default: 0,
        enum: [0, 1, 2, 3], // 0 = pending, 1 = active, 2 = inactive, 3 = deleted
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

// Update timestamp on save
supervisorSchema.pre('save', function (next) {
    this.updatedAt = new Date();
    next();
});

supervisorSchema.plugin(encrypt, {
    encryptionKey: process.env.ENCRYPTION_KEY || "",
    signingKey: process.env.SIGNING_KEY || "",
    encryptedFields: [
        "salutation",
        "title",
        "firstName",
        "lastName",
        "streetAndHouseNumber",
        "postalCode",
        "city",
        "country",
        "phone",
        "jobTitle",
        "taxNumber",
        "bankName",
        "bic",
        "iban",
        "invoiceEmail",
        "priceForSingle",
        "priceForGroup",
        "standardSalesTax",
    ],
});

const SupervisorSchema = mongoose.model("supervisor", supervisorSchema);
export { SupervisorSchema }; 