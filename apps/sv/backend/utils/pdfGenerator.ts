import fs from 'fs';
import path from 'path';
import { renderSvelteComponent } from "@blueprint/shared/processors/pdf/renderPdfTemplateProcessor";
import { RenderPdfResult } from '@blueprint/shared/interfaces/pdf/pdfInterface';
import { generatePdfProcessor } from '@blueprint/shared/processors/pdf/generatePdfProcessor';
import { getConfig } from '@blueprint/shared/config/pdf/pdfConfig';

interface PdfGeneratorParams {
    templatePath: string;
    templateVariables: Record<string, any>;
    contentFileName?: string;
    footer?: string | null;
    header?: string | null;
    margin?: {
        top: string;
        bottom: string;
    } | null;
}

const pdfGenerator = async ({ templatePath, templateVariables, contentFileName, footer, header, margin }: PdfGeneratorParams) => {
    // Use renderSvelteComponent to process the custom HTML template with variables
    const svelteResult = await renderSvelteComponent(templatePath, { formData: templateVariables });
    const html = svelteResult.html;

    // Get PDF config for CSS variables
    const pdfConfig = getConfig();

    // Automatically load CSS from components/style.css (like processor would do)
    const cssPath = path.join(__dirname, "../templates/pdf/components/style.css");
    let cssContent = '';
    if (fs.existsSync(cssPath)) {
        cssContent = fs.readFileSync(cssPath, "utf8");
    }

    // Convert cssVariables to :root CSS custom properties
    function cssVariablesToString(cssVariables: Record<string, string>): string {
        return `:root {\n${Object.entries(cssVariables)
            .map(([key, value]) => `  ${key}: ${value};`)
            .join("\n")}\n}`;
    }

    let cssVariablesString = "";
    if (pdfConfig.cssVariables && typeof pdfConfig.cssVariables === "object") {
        cssVariablesString = cssVariablesToString(pdfConfig.cssVariables);
    }

    // Prepend cssVariablesString to the cssContent
    const combinedCss = cssVariablesString + "\n" + cssContent;

    // Inject CSS into HTML head (automatic override like processor does)
    const htmlWithStyles = html.replace(
        /<head>/i,
        `<head><style>${combinedCss}</style>`
    );

    // Create the render result for the PDF processor
    const renderResult: RenderPdfResult = {
        htmlContent: htmlWithStyles,
        header: header ? header : `<div></div>`,
        footer: footer ? footer : `<div></div>`
    };

    // Use the provided contentFileName, or default to the template file name
    const fileName = contentFileName || path.basename(templatePath, '.html');
    const templateParams = {
        contentFileName: fileName,
        contentVariables: templateVariables
    };

    // Generate the PDF using the custom rendered result
    const pdfBuffer = await generatePdfProcessor({
        template: templateParams,
        pdfFormat: "portrait",
        renderResult: renderResult,
        margin: margin ? margin : {
            top: "70px",
            bottom: "70px",
            right: "70px",
            left: "70px",
        }
    });

    return pdfBuffer;
}

export default pdfGenerator