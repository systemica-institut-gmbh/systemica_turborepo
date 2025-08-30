import { ApprovalSchema } from "../models/approvalModel";
import fs from "fs";
import path from "path";
import sendEmail from "@package/utils/email/sendEmail";
import { ensureDirectoryExists } from "@package/utils/file/ensureDirectoryExists";
import { SmtpTemplate } from "@blueprint/shared/interfaces/email/smtpInterface";

// Define interfaces for type safety
interface JsonData {
    step1?: number;
    subject?: string;
    emailAddress?: string;
    titel?: string;
    firstName?: string;
    lastName?: string;
}

interface ApprovalDocument {
    _id: string;
    file_name?: string;
    multi_file_name?: string[];
    allData: string;
    status: number;
}

interface EmailAttachment {
    filename: string;
    content: Buffer;
    contentType: string;
}

interface ReplaceValues {
    [key: string]: {
        [stepKey: number]: string;
        default?: string;
    };
}

interface ApprovalResult {
    status: number;
    message: string;
    data?: any;
}

/**
 * Approve document by ID
 */
export const approveDocumentService = async (id: string, isTest: boolean = false): Promise<ApprovalResult> => {
    try {
        // Convert to async/await and add proper typing
        const data = (await ApprovalSchema.findOne({ _id: id, status: 0 })) as ApprovalDocument | null;

        if (!data) {
            return {
                status: 400,
                message: "Diese Aktion konnte nicht ausgeführt werden.",
                data: [],
            };
        }

        // Delete the approval document
        await ApprovalSchema.deleteOne({ _id: id });

        const jsonData: JsonData = JSON.parse(data.allData);

        const step1 = jsonData?.step1;
        let subject = "";

        if (step1 === 2) {
            subject = "Dein individueller Formularwunsch: " + (jsonData?.subject || "");
        } else if (step1 === 4) {
            subject = "Deine Zwischenprüfungsurkunde";
        } else if (step1 === 5) {
            subject = "Deine Individuelle Teilnahmebescheinigung";
        } else if (step1 === 9) {
            subject = "Deine Abschlussbescheinigung";
        } else if (step1 === 10) {
            subject = "Deine Ambulanzeinführung";
        } else if (step1 === 11) {
            subject = "Deine Prüfungsfällebescheinigung";
        } else if (step1 === 13) {
            subject = "Deine Zusatzqualifizierung";
        }

        // Build email template data based on step and approval status
        const step = jsonData?.step1;

        const titel = jsonData?.titel || "";
        const firstName = jsonData?.firstName || "";
        const lastName = jsonData?.lastName || "";

        // Base template data that's always included
        const templateData: Record<string, any> = {
            titel: titel,
            firstName: firstName,
            lastName: lastName,
            justification: "",
        };

        const replaceValues: ReplaceValues = {
            bodytext: {
                2: "Im Anhang senden wir dir das gewünschte individuelle Formular zu.<br><br>Vielen Dank, dass du Systemica Docs benutzt hast.",
                4: "Im Anhang senden wir dir die gewünschte Zwischenprüfungsurkunde zu.<br><br>Vielen Dank, dass du Systemica Docs benutzt hast.",
                5: "Im Anhang senden wir dir die gewünschte Teilnahmebescheinigung zu.<br><br>Vielen Dank, dass du Systemica Docs benutzt hast.",
                9: "Im Anhang senden wir dir die gewünschte Abschlussbescheinigung zu.<br><br>Vielen Dank, dass du Systemica Docs benutzt hast.",
                10: "Im Anhang senden wir dir die gewünschte Ambulanzeinführung zu.<br><br>Vielen Dank, dass du Systemica Docs benutzt hast.",
                11: "Im Anhang senden wir dir die gewünschte Prüfungsfällebescheinigung zu.<br><br>Vielen Dank, dass du Systemica Docs benutzt hast.",
                13: "Im Anhang senden wir dir die gewünschte Zusatzqualifizierung zu.<br><br>Vielen Dank, dass du Systemica Docs benutzt hast.",
            },
        };

        Object.keys(replaceValues).forEach((key) => {
            const stepValue = step && replaceValues[key]?.[step];
            const defaultValue = replaceValues[key]?.default;
            const replacementValue = stepValue || defaultValue || "";
            templateData[key] = replacementValue;
        });

        // Handle file names with proper type checking
        const multiFileNames = data.multi_file_name;
        const singleFileName = data.file_name;

        const files: string[] =
            Array.isArray(multiFileNames) && multiFileNames.length > 0
                ? multiFileNames
                : singleFileName
                  ? [singleFileName]
                  : [];

        const pdfFilePaths = files.map((file: string) => path.join(__dirname, "../../public/pdfs/", file));
        const file_names = pdfFilePaths
            .filter(fs.existsSync)
            .map((_: string, index: number) => files[index])
            .filter((fileName): fileName is string => fileName !== undefined);

        const oldPdfNames: string[] = [];
        const newPaths: string[] = [];

        const attachments: EmailAttachment[] = [];

        // Ensure temp directory exists
        const tempDir = path.join(__dirname, "../../public/pdfs/temp");
        ensureDirectoryExists(tempDir);

        file_names.forEach((file_name: string) => {
            const splitFile = file_name.split("_");
            splitFile.pop();
            const oldPdfName = splitFile.join("_") + ".pdf";
            const newPath = path.join(tempDir, oldPdfName);
            const originalPath = path.join(__dirname, "../../public/pdfs/", file_name);

            if (fs.existsSync(originalPath)) {
                fs.copyFileSync(originalPath, newPath);
                oldPdfNames.push(oldPdfName);
                newPaths.push(newPath);
                const pdfBuffer = fs.readFileSync(newPath);
                attachments.push({
                    filename: path.basename(oldPdfName),
                    content: pdfBuffer,
                    contentType: "application/pdf",
                });
            }
        });

        const emailTemplate: SmtpTemplate = {
            contentFileName: "decisionNotification",
            baseData: {
                emailSubject: subject,
            },
            greetingsData: {
                recipientGreetingName:
                    `${jsonData?.titel || ""} ${jsonData?.firstName || ""} ${jsonData?.lastName || ""}`.trim(),
            },
            contentData: templateData,
        };

        // Send email with attachments (single or multiple PDFs)
        if (!isTest && jsonData?.emailAddress) {
            await sendEmail({ email: jsonData.emailAddress, subject, emailTemplate, attachments });
        }

        // Cleanup temp files after sending email
        newPaths.forEach((newPath) => {
            if (fs.existsSync(newPath)) {
                fs.unlinkSync(newPath);
            }
        });

        pdfFilePaths.forEach((pdfFilePath) => {
            if (fs.existsSync(pdfFilePath)) {
                fs.unlinkSync(pdfFilePath);
            }
        });

        return {
            status: 200,
            message: "Die Freigabe wurde erteilt",
            data: [],
        };
    } catch (error) {
        throw error;
    }
};
