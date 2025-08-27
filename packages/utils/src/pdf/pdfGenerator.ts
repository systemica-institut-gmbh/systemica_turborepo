import fs from "fs";
import path from "path";

import { renderSvelteComponent } from "@blueprint/shared/processors/pdf/renderPdfTemplateProcessor";
import { RenderPdfResult } from "@blueprint/shared/interfaces/pdf/pdfInterface";
import { generatePdfProcessor } from "@blueprint/shared/processors/pdf/generatePdfProcessor";
import { getConfig } from "@blueprint/shared/config/pdf/pdfConfig";
import puppeteer from "puppeteer";

export interface PdfGeneratorParams {
    templatePath: string;
    templateVariables: Record<string, any>;
    contentFileName?: string;
    footer?: string | null;
    header?: string | null;
    margin?: {
        top: string;
        bottom: string;
        right?: string;
        left?: string;
    } | null;
    landscape?: boolean;
    customTemplate?: {
        html: string;
        headerTemplate?: string;
        footerTemplate?: string;
        cssPath?: string;
        deviceScaleFactor?: number;
        pageRanges?: string;
        outputPath?: string;
        viewport?: {
            width?: number;
            height?: number;
            deviceScaleFactor?: number;
        };
    };
}

/**
 * Generates a PDF from custom HTML template using Puppeteer directly, with optional header/footer and CSS.
 * Returns a Buffer of the PDF.
 */
async function generateCustomPdf({
    html,
    outputPath,
    headerTemplate = "<div></div>",
    footerTemplate = "<div></div>",
    margin,
    landscape = false,
    cssPath,
    pageRanges,
    viewport,
}: {
    html: string;
    outputPath?: string;
    headerTemplate?: string;
    footerTemplate?: string;
    margin?: {
        top: string;
        bottom: string;
        left?: string;
        right?: string;
    };
    landscape?: boolean;
    cssPath?: string;
    pageRanges?: string;
    viewport?: {
        width?: number;
        height?: number;
        deviceScaleFactor?: number;
    };
}): Promise<Buffer> {
    // Launch Puppeteer
    const browser = await puppeteer.launch({
        headless: true,
        executablePath: process.env.CHROMIUM_PATH ? "/usr/bin/chromium-browser" : undefined,
        args: ["--no-sandbox", "--font-render-hinting=none"],
    });
    try {
        const page = await browser.newPage();
        if (viewport) {
            await page.setViewport({
                width: viewport.width || 980,
                height: viewport.height || 1000,
                deviceScaleFactor: viewport.deviceScaleFactor || 5,
            });
        }
        await page.setContent(html, { waitUntil: "domcontentloaded" });
        if (cssPath && fs.existsSync(cssPath)) {
            await page.addStyleTag({ path: cssPath });
        }
        await page.emulateMediaType("screen");
        await page.evaluateHandle("document.fonts.ready");

        // Wait for charts to render (especially important for Chart.js)
        await new Promise((r) => setTimeout(r, 1000));

        const pdfBuffer = await page.pdf({
            path: outputPath,
            printBackground: true,
            format: viewport?.width && viewport?.height ? undefined : "A4",
            width: viewport?.width,
            height: viewport?.height,
            displayHeaderFooter: true,
            headerTemplate,
            footerTemplate,
            margin: margin || undefined,
            landscape,
            pageRanges,
        });
        return Buffer.from(pdfBuffer);
    } finally {
        await browser.close();
    }
}

const pdfGenerator = async ({
    templatePath,
    templateVariables,
    contentFileName,
    footer,
    header,
    margin,
    landscape = false,
    customTemplate,
}: PdfGeneratorParams): Promise<Buffer> => {
    // If customTemplate is provided, use Puppeteer directly
    if (customTemplate) {
        return generateCustomPdf({
            html: customTemplate.html,
            outputPath: customTemplate.outputPath,
            headerTemplate: customTemplate.headerTemplate || "<div></div>",
            footerTemplate: customTemplate.footerTemplate || "<div></div>",
            margin: margin || undefined,
            landscape,
            cssPath: customTemplate.cssPath,
            pageRanges: customTemplate.pageRanges,
            viewport: customTemplate.viewport,
        });
    }

    // Use renderSvelteComponent to process the custom HTML template with variables
    const svelteResult = await renderSvelteComponent(templatePath, { formData: templateVariables });
    const html = svelteResult.html;

    // Get PDF config for CSS variables
    const pdfConfig = getConfig();

    // Load style.css from the standard location
    let cssContent = "";
    const cssPath = path.join(process.cwd(), "templates", "pdf", "components", "style.css");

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
    const htmlWithStyles = html.replace(/<head>/i, `<head><style>${combinedCss}</style>`);

    // Create the render result for the PDF processor
    const renderResult: RenderPdfResult = {
        htmlContent: htmlWithStyles,
        header: header ? header : `<div></div>`,
        footer: footer ? footer : `<div></div>`,
    };

    // Use the provided contentFileName, or default to the template file name
    const fileName = contentFileName || path.basename(templatePath, ".html");
    const templateParams = {
        contentFileName: fileName,
        contentVariables: templateVariables,
    };

    // Generate the PDF using the custom rendered result
    const pdfBuffer = await generatePdfProcessor({
        template: templateParams,
        pdfFormat: "portrait",
        renderResult: renderResult,
        margin: margin || undefined,
    });

    if (!pdfBuffer) {
        throw new Error("Failed to generate PDF buffer");
    }

    return pdfBuffer;
};

export default pdfGenerator;
