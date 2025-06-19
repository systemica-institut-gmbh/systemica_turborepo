
import { ApprovalSchema } from '../models/approvalModel';
import fs from 'fs';
import path from 'path';
import sendEmail from '../../utils/sendEmail';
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

interface RejectDocument {
    _id: string;
    file_name?: string;
    multi_file_name?: string[];
    allData: string;
    status: number;
}

interface RejectResult {
    status: number;
    message: string;
    data?: any;
}

/**
 * Approve document by ID
 */
export const rejectDocumentService = async (id: string, isTest: boolean = false, isJustification: boolean = false, justification: string = ""): Promise<RejectResult> => {
    try {
        // Convert to async/await and add proper typing
        const data = await ApprovalSchema.findOne({ _id: id, status: 0 }) as RejectDocument | null;

        if (!data) {
            return {
                status: 400,
                message: "Unerwarteter Fehler. Bitte erneut versuchen",
                data: [],
            };
        }

        // Delete the approval document
        await ApprovalSchema.deleteOne({ _id: id });

        const jsonData: JsonData = JSON.parse(data?.allData);

        const subject = "Die Anlage wurde nicht zur Weiterleitung freigegeben"

        // Base template data that's always included
        const templateData: Record<string, any> = {
            titel: jsonData?.titel || "",
            firstName: jsonData?.firstName || "",
            lastName: jsonData?.lastName || "",
            Title: "Anlage nicht freigegeben",
            Bodytext: "Leider wurde die von dir angefragte Anlage nicht freigegeben.",
            Justification: isJustification ? "Begründung: " + justification : ""
        };

        // Handle file names with proper type checking
        const multiFileNames = data.multi_file_name;
        const singleFileName = data.file_name;

        const files: string[] = (Array.isArray(multiFileNames) && multiFileNames.length > 0)
            ? multiFileNames
            : singleFileName ? [singleFileName] : [];

        const pdfFilePaths = files.map((file: string) => path.join(__dirname, "../../public/pdfs/", file));

        const emailTemplate: SmtpTemplate = {
            contentFileName: "approveReject",
            baseData: {
                emailSubject: subject
            },
            greetingsData: {
                recipientGreetingName: `${jsonData?.titel || ""} ${jsonData?.firstName || ""} ${jsonData?.lastName || ""}`.trim()
            },
            contentData: templateData
        };

        // Send email with attachments (single or multiple PDFs)
        if (!isTest && jsonData?.emailAddress) {
            await sendEmail({ email: jsonData.emailAddress, subject, emailTemplate });
        }

        // Cleanup temp files after sending email
        pdfFilePaths.forEach((pdfFilePath) => {
            if (fs.existsSync(pdfFilePath)) {
                fs.unlinkSync(pdfFilePath);
            }
        });

        return {
            status: 200,
            message: "Die Freigabe wurde abgelehnt",
            data: [],
        };

    } catch (error) {
        return {
            status: 500,
            message: "Etwas ist schief gelaufen",
            data: error,
        };
    }
};