import { SupervisorSchema } from "../models/supervisorModel";
import sendEmail, { teamEmail } from "@package/utils/email/sendEmail";
import * as bcrypt from "bcryptjs";

export async function saveAccountSettings(userId: string, requestBody: any) {
    const user = await SupervisorSchema.findById(userId).select("-__v");
    if (!user) return null;
    for (const key in requestBody) {
        if (Object.prototype.hasOwnProperty.call(requestBody, key)) {
            (user as any)[key] = requestBody[key];
        }
    }
    if (user?.isFirst === 1) {
        const subject = `New Supervisor ${requestBody?.title ? requestBody?.title : ""} ${requestBody?.firstName} ${requestBody?.lastName} registered at SV`;
        const adminPortalLink = process.env.FRONTEND_URL + "admin";
        await sendEmail({
            email: teamEmail,
            subject,
            emailTemplate: {
                contentFileName: "registration",
                baseData: { emailSubject: subject },
                greetingsData: { recipientGreetingName: "Systemica" },
                contentData: {
                    title: requestBody?.title || "",
                    firstName: requestBody?.firstName,
                    lastName: requestBody?.lastName,
                    streetAndHouseNumber: requestBody?.streetAndHouseNumber,
                    postalCode: requestBody?.postalCode,
                    city: requestBody?.city,
                    email: requestBody?.email,
                    adminPortalLink,
                },
            },
        });
    }
    if (requestBody?.salutation === " ") {
        user.salutation = " ";
    }
    if (requestBody?.password) {
        const encryptedPassword = await bcrypt.hash(requestBody?.password, 10);
        user.password = encryptedPassword;
    }
    user.isAdmin = 0;
    user.isFirst = 0;
    await user.save();
    return user;
}

export async function getAccountSettings(userId: string) {
    return SupervisorSchema.findById(userId).select("-__v -token -password");
}

export async function getAllSupervisors() {
    return SupervisorSchema.find({
        isAdmin: { $ne: 1 },
        status: { $ne: 3 },
        isFirst: { $ne: 1 },
    }).select("-__v -token -password");
}
