import fs from "fs";
import path from "path";
import sendEmail from "@package/utils/email/sendEmail";
import pdfGenerator from "@package/utils/pdf/pdfGenerator";
import { ensureDirectoryExists } from "@package/utils/file/ensureDirectoryExists";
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
    details?: string;
    emailAddress?: string | null; // this is from last step
    isTest?: boolean;
    step1?: number;
    filenames?: string[]; // Array of uploaded file names for merging
}

export const excessFreePoint = async (data: FormData): Promise<object> => {
    try {
        const date = new Date();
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
            details: data.details || "",
            todayDate: `${day}.${month}.${year}`,
        };

        // Use custom template approach with automatic CSS loading
        const pdfConfig = getPdfConfig();
        const templatePath = path.join(pdfConfig.templateFolderPath, "excessFreePoint.html");

        if (!fs.existsSync(templatePath)) {
            throw new Error(`Custom template file not found: ${templatePath}`);
        }

        const pdf_name = `${year}${month}${day}_${data?.firstName}_${data?.lastName}_Überschuss_Freie_Spitze.pdf`;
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
        if (email && !data?.isTest) {
            const recipientName = `${data.salutation || ""} ${data.firstName || ""} ${data.lastName || ""}`.trim();
            const subject = `Deine Überschuss Freie Spitze`;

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
                    documentType: "Überschuss Freie Spitze",
                },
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

            await sendEmail({
                email,
                subject,
                emailTemplate,
                attachments,
            });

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
