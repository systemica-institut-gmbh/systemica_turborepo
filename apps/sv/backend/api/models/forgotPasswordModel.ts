import { Schema } from "mongoose";
import { mongoose } from "@blueprint/shared/config/db/databaseConfig";

const forgotPasswordSchema = new Schema({
    supervisorId: { type: Schema.Types.ObjectId, ref: "Supervisor", required: true },
    createdAt: { type: Date, default: Date.now },
});

export const ForgotPassword = mongoose.model("ForgotPassword", forgotPasswordSchema); 