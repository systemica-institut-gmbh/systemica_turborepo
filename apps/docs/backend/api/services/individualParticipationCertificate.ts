import fs from "fs";
import path from "path";
import { ApprovalSchema } from "../models/approvalModel";
import sendEmail, { teamEmail } from "@package/utils/email/sendEmail";
import pdfGenerator from "@package/utils/pdf/pdfGenerator";
import { ensureDirectoryExists } from "@package/utils/file/ensureDirectoryExists";
import { getConfig as getPdfConfig } from "@blueprint/shared/config/pdf/pdfConfig";

interface IndividualParticipation {
    eventTitle: string; // Veranstaltungstitel
    startDate: Date | null; // Startdatum
    endDate: Date | null; // Enddatum
    teachingUnits: string; // UE
    type: string | null; // Art
    points: string; // Punkte
    videoId: string; // VID
    acknowledgeNumber: string; // AKNR
    supervisor: string; // Betreuerin
}

interface FormData {
    salutation?: string;
    title?: string;
    firstName?: string;
    lastName?: string;
    streetAndHouseNumber?: string;
    postalCode?: string;
    city?: string;
    country?: string;
    birthDate?: string | null;
    birthPlace?: string | null;
    individualParticipation?: IndividualParticipation[];
    emailAddress?: string | null;
    isTest?: boolean;
    step1?: number;
}

export const individualParticipationCertificate = async (data: FormData): Promise<object> => {
    try {
        const date = new Date();
        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const year = date.getFullYear();

        const templateVariables = {
            // Keep original variables for backward compatibility
            salutation: data?.salutation || "",
            title: data?.title || "",
            firstName: data?.firstName || "",
            lastName: data?.lastName || "",
            streetAndHouseNumber: data?.streetAndHouseNumber || "",
            postalCode: data?.postalCode || "",
            city: data?.city || "",
            country: data?.country || "",
            birthDate: data?.birthDate || "",
            birthPlace: data?.birthPlace || "",
            individualParticipation: data?.individualParticipation || [],
            todayDate: `${day}.${month}.${year}`,
        };

        // Use custom template approach with automatic CSS loading
        const pdfConfig = getPdfConfig();
        const templatePath = path.join(pdfConfig.templateFolderPath, "individualParticipationCertificate.html");
        if (!fs.existsSync(templatePath)) {
            throw new Error(`Custom template file not found: ${templatePath}`);
        }

        // Read footer template
        const footerPath = path.join(__dirname, "../../templates/pdf/components/footer.html");
        let footer = "<div></div>"; // Default empty footer
        if (fs.existsSync(footerPath)) {
            footer = fs.readFileSync(footerPath, "utf8");
        }

        let pdf_name = `${year}${month}${day}_${data?.firstName}_${data?.lastName}_Teilnahmebescheinigung.pdf`;
        const oldPdfName = pdf_name;
        // Generate a random 3-digit number
        const randomThreeDigits = Math.floor(100 + Math.random() * 900);
        let name = pdf_name.split(".pdf");
        pdf_name = `${name[0]}_${randomThreeDigits}.pdf`;
        const pdfFilePath = path.join(__dirname, "../../public/pdfs/", pdf_name);

        // Ensure the pdfs directory exists
        const pdfDir = path.dirname(pdfFilePath);
        if (!fs.existsSync(pdfDir)) {
            ensureDirectoryExists(pdfDir);
        }

        const pdfBuffer = await pdfGenerator({ templatePath, templateVariables, footer });

        if (!pdfBuffer) {
            throw new Error("PDF generation failed - no buffer returned");
        }

        // Write the PDF buffer to file
        fs.writeFileSync(pdfFilePath, pdfBuffer);

        const dataToSave = new ApprovalSchema({
            file_name: pdf_name,
            allData: JSON.stringify(data),
        });

        const resData = await dataToSave.save();

        let newPath = __dirname + "/../public/pdfs/temp/" + oldPdfName;

        ensureDirectoryExists(path.join(__dirname, "../public/pdfs/temp"));

        if (fs.existsSync(pdfFilePath)) {
            fs.copyFileSync(pdfFilePath, newPath);
        }

        const email = data?.emailAddress;
        if (email && !data?.isTest) {
            const subject = "Bitte Anlage prüfen";

            const emailTemplate = {
                contentFileName: "approvalRequest",
                baseData: {
                    emailSubject: subject,
                },
                greetingsData: {
                    recipientGreetingName: "Systemica",
                },
                contentData: {
                    firstName: data.firstName || "",
                    lastName: data.lastName || "",
                    approveLink: `${process.env.FRONTEND_URL}${`form/approve/`}${resData._id}`,
                    disApproveLink: `${process.env.FRONTEND_URL}${`form/reject/`}${resData._id}`,
                    disApproveLinkJustification: `${process.env.FRONTEND_URL}${`form/reject-justification/`}${resData._id}`,
                },
            };

            // Read PDF file for attachment
            const pdfBuffer = fs.readFileSync(pdfFilePath);
            const attachments = [
                {
                    filename: path.basename(oldPdfName),
                    content: pdfBuffer,
                    contentType: "application/pdf",
                },
            ];
            await sendEmail({ email: teamEmail, subject, emailTemplate, attachments });
        }

        if (fs.existsSync(newPath)) {
            fs.unlinkSync(newPath);
        }

        return { file: resData.file_name };
    } catch (error) {
        throw error;
    }
};
