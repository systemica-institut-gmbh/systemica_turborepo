import fs from "fs";
import path from "path";
import { ExpenseReimbursementInvoiceSchema } from "../models/expenseReimbursementModel";
import sendEmail, { teamEmail } from "@package/utils/email/sendEmail";
import pdfGenerator from "@package/utils/pdf/pdfGenerator";
import { ensureDirectoryExists } from "@package/utils/file/ensureDirectoryExists";
import { createQrCode } from "../../utils/epcQr";
import { mergePdfProcessor } from "@blueprint/shared/processors/pdf/mergePdfProcessor";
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
    total?: string;
    phoneNumber?: string;
    iban?: string;
    statement?: string;
    emailAddress?: string | null; // this is from last step
    isTest?: boolean;
    step1?: number;
    filenames?: string[]; // Array of uploaded file names for merging
}

export const expenseReimbursement = async (data: FormData): Promise<object> => {
    try {
        const date = new Date();
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);

        const endOfToday = new Date();
        endOfToday.setHours(23, 59, 59, 999);

        const checkInvoiceNum = await ExpenseReimbursementInvoiceSchema.findOne({
            createdAt: {
                $gte: startOfToday,
                $lt: endOfToday,
            },
        }).sort({ createdAt: -1 });

        // Calculate new last two digits or default to "01" if no invoice found
        const newLastTwoDigits = checkInvoiceNum
            ? (parseInt(checkInvoiceNum.invoiceNumber.slice(-2), 10) + 1).toString().padStart(2, "0")
            : "01";

        // delete all invoices record
        await ExpenseReimbursementInvoiceSchema.deleteMany({});

        const invoiceNumber =
            "AH" +
            date.getDate().toString().padStart(2, "0") +
            (date.getMonth() + 1).toString().padStart(2, "0") +
            date.getFullYear().toString().slice(-2) +
            newLastTwoDigits;

        const expenseReimbursementInvoiceSchema = new ExpenseReimbursementInvoiceSchema({
            invoiceNumber: invoiceNumber,
        });
        await expenseReimbursementInvoiceSchema.save();

        const CreditorName = data?.title
            ? `${data?.title} ${data?.firstName} ${data?.lastName}`
            : `${data?.firstName} ${data?.lastName}`;

        const qrCode = await createQrCode({
            paymentAmount: parseFloat(data?.total || "0"),
            invoiceNumber,
            BIC: "",
            CreditorName,
            IBAN: data?.iban,
        });

        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const year = date.getFullYear();

        const templateVariables = {
            // Keep original variables for backward compatibility
            title: data?.title || "",
            firstName: data?.firstName || "",
            lastName: data?.lastName || "",
            streetAndHouseNumber: data?.streetAndHouseNumber || "",
            postalCode: data?.postalCode || "",
            city: data?.city || "",
            country: data?.country || "",
            phoneNumber: data?.phoneNumber || "",
            invoiceNumber: invoiceNumber || "",
            iban: data?.iban || "",
            statement: data.statement || "",
            total: data.total || "",
            qrCode: qrCode || "",
            todayDate: `${day}.${month}.${year}`,
        };

        // Use custom template approach with automatic CSS loading
        const pdfConfig = getPdfConfig();
        const templatePath = path.join(pdfConfig.templateFolderPath, "expenseReimbursement.html");

        if (!fs.existsSync(templatePath)) {
            throw new Error(`Custom template file not found: ${templatePath}`);
        }

        const pdf_name = `${invoiceNumber}_${data?.firstName}_${data?.lastName}_Auslagenerstattungsbeleg.pdf`;

        const pdfFilePath = path.join(__dirname, "../../public/pdfs/", pdf_name);

        // Ensure the pdfs directory exists
        const pdfDir = path.dirname(pdfFilePath);
        if (!fs.existsSync(pdfDir)) {
            ensureDirectoryExists(pdfDir);
        }

        // Read footer template
        const headerPath = path.join(
            __dirname,
            "../../templates/pdf/components/header/expenseReimbursementHeader.html"
        );
        let header = "<div></div>"; // Default empty header
        if (fs.existsSync(headerPath)) {
            header = fs.readFileSync(headerPath, "utf8");
        }

        // Read footer template
        const footerPath = path.join(__dirname, "../../templates/pdf/components/footer.html");
        let footer = "<div></div>"; // Default empty footer
        if (fs.existsSync(footerPath)) {
            footer = fs.readFileSync(footerPath, "utf8");
        }

        const pdfBuffer = await pdfGenerator({ templatePath, templateVariables, footer, header });

        if (!pdfBuffer) {
            throw new Error("PDF generation failed - no buffer returned");
        }

        // Write the PDF buffer to file
        fs.writeFileSync(pdfFilePath, pdfBuffer);

        // Initially use the generated PDF path for reading
        let finalPdfPath = pdfFilePath;

        // Handle PDF merging if additional files are provided
        if (data?.filenames && data.filenames.length > 0) {
            const pdfPaths = data.filenames.map((filename) =>
                path.join(__dirname, "../../public/pdfs/uploads/" + filename)
            );
            const mergedPdfPath = path.join(__dirname, `../../public/pdfs/merged_${date.getTime()}.pdf`);
            const mergedFiles = [pdfFilePath, ...pdfPaths];

            // Create filename annotations array with exact docs-old filename logic
            // First file (main document) should have no annotation, only uploaded files get annotations
            const filenameAnnotations = [
                "", // No annotation for the main expense reimbursement document
                ...data.filenames.map((filename) => {
                    // Apply exact docs-old logic: split by underscore, remove last element, join back
                    const splitFile = filename.split("_"); // Split the file name by underscore

                    // If there's only one part (no underscores), use the original filename as is
                    if (splitFile.length === 1) {
                        return filename; // Keep original filename with .pdf extension
                    }

                    splitFile.pop(); // Remove the last element from the array
                    return splitFile.join("_") + ".pdf"; // Join back after removing the last part and add .pdf extension
                }),
            ];

            try {
                await mergePdfProcessor({
                    inputFilePaths: mergedFiles,
                    outputFilePath: mergedPdfPath,
                    outputType: "file",
                    originalFilenameAnnotations: filenameAnnotations,
                    annotationStyle: {
                        x: 70, // Left margin
                        y: 820, // Top position (near header)
                        fontSize: 10, // Small, readable font size
                        color: { r: 1, g: 0, b: 0 }, // Red color for visibility
                    },
                });

                // Update final path to use merged PDF
                finalPdfPath = mergedPdfPath;

                // Clean up individual uploaded files after successful merge
                pdfPaths.forEach((pdfPath) => {
                    if (fs.existsSync(pdfPath)) {
                        fs.unlinkSync(pdfPath);
                    }
                });
            } catch (error) {
                console.error("Error merging PDFs:", error);
                throw new Error(`PDF merge failed: ${error instanceof Error ? error.message : "Unknown error"}`);
            }
        }

        // Read the final PDF file (either original or merged) for base64 encoding and email attachment
        const bitmap = fs.readFileSync(finalPdfPath);
        const base64Str = Buffer.from(bitmap).toString("base64");

        // Send email if email address is provided and not a test
        const email = data?.emailAddress;
        if (!data?.isTest) {
            const recipientName = `${data.salutation || ""} ${data.firstName || ""} ${data.lastName || ""}`.trim();
            const subject = `Auslagenerstattungsbeleg vom ${date.getDate().toString().padStart(2, "0") + "." + (date.getMonth() + 1).toString().padStart(2, "0") + "." + date.getFullYear()}`;

            // Prepare template data for predefined email processor
            const emailTemplate = {
                contentFileName: "expenseReimbursement",
                baseData: {
                    emailSubject: subject,
                },
                greetingsData: {
                    recipientGreetingName: recipientName,
                },
                contentData: {},
            };

            // Read PDF file for attachment (use final path which could be merged)
            const pdfBuffer = fs.readFileSync(finalPdfPath);

            const attachments = [
                {
                    filename: path.basename(pdf_name),
                    content: pdfBuffer,
                    contentType: "application/pdf",
                },
            ];

            if (email) {
                // Send email to user with BCC to team
                await sendEmail({
                    email,
                    subject,
                    emailTemplate,
                    attachments,
                });
            }
            // If no user email, just send to team
            await sendEmail({ email: teamEmail, subject, emailTemplate, attachments });

            if (fs.existsSync(finalPdfPath)) {
                fs.unlinkSync(finalPdfPath);
            }
            if (fs.existsSync(pdfFilePath)) {
                fs.unlinkSync(pdfFilePath);
            }
        }

        return {
            encoded_file: base64Str,
            file_name: pdf_name,
        };
    } catch (error) {
        throw error;
    }
};
