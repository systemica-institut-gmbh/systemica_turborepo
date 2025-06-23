import fs from 'fs';
import path from 'path';
import { renderSvelteComponent } from "@blueprint/shared/processors/pdf/renderPdfTemplateProcessor";
import { RenderPdfResult } from '@blueprint/shared/interfaces/pdf/pdfInterface';
import { generatePdfProcessor } from '@blueprint/shared/processors/pdf/generatePdfProcessor';

interface PdfGeneratorParams {
    templatePath: string;
    templateVariables: Record<string, any>;
    footer?: string | null;
    header?: string | null;
    margin?: {
        top: string;
        bottom: string;
    } | null;
}

const pdfGenerator = async ({ templatePath, templateVariables, footer, header, margin }: PdfGeneratorParams) => {
    // Use renderSvelteComponent to process the custom HTML template with variables
    const svelteResult = await renderSvelteComponent(templatePath, { formData: templateVariables });
    const html = svelteResult.html;

    // Automatically load CSS from components/style.css (like processor would do)
    const cssPath = path.join(__dirname, "../templates/pdf/components/style.css");
    let cssContent = '';
    if (fs.existsSync(cssPath)) {
        cssContent = fs.readFileSync(cssPath, "utf8");
    }

    // Inject CSS into HTML head (automatic override like processor does)
    const htmlWithStyles = html.replace(
        /<head>/i,
        `<head><style>${cssContent}</style>`
    );

    // Create the render result for the PDF processor
    const renderResult: RenderPdfResult = {
        htmlContent: htmlWithStyles,
        header: header ? header : `<div></div>`,
        footer: footer ? footer : `<div></div>`
    };

    // Create template params for the processor (required for caching)
    const templateParams = {
        contentFileName: "trainingCertificate",
        contentVariables: templateVariables
    };

    // Generate the PDF using the custom rendered result
    const pdfBuffer = await generatePdfProcessor({
        template: templateParams,
        pdfFormat: "portrait",
        renderResult: renderResult,
        margin
    });

    return pdfBuffer;
}

export default pdfGenerator