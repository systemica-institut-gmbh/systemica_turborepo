import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

interface GeneratePdfOptions {
    html: string;
    outputPath: string;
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
    deviceScaleFactor?: number;
    pageRanges?: string;
}

/**
 * Generates a PDF from HTML using Puppeteer, with optional header/footer and CSS.
 * Returns a Buffer of the PDF.
 */
export async function generatePdfWithPuppeteer({
    html,
    outputPath,
    headerTemplate = "<div></div>",
    footerTemplate = "<div></div>",
    margin = { top: "135px", bottom: "65px" },
    landscape = false,
    cssPath,
    deviceScaleFactor = 5,
    pageRanges,
}: GeneratePdfOptions): Promise<Buffer> {
    // Launch Puppeteer
    const browser = await puppeteer.launch({
        headless: true,
        executablePath: process.env.CHROMIUM_PATH
            ? "/usr/bin/chromium-browser"
            : undefined,
        args: ["--no-sandbox", "--font-render-hinting=none"],
    });
    try {
        const page = await browser.newPage();
        await page.setViewport({
            width: 980,
            height: 1000,
            deviceScaleFactor,
        });
        await page.setContent(html, { waitUntil: "domcontentloaded" });
        if (cssPath && fs.existsSync(cssPath)) {
            await page.addStyleTag({ path: cssPath });
        }
        await page.emulateMediaType("screen");
        await page.evaluateHandle("document.fonts.ready");
        const pdfBuffer = await page.pdf({
            path: outputPath,
            printBackground: true,
            format: "A4",
            displayHeaderFooter: true,
            headerTemplate,
            footerTemplate,
            margin,
            landscape,
            pageRanges,
        });
        return Buffer.from(pdfBuffer);
    } finally {
        await browser.close();
    }
} 