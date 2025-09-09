import fs from "fs";
import path from "path";
import sendEmail from "@package/utils/email/sendEmail";
import pdfGenerator from "@package/utils/pdf/pdfGenerator";
import { ensureDirectoryExists } from "@package/utils/file/ensureDirectoryExists";
import { getConfig as getPdfConfig } from "@blueprint/shared/config/pdf/pdfConfig";

interface FormData {
    salutation?: string;
    title?: string;
    firstName?: string;
    lastName?: string;
    streetAndHouseNumber?: string;
    postalCode?: string;
    city?: string;
    country?: string;
    patientCode?: string;
    missingDocument?: string;
    justification?: string;
    emailAddress?: string | null;
    isTest?: boolean;
    step1?: number;
}

export const selfDeclaration = async (data: FormData): Promise<object> => {
    try {
        const date = new Date();
        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const year = date.getFullYear();

        const templateVariables = {
            salutation: data?.salutation || "",
            title: data?.title || "",
            firstName: data?.firstName || "",
            lastName: data?.lastName || "",
            streetAndHouseNumber: data?.streetAndHouseNumber || "",
            postalCode: data?.postalCode || "",
            city: data?.city || "",
            country: data?.country || "",
            patientCode: data?.patientCode || "",
            missingDocument: data?.missingDocument || "",
            justification: data?.justification || "",
            todayDate: `${day}.${month}.${year}`,
        };

        // Use custom template approach with automatic CSS loading
        const pdfConfig = getPdfConfig();
        const templatePath = path.join(pdfConfig.templateFolderPath, "selfDeclaration.html");

        if (!fs.existsSync(templatePath)) {
            throw new Error(`Custom template file not found: ${templatePath}`);
        }

        const pdf_name = `${data.patientCode}_${data?.missingDocument}.pdf`;
        const pdfFilePath = path.join(__dirname, "../../public/pdfs/", pdf_name);

        // Ensure the pdfs directory exists
        const pdfDir = path.dirname(pdfFilePath);
        if (!fs.existsSync(pdfDir)) {
            ensureDirectoryExists(pdfDir);
        }

        const pdfBuffer = await pdfGenerator({
            templatePath,
            templateVariables,
            margin: {
                top: "120px",
                bottom: "0px",
            },
        });
        if (!pdfBuffer) {
            throw new Error("PDF generation failed - no buffer returned");
        }

        // Write the PDF buffer to file
        fs.writeFileSync(pdfFilePath, pdfBuffer);

        const bitmap = fs.readFileSync(pdfFilePath);
        // convert binary data to base64 encoded string
        const base64Str = Buffer.from(bitmap).toString("base64");

        // Send email if email address is provided and not a test
        const email = data?.emailAddress;
        if (email && !data?.isTest) {
            const recipientName = `${data.salutation || ""} ${data.firstName || ""} ${data.lastName || ""}`.trim();
            const subject = "Deine Selbsterklärung";

            // Prepare template data for predefined email processor
            const emailTemplate = {
                contentFileName: "documentDelivery",
                baseData: {
                    emailSubject: subject,
                },
                greetingsData: {
                    recipientGreetingName: recipientName,
                },
                contentData: {
                    documentType: "Selbsterklärung",
                },
            };

            // Read PDF file for attachment
            const pdfBuffer = fs.readFileSync(pdfFilePath);

            const attachments = [
                {
                    filename: path.basename(pdfFilePath),
                    content: pdfBuffer,
                    contentType: "application/pdf",
                },
            ];

            await sendEmail({ email, subject, emailTemplate, attachments });
        }

        try {
            fs.unlinkSync(pdfFilePath);
        } catch (unlinkError) {
            console.warn("Could not delete temporary PDF file:", unlinkError);
        }

        return {
            encoded_file: base64Str,
            file_name: pdf_name,
        };
    } catch (error) {
        throw error;
    }
};
