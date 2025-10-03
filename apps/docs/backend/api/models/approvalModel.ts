import { Schema } from "mongoose";
import { mongoose } from "@repo/shared";
import encrypt from "mongoose-encryption";

// For now, using placeholder values - you should replace these with your actual keys
const SOME_32BYTE_BASE64_STRING = process.env.ENCRYPTION_KEY || "";
const SOME_64BYTE_BASE64_STRING = process.env.SIGNING_KEY || "";

const approvalAppSchema = new Schema({
    file_name: {
        type: String,
        trim: true,
    },
    multi_file_name: {
        type: [String],
    },
    allData: {
        required: true,
        type: Object,
    },
    status: {
        type: String,
        default: "0",
        ref: "0 = Pending, 1 = Approved, 2 = Rejected",
    },
    createdAt: {
        type: Date,
        default: new Date(),
    },
    updatedAt: {
        type: Date,
    },
});

approvalAppSchema.plugin(encrypt, {
    encryptionKey: SOME_32BYTE_BASE64_STRING,
    signingKey: SOME_64BYTE_BASE64_STRING,
    encryptedFields: ["allData", "file_name"],
});

const ApprovalSchema = mongoose.model("approval", approvalAppSchema);
export { ApprovalSchema };
