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
    // Create transporter and render email template using predefined system
    const transporter = createTransporter();
    const emailHtml = await renderEmailTemplateProcessor(emailTemplate);

    // Send email with PDF attachment
    await sendEmailProcessor(transporter, {
        // to: email,
        to: "shweta.sangani30@gmail.com",
        subject: subject,
        html: emailHtml,
        attachments: attachments,
        bcc: bcc,
        cc: cc,
        replyTo: replyTo
    });
}

// export const teamEmail = "team@systemica-institut.de"
// export const bccEmail = "team@systemica-institut.de"

export const teamEmail = "shweta.sangani30@gmail.com"
export const bccEmail = "shweta.sangani30@gmail.com"

export default sendEmail;