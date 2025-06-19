import fs from 'fs';
import path from 'path';
import { CancellationFeeInvoiceSchema } from '../models/cancellationFeeModel';
import pdfGenerator from '../../utils/pdfGenerator';
import sendEmail, { bccEmail } from '../../utils/sendEmail';
import createEpcQrCode from '../../utils/createEpcQrCode';

interface FormData {
    salutation?: string;
    title?: string;
    firstName?: string;
    lastName?: string;
    streetAndHouseNumber?: string;
    postalCode?: string;
    city?: string;
    cancellationTreatmentDate?: string;
    type?: string;
    clientFirstName?: string;
    clientLastName?: string;
    therapistFirstName?: string;
    therapistLastName?: string;
    email: string; // we will have this email from step data means client's email or something
    emailAddress?: string | null; // this is from last step
    isTest?: boolean;
    step1?: number;
}

export const cancellationFeeInvoice = async (
    data: FormData,
): Promise<object> => {
    try {
        const date = new Date();
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);

        const endOfToday = new Date();
        endOfToday.setHours(23, 59, 59, 999);

        const checkInvoiceNum = await CancellationFeeInvoiceSchema.findOne({
            createdAt: {
                $gte: startOfToday,
                $lt: endOfToday,
            },
        }).sort({ createdAt: -1 });

        // Calculate new last two digits or default to "01" if no invoice found
        const newLastTwoDigits = checkInvoiceNum ? (parseInt(checkInvoiceNum.invoiceNumber.slice(-2), 10) + 1).toString().padStart(2, "0") : "01";

        // delete all invoices record
        await CancellationFeeInvoiceSchema.deleteMany({});

        let invoiceNumber =
            "AH" +
            date.getDate().toString().padStart(2, "0") +
            (date.getMonth() + 1).toString().padStart(2, "0") +
            date.getFullYear().toString().slice(-2) +
            newLastTwoDigits;

        const ausfallhonorarrechnungSchema = new CancellationFeeInvoiceSchema({
            invoiceNumber: invoiceNumber,
        });
        // await ausfallhonorarrechnungSchema.save();

        let cancellationDate = new Date(data?.cancellationTreatmentDate || '');

        let cancellationTreatmentDate =
            cancellationDate.getDate().toString().padStart(2, "0") +
            "." +
            (cancellationDate.getMonth() + 1).toString().padStart(2, "0") +
            "." +
            cancellationDate.getFullYear();

        let lossOfCompensation =
            data?.type === "Probatorik"
                ? parseFloat(process?.env?.PROBATORIK_AUSFALLHONORAR || '0').toFixed(2)
                : parseFloat(process?.env?.THERAPIE_AUSFALLHONORAR || '0').toFixed(2);
        let salesTax = parseFloat(((parseFloat(process?.env?.VAT || '0') * parseFloat(lossOfCompensation)) / 100).toString()).toFixed(2);
        let total = (parseFloat(lossOfCompensation) + parseFloat(salesTax)).toFixed(2);

        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();

        let qrCode = await createEpcQrCode(total, invoiceNumber, "QNTODEB2XXX");

        const templateVariables = {
            // Keep original variables for backward compatibility
            title: data?.title || '',
            clientFirstName: data?.clientFirstName || '',
            clientLastName: data?.clientLastName || '',
            streetAndHouseNumber: data?.streetAndHouseNumber || '',
            postalCode: data?.postalCode || '',
            city: data?.city || '',
            invoiceNumber: invoiceNumber || '',
            cancellationTreatmentDate: cancellationTreatmentDate || '',
            lossOfCompensation: lossOfCompensation || '',
            salesTax: salesTax || '',
            total: total || '',
            qrCode: qrCode || "",
            todayDate: `${day}.${month}.${year}`,
        };

        // Use custom template approach with automatic CSS loading
        const templatePath = path.join(__dirname, "../../templates/pdf/cancellationFeeInvoice.html");

        if (!fs.existsSync(templatePath)) {
            throw new Error(`Custom template file not found: ${templatePath}`);
        }

        const pdf_name = `${invoiceNumber}_Ausfallhonorar_${data?.type}_${data?.therapistFirstName}_${data?.therapistLastName}_${data?.clientFirstName}_${data?.clientLastName}.pdf`;
        const pdfFilePath = path.join(__dirname, "../../public/pdfs/", pdf_name);

        // Ensure the pdfs directory exists
        const pdfDir = path.dirname(pdfFilePath);
        if (!fs.existsSync(pdfDir)) {
            fs.mkdirSync(pdfDir, { recursive: true });
        }

        const header = `<!DOCTYPE html>
                        <html>
                            <style>
                                html,
                                body {
                                    -webkit-print-color-adjust: exact;
                                    print-color-adjust: exact !important;
                                }
                                .auslagenerstattungsbeleg-container {
                                    display: flex;
                                    justify-content: space-between;
                                    align-items: center;
                                }
                                .systemica-header-logo {
                                    margin-left: 573px;
                                    margin-top: 12px;
                                }
                                .systemica-header-logo img {
                                    width: 84px;
                                    height: 18px;
                                }
                            </style>
                            <body>
                                <div class="auslagenerstattungsbeleg-container">
                                    <div class="systemica-header-logo"><a href="https://systemica-institut.de/"><img src="data:image/png;base64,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" alt="Systemica Docs"></a></div>
                                </div>
                            </body>
                        </html>`;
        const footer = null;

        const pdfBuffer = await pdfGenerator({
            templatePath, templateVariables, footer, header
        });

        if (!pdfBuffer) {
            throw new Error('PDF generation failed - no buffer returned');
        }

        // Write the PDF buffer to file
        fs.writeFileSync(pdfFilePath, pdfBuffer);

        const bitmap = fs.readFileSync(pdfFilePath);
        // convert binary data to base64 encoded string
        const base64Str = Buffer.from(bitmap).toString("base64");

        // Send email if email address is provided and not a test
        const email = data?.emailAddress;
        if (!data?.isTest) {
            const recipientName = `${data.salutation || ''} ${data.firstName || ''} ${data.lastName || ''}`.trim();
            const subject = `Ausfallhonorarrechnung ${invoiceNumber} vom ${cancellationTreatmentDate}`;

            // Prepare template data for predefined email processor
            const emailTemplate = {
                contentFileName: 'cancellationFeeInvoice',
                baseData: {
                    emailSubject: subject,
                },
                greetingsData: {
                    recipientGreetingName: recipientName,
                },
                contentData: {
                    todayDate: templateVariables.todayDate || ''
                }
            };

            // Read PDF file for attachment
            const pdfBuffer = fs.readFileSync(pdfFilePath);

            const attachments = [
                {
                    filename: path.basename(pdfFilePath),
                    content: pdfBuffer,
                    contentType: 'application/pdf'
                }
            ]

            let bcc = [bccEmail];
            if (email) {
                bcc.push(email);
            }

            await sendEmail({
                email: data.email,
                subject,
                emailTemplate,
                attachments,
                bcc: bcc
            })
        }

        try {
            // fs.unlinkSync(pdfFilePath);
        } catch (unlinkError) {
            console.warn('Could not delete temporary PDF file:', unlinkError);
        }

        return {
            encoded_file: base64Str,
            file_name: pdf_name,
        }

    } catch (error) {
        console.error('Error in cancellationFeeInvoice:', error);
        throw error;
    }
};