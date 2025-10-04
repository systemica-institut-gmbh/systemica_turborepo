import { Schema } from "mongoose";
import encrypt from "mongoose-encryption";
import { mongoose } from "@repo/shared";

const superviseeSchema = new Schema(
    {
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
            index: false,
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
    },
    {
        autoIndex: false,
    }
);

const encryptionKey = process.env.ENCRYPTION_KEY;
const signingKey = process.env.SIGNING_KEY;

if (!encryptionKey || !signingKey) {
    throw new Error("Encryption and signing keys are required");
}

superviseeSchema.plugin(encrypt, {
    encryptionKey: encryptionKey as string,
    signingKey: signingKey as string,
    encryptedFields: ["firstName", "lastName", "streetAndHouseNumber", "postalCode", "city", "country", "costBearer"],
});

superviseeSchema.on("index", async function (error) {
    if (error) {
        console.error("Index error:", error);
    } else {
        try {
            const collection = mongoose.model("Supervisee").collection;
            const indexes = await collection.listIndexes().toArray();

            for (const index of indexes) {
                if (index.name && typeof index.name === "string" && index.name !== "_id_") {
                    await collection.dropIndex(index.name);
                    console.log(`Dropped index: ${index.name}`);
                }
            }
        } catch (err) {
            console.error("Error dropping indexes:", err);
        }
    }
});

export const Supervisee = mongoose.model("Supervisee", superviseeSchema);
