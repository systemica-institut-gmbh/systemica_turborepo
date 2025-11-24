import fs from "fs";
import path from "path";
import { CancellationFeeInvoiceSchema } from "../models/cancellationFeeModel";
import { sendEmail, bccEmail, pdfGenerator, ensureDirectoryExists } from "@repo/shared";
import { getConfig as getPdfConfig } from "@repo/shared";
import {
    createQrCode,
    DOCS_DEFAULT_CREDITOR_NAME,
    DOCS_DEFAULT_IBAN,
    DOCS_ROTTER_CREDITOR_NAME,
    DOCS_ROTTER_IBAN,
} from "../../utils/epcQr";

interface FormData {
    title?: string;
    streetAndHouseNumber?: string;
    postalCode?: string;
    city?: string;
    cancellationTreatmentDate?: string;
    type?: string;
    biller?: string;
    amount?: number;
    clientFirstName?: string;
    clientLastName?: string;
    therapistFirstName?: string;
    therapistLastName?: string;
    email: string; // we will have this email from step data means client's email or something
    emailAddress?: string | null; // this is from last step
    isTest?: boolean;
    step1?: number;
}

export const cancellationFeeInvoice = async (data: FormData): Promise<object> => {
    try {
        const date = new Date();
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);

        const endOfToday = new Date();
        endOfToday.setHours(23, 59, 59, 999);

        const invoicePrefix = data?.biller === "RotterKollegen" ? "RKAH" : "AH";
        const datePrefix =
            date.getDate().toString().padStart(2, "0") +
            (date.getMonth() + 1).toString().padStart(2, "0") +
            date.getFullYear().toString().slice(-2);

        // Find the latest invoice for this biller today
        const checkInvoiceNum = await CancellationFeeInvoiceSchema.findOne({
            invoiceNumber: { $regex: `^${invoicePrefix}${datePrefix}` },
            createdAt: {
                $gte: startOfToday,
                $lt: endOfToday,
            },
        }).sort({ createdAt: -1 });

        // Calculate new last two digits or default to "01" if no invoice found
        const newLastTwoDigits = checkInvoiceNum
            ? (parseInt(checkInvoiceNum.invoiceNumber.slice(-2), 10) + 1).toString().padStart(2, "0")
            : "01";

        // Delete all invoice records for this specific biller only
        await CancellationFeeInvoiceSchema.deleteMany({
            invoiceNumber: { $regex: `^${invoicePrefix}` },
        });

        let invoiceNumber = invoicePrefix + datePrefix + newLastTwoDigits;

        const ausfallhonorarrechnungSchema = new CancellationFeeInvoiceSchema({
            invoiceNumber: invoiceNumber,
        });
        await ausfallhonorarrechnungSchema.save();

        let cancellationDate = new Date(data?.cancellationTreatmentDate || "");

        let cancellationTreatmentDate =
            cancellationDate.getDate().toString().padStart(2, "0") +
            "." +
            (cancellationDate.getMonth() + 1).toString().padStart(2, "0") +
            "." +
            cancellationDate.getFullYear();

        let lossOfCompensation =
            data?.type === "Probatorik"
                ? parseFloat(process?.env?.PROBATORIK_AUSFALLHONORAR || "0").toFixed(2)
                : data?.type === "Therapie"
                  ? parseFloat(process?.env?.THERAPIE_AUSFALLHONORAR || "0").toFixed(2)
                  : parseFloat(String(data?.amount || "0")).toFixed(2);
        let salesTax = parseFloat(
            ((parseFloat(process?.env?.VAT || "0") * parseFloat(lossOfCompensation)) / 100).toString()
        ).toFixed(2);
        let total = (parseFloat(lossOfCompensation) + parseFloat(salesTax)).toFixed(2);

        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const year = date.getFullYear();

        let qrCode = await createQrCode({
            paymentAmount: total,
            invoiceNumber,
            CreditorName: data?.biller !== "RotterKollegen" ? DOCS_DEFAULT_CREDITOR_NAME : DOCS_ROTTER_CREDITOR_NAME,
            IBAN: data?.biller !== "RotterKollegen" ? DOCS_DEFAULT_IBAN : DOCS_ROTTER_IBAN,
            BIC: data?.biller !== "RotterKollegen" ? "QNTODEB2XXX" : "SOBKDEBBXXX",
        });

        const templateVariables = {
            // Keep original variables for backward compatibility
            title: data?.title || "",
            clientFirstName: data?.clientFirstName || "",
            clientLastName: data?.clientLastName || "",
            streetAndHouseNumber: data?.streetAndHouseNumber || "",
            postalCode: data?.postalCode || "",
            city: data?.city || "",
            invoiceNumber: invoiceNumber || "",
            cancellationTreatmentDate: cancellationTreatmentDate || "",
            lossOfCompensation: lossOfCompensation || "",
            salesTax: salesTax || "",
            total: total || "",
            qrCode: qrCode || "",
            todayDate: `${day}.${month}.${year}`,
        };

        // Use custom template approach with automatic CSS loading
        const pdfConfig = getPdfConfig();
        const templatePath = path.join(
            pdfConfig.templateFolderPath,
            data?.biller !== "RotterKollegen" ? "cancellationFeeInvoice.html" : "cancellationFeeInvoiceRotter.html"
        );

        if (!fs.existsSync(templatePath)) {
            throw new Error(`Custom template file not found: ${templatePath}`);
        }

        const pdf_name =
            data?.biller !== "RotterKollegen"
                ? `${invoiceNumber}_Ausfallhonorar_${data?.type}_${data?.therapistFirstName}_${data?.therapistLastName}_${data?.clientFirstName}_${data?.clientLastName}.pdf`
                : `${invoiceNumber}_Ausfallhonorar_${data?.therapistFirstName}_${data?.therapistLastName}_${data?.clientFirstName}_${data?.clientLastName}.pdf`;
        const pdfFilePath = path.join(__dirname, "../../public/pdfs/", pdf_name);

        // Ensure the pdfs directory exists
        const pdfDir = path.dirname(pdfFilePath);
        if (!fs.existsSync(pdfDir)) {
            ensureDirectoryExists(pdfDir);
        }

        const headerPath = path.join(
            __dirname,
            data?.biller !== "RotterKollegen"
                ? "../../templates/pdf/components/header/cancellationFeeInvoiceHeader.html"
                : "../../templates/pdf/components/header/cancellationFeeInvoiceRotterHeader.html"
        );
        let header = "<div></div>"; // Default empty header
        if (fs.existsSync(headerPath)) {
            header = fs.readFileSync(headerPath, "utf8");
        }

        const pdfBuffer = await pdfGenerator({ templatePath, templateVariables, header });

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
        if (!data?.isTest) {
            const recipientName = `${data.therapistFirstName || ""} ${data.therapistLastName || ""}`.trim();
            const subject = `Ausfallhonorarrechnung ${invoiceNumber} vom ${cancellationTreatmentDate}`;

            // Prepare template data for predefined email processor
            const emailTemplate = {
                contentFileName: "cancellationFeeInvoice",
                baseData: {
                    emailSubject: subject,
                },
                greetingsData: {
                    recipientGreetingName: recipientName,
                },
                contentData: {},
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

            let bcc = [bccEmail];
            if (email) {
                bcc.push(email);
            }

            const isRotter = data?.biller === "RotterKollegen";

            const from = isRotter
                ? {
                      name: "Rotter & Kolleg:innen",
                      address: process.env.EMAIL_USER as string,
                  }
                : "";

            await sendEmail({
                email: data.email,
                subject,
                emailTemplate,
                attachments,
                bcc,
                from,
            });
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
