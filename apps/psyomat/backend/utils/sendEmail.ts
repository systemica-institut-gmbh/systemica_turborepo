import { SmtpTemplate } from "@blueprint/shared/interfaces/email/smtpInterface";
import { createTransporter } from "@blueprint/shared/processors/email/createTransporter";
import { renderEmailTemplateProcessor } from "@blueprint/shared/processors/email/renderEmailTemplateProcessor";
import { sendEmailProcessor } from "@blueprint/shared/processors/email/sendEmailProcessor";

interface EmailAttachment {
    filename: string;
    content: Buffer;
    contentType: string;
}

interface SendEmailParams {
    email: string;
    subject: string;
    emailTemplate: SmtpTemplate;
    attachments?: EmailAttachment[];
    bcc?: string | string[];
    cc?: string | string[];
    replyTo?: string | string[];
}

const sendEmail = async ({ email, subject, emailTemplate, attachments, bcc, cc, replyTo }: SendEmailParams) => {
    try {
        // Create transporter and render email template using predefined system
        const transporter = createTransporter();
        const emailHtml = await renderEmailTemplateProcessor(emailTemplate);

        // Send email with attachments
        await sendEmailProcessor(transporter, {
            to: email,
            subject: subject,
            html: emailHtml,
            attachments: attachments?.map(({ filename, content, contentType }) => ({
                filename,
                content,
                contentType,
            })),
            bcc: bcc,
            cc: cc,
            replyTo: replyTo,
        });
    } catch (error) {
        throw error;
    }
};

export const teamEmail = "shwishan3006@gmail.com";

export default sendEmail;
