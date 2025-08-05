import fs from "fs";
import path from "path";
import puppeteer from "puppeteer";

interface PdfGeneratorParams {
    templatePath: string;
    templateVariables: Record<string, any>;
    outputPath?: string;
    fileName?: string;
}

interface PdfGeneratorResult {
    file: string; // base64 encoded PDF
    fileName: string;
    filePath: string;
}

const pdfGenerator = async ({
    templatePath,
    templateVariables,
    outputPath,
    fileName,
}: PdfGeneratorParams): Promise<PdfGeneratorResult> => {
    try {
        // Read the HTML template file
        let html = fs.readFileSync(templatePath, "utf8");

        // Replace all template variables
        Object.entries(templateVariables).forEach(([key, value]) => {
            const placeholder = `{{${key}}}`;
            if (typeof value === "object") {
                // For arrays and objects, stringify them
                html = html.replace(new RegExp(placeholder, "g"), JSON.stringify(value));
            } else {
                // For primitive values, convert to string
                html = html.replace(new RegExp(placeholder, "g"), String(value));
            }
        });

        // Create a browser instance
        const browser = await puppeteer.launch({
            headless: true,
            executablePath: process.env.CHROMIUM_PATH ? "/usr/bin/chromium-browser" : undefined,
            args: ["--no-sandbox", "--disable-gpu", "--font-render-hinting=none", "--disable-extensions"],
        });

        // Create a new page
        const page = await browser.newPage();

        // Set a higher device scale factor for better canvas quality
        await page.setViewport({
            width: 1150,
            height: 2500,
            deviceScaleFactor: 5,
        });

        // Load your HTML content
        await page.setContent(html, { waitUntil: "domcontentloaded" });

        // Load your external CSS
        const cssPath = path.resolve(process.cwd(), "templates", "pdf", "components", "style.css");
        if (fs.existsSync(cssPath)) {
            await page.addStyleTag({ path: cssPath });
        }

        // Emulate print media styles
        await page.emulateMediaType("screen");

        // Evaluate fonts loading
        await page.evaluateHandle("document.fonts.ready");

        // Wait for charts to render
        await new Promise((r) => setTimeout(r, 1000));

        // Determine output path
        const outputDir = outputPath || path.resolve(process.cwd(), "temp");
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        const pdfFileName = fileName || `psyomat-result-${Date.now()}.pdf`;
        const pdfFilePath = path.join(outputDir, pdfFileName);

        // Generate PDF
        const pdfBytes = await page.pdf({
            path: pdfFilePath,
            width: 1150,
            height: 2500,
            pageRanges: "1",
            displayHeaderFooter: false,
            printBackground: true,
            margin: {
                top: "50px",
                bottom: "60px",
            },
        });

        await fs.promises.writeFile(pdfFilePath, pdfBytes);
        console.log(`PDF saved to: ${pdfFilePath}`);
        await browser.close();

        // Convert to base64
        const base64Pdf = Buffer.from(pdfBytes).toString("base64");

        return {
            file: base64Pdf,
            fileName: pdfFileName,
            filePath: pdfFilePath,
        };
    } catch (error) {
        console.error("PDF generation error:", error);
        throw error;
    }
};

export default pdfGenerator;
