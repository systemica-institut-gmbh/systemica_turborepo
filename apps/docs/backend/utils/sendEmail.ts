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
}

const sendEmail = async ({ email, subject, emailTemplate, attachments }: SendEmailParams) => {
    // Create transporter and render email template using predefined system
    const transporter = createTransporter();
    const emailHtml = await renderEmailTemplateProcessor(emailTemplate);

    // Send email with PDF attachment
    await sendEmailProcessor(transporter, {
        to: email,
        subject: subject,
        html: emailHtml,
        attachments: attachments
    });
}

export const teamEmail = "team@systemica-institut.de"
// export const teamEmail = "shweta.sangani30@gmail.com"

export default sendEmail;