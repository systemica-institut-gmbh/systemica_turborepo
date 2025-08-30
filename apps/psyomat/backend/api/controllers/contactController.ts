import { Request, Response } from "express";
import path from "path";
import fs from "fs";
import { ContactSchema } from "../models/contactModel";
import sendEmail from "@package/utils/email/sendEmail";
import { SmtpTemplate } from "@blueprint/shared/interfaces/email/smtpInterface";

// Keep Psyomat-specific team email
const teamEmail = "app@psyomat.de";

export const createContact = async (req: Request, res: Response) => {
    try {
        const { salutation, title, firstName, lastName, email, message } = req.body;

        // Handle empty title gracefully
        const titleValue = title || "";

        // Access the uploaded file from req.file.path
        const attachment = req?.file?.path;

        // Create a new contact entry in the database
        const newContact = await ContactSchema.create({
            salutation,
            title: titleValue,
            firstName,
            lastName,
            email,
            message,
            attachment,
        });

        // Prepare email template data
        const emailTemplate: SmtpTemplate = {
            contentFileName: "contact",
            baseData: {
                emailSubject: "Neue Anfrage",
            },
            greetingsData: {
                recipientGreetingName: "Team",
            },
            contentData: {
                salutation: salutation === 2 ? "Herr" : salutation === 3 ? "Frau" : "",
                title: titleValue,
                firstName: firstName,
                lastName: lastName,
                email: email,
                message: message,
            },
        };

        // Prepare attachments if file exists
        let attachments = undefined;
        if (attachment) {
            try {
                const filePath = path.resolve(process.cwd(), attachment);
                const splitData = attachment.split("/");
                const fileBuffer = fs.readFileSync(filePath);

                attachments = [
                    {
                        filename: splitData[2] || req?.file?.originalname || "attachment",
                        content: fileBuffer,
                        contentType: req?.file?.mimetype || "application/octet-stream",
                    },
                ];

                // Delete the attachment file after reading
                fs.unlinkSync(filePath);
            } catch (attachmentError) {
                throw attachmentError;
            }
        }

        // Send email using the shared email utility
        await sendEmail({
            email: teamEmail,
            subject: "Neue Anfrage",
            emailTemplate,
            attachments,
        });

        const response = {
            statusCode: 200,
            message: "Success",
            data: newContact,
        };
        return res.status(200).send(response);
    } catch (error: any) {
        const response = {
            statusCode: 500,
            message: "Failed",
            error: "Internal Server Error",
        };
        return res.status(500).send(response);
    }
};
