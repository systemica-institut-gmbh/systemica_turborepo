import { SmtpTemplate, createTransporter, renderEmailTemplateProcessor, sendEmailProcessor } from "../..";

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
    from?: string | { name: string; address: string } | undefined;
}

const sendEmail = async ({ email, subject, emailTemplate, attachments, bcc, cc, replyTo, from }: SendEmailParams) => {
    // Create transporter and render email template using predefined system
    const transporter = createTransporter();
    const emailHtml = await renderEmailTemplateProcessor(emailTemplate);
    // Send email with PDF attachment
    await sendEmailProcessor(transporter, {
        to: email,
        subject: subject,
        html: emailHtml,
        attachments: attachments,
        bcc: bcc,
        cc: cc,
        replyTo: replyTo,
        from,
    });
};

export const teamEmail = "team@systemica-institut.de";
export const bccEmail = "team@systemica-institut.de";

export default sendEmail;
