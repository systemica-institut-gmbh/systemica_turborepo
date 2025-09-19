const fs = require("fs");
const path = require("path");
const nodemailer = require("nodemailer");

import { EmailAttachment, UserFormAnswers } from "@interfaces/index";

export const sendSMTPMail = async (
    submissionEmail: string,
    subject: string,
    userFormAnswers: UserFormAnswers,
    attachments?: EmailAttachment[]
) => {
    let transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || "stalwart.rrfo.de",
        port: parseInt(process.env.EMAIL_PORT || "465"),
        secure: true, // Use SSL for port 465
        auth: {
            user: process.env.EMAIL_USER || "email-configuration@psyomat.de",
            pass: process.env.EMAIL_PASSWORD || "",
        },
    });

    // Test connection first
    try {
        await transporter.verify();
        console.log("✅ SMTP connection verified successfully");
    } catch (error) {
        console.error("❌ SMTP connection failed:", error);
        return null;
    }

    const userResponse = generateResponseHtml(userFormAnswers);

    const processedAttachments = attachments?.map((att) => ({
        filename: att.filename,
        content: att.content,
        contentType: att.contentType,
    }));

    let mailOptions = {
        from: process.env.EMAIL_FROM || "Systemica Institut <email-configuration@psyomat.de>",
        to: submissionEmail,
        subject: subject,
        html: userResponse,
        attachments: processedAttachments ?? [],
    };

    try {
        let info = await transporter.sendMail(mailOptions);
        transporter.close();
        console.log("📬 Email sent successfully:", info);
        return info?.messageId;
    } catch (error) {
        console.error("❌ Email sending failed:", error);
        transporter.close();
        return null;
    }
};

const generateResponseHtml = (userFormAnswers: UserFormAnswers) => {
    let questionGroupsHtml = "";
    let questionnairesHtml = "";

    const { questionGroups, questionnaire } = userFormAnswers;

    if (questionGroups) {
        questionGroupsHtml = questionGroups
            .map((group) => {
                return `
          <tr>
            <th colspan="3">${group.title}</th>
          </tr>
          ${group.responses
              .map((response) => {
                  return `
                <tr>
                  <td>${response.title}</td>
                  <td>${response.response}</td>
                </tr>
              `;
              })
              .join("")}
        `;
            })
            .join("\n");
    }

    if (questionnaire?.responses) {
        questionnairesHtml = questionnaire.responses
            .map((question) => {
                return `
        <tr>
          <td style="width: 70%;">${question.question}</td>
          <td>${question.reponseText}</td>
          <td>${question.reponseVal}</td>
        </tr>
      `;
            })
            .join("\n");
    }

    const mappedHtml = `
    <div>
      <table style="margin-bottom: 4rem">
        ${questionGroupsHtml}
      </table>
    </div>

   ${
       questionnaire.responses?.length
           ? ` <div>
      <h4>${questionnaire?.title}</h4>
      <table>
        <tr>
          <th style="width: 70%;">Question</th>
          <th>Text</th>
          <th>Value</th>
        </tr>
        ${questionnairesHtml}
      </table>
    </div>`
           : ""
   }
  `;

    const filePath = path.join("public", "docs", "form-email.html");
    let responseHtml = fs.readFileSync(filePath, "utf-8") as string;

    responseHtml = responseHtml.replace("<!-- form-data -->", mappedHtml);

    return responseHtml;
};
