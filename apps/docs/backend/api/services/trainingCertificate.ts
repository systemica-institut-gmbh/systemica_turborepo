import fs from 'fs';
import path from 'path';
import { generatePdfProcessor } from '@blueprint/shared/processors/pdf/generatePdfProcessor';
import { RenderPdfResult } from '@blueprint/shared/interfaces/pdf/pdfInterface';
import { renderSvelteComponent } from '../../utils/svelteRenderer';

interface FormData {
    salutation?: string;
    title?: string;
    firstName?: string;
    lastName?: string;
    streetAndHouseNumber?: string;
    postalCode?: string;
    city?: string;
    country?: string;
    address?: string;
    startDate?: string;
    endDate?: string;
    emailAddress?: string | null;
    isTest?: boolean;
    step1?: number;
}

export const trainingCertificate = async (
    data: FormData,
): Promise<object> => {
    try {
        const email = data?.emailAddress;
        const date = new Date();
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();

        const pdf_name = `${year}${month}${day}_${data?.firstName}_${data?.lastName}_Ausbildungsbescheinigung.pdf`;
        const pdfFilePath = path.join(__dirname, "../../public/pdfs/", pdf_name);

        // Ensure the pdfs directory exists
        const pdfDir = path.dirname(pdfFilePath);
        if (!fs.existsSync(pdfDir)) {
            fs.mkdirSync(pdfDir, { recursive: true });
        }

        // Read the HTML template with absolute path
        const templatePath = path.join(__dirname, "../templates/pdf/trainingCertificate.html");

        if (!fs.existsSync(templatePath)) {
            throw new Error(`Template file not found: ${templatePath}`);
        }

        const templateVariables = {
            // Keep original variables for backward compatibility
            salutation: data?.salutation || '',
            title: data?.title || '',
            firstName: data?.firstName || '',
            lastName: data?.lastName || '',
            streetAndHouseNumber: data?.streetAndHouseNumber || '',
            postalCode: data?.postalCode || '',
            city: data?.city || '',
            country: data?.country || '',
            address: data?.address || '',
            startDate: data?.startDate || '',
            endDate: data?.endDate || '',
            todayDate: `${day}.${month}.${year}`,
        };

        // Use renderSvelteComponent to process the HTML template with variables
        const svelteResult = await renderSvelteComponent(templatePath, { formData: templateVariables });
        const html = svelteResult.html;

        // Read and inject CSS directly into HTML
        const cssPath = path.join(__dirname, "../templates/pdf/components/style.css");

        const footerPath = path.join(__dirname, "../templates/pdf/components/footer.html");
        const footer = fs.readFileSync(footerPath, "utf8");

        // Create the render result for the PDF processor
        const renderResult: RenderPdfResult = {
            htmlContent: html,
            stylePath: cssPath,
            header: `<div></div>`, // Empty header with some space
            footer: footer
        };

        // Create template params for the processor
        const templateParams = {
            contentFileName: "trainingCertificate.html",
            contentVariables: templateVariables
        };

        const pdfBuffer = await generatePdfProcessor({
            template: templateParams,
            pdfFormat: "portrait",
            renderResult: renderResult
        });

        if (!pdfBuffer) {
            throw new Error('PDF generation failed - no buffer returned');
        }

        // Write the PDF buffer to file
        fs.writeFileSync(pdfFilePath, pdfBuffer);

        const bitmap = fs.readFileSync(pdfFilePath);
        // convert binary data to base64 encoded string
        const base64Str = Buffer.from(bitmap).toString("base64");

        // Clean up the file after reading
        try {
            // fs.unlinkSync(pdfFilePath);
        } catch (unlinkError) {
            console.warn('Could not delete temporary PDF file:', unlinkError);
        }
        return {
            encoded_file: base64Str,
            file_name: pdf_name,
        }

        // TODO: Send email if needed
        // if (email && !data?.isTest) {
        //     let subject = "Deine Ausbildungsbescheinigung";
        //     let message = await emailMessage(data);
        //     await sendSMTPEmail(email, subject, message, pdf_name, pdfFilePath);
        // }

    } catch (error) {
        console.error('Error in trainingCertificate:', error);
        throw error;
    }
};