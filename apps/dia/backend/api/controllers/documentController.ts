import type { Request, Response, NextFunction } from "express";
import fs from "fs";
import puppeteer from "puppeteer";
import { JSDOM } from "jsdom";
import { PDFDocument } from "pdf-lib";
import path from "path";
import { DocumentSchema, type IDocument } from "../models/documentModel";
import { DownloadSchema, type IDownload } from "../models/downloadModel";
import sendEmail from "../../utils/sendEmail";

interface StepData {
    stepName: string;
    step: number;
    step1?: { data: string };
    step2?: { data: string };
    step3?: { data: string };
    step4?: { data: string };
    step5?: { data: string };
}

interface UserData {
    email: string;
    password: string;
    patientCode: string;
    passwordAcknowledged: boolean;
    privacyConsent: boolean;
}

interface RequestBody {
    stepData?: StepData;
    userData?: UserData;
}

interface GraphDataItem {
    relationshipQuality: string;
    name: string;
    gender: string;
    age: string;
    contactFrequency: string;
    relationshipType: string;
    relationshipDuration: string;
    positive: boolean;
    question1: string;
    question2: string;
}

interface Step3DataItem {
    keyword: string;
    yearOfLife: string;
    valence: string;
    intensity: string;
    description: string;
}

interface ExtractedValue {
    index: number;
    intensity: number;
    lifespan: number;
}

interface DocumentData {
    fileName: string;
    base64File: string;
    patientCode: string;
}

interface Step1ArrayItem {
    value: string;
}

interface Step1DataItem {
    resource: string;
    otherArray: Step1ArrayItem[];
}

interface Step1Data {
    [key: string]: Step1DataItem;
}

export const generatePdf = async (
    req: Request<{}, {}, RequestBody>,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const stepData = req.body?.stepData;
        const userData = req?.body?.userData;
        const email = userData?.email;
        const password = userData?.password;
        const patientCode = userData?.patientCode;

        if (!patientCode) {
            throw new Error('Patient code is required');
        }

        if (!stepData?.stepName) {
            throw new Error('Step name is required');
        }

        const requestBody = { ...stepData, ...userData };
        const date = new Date();
        const month = date.getMonth() + 1;
        let html = '';

        // Format the date
        const formattedDate = `${date.getDate() < 10 ? "0" : ""}${date.getDate()}.${month < 9 ? "0" : ""
            }${month}.${date.getFullYear()}`;

        const stepName = stepData.stepName.replaceAll(" ", "_");
        const pdf_name = `${patientCode}_${stepName}_${formattedDate}.pdf`;
        const pdfFilePath = path.join(__dirname, "../../public/pdfs/", pdf_name);

        // Ensure the pdfs directory exists
        const pdfDir = path.join(__dirname, "../../public/pdfs");
        if (!fs.existsSync(pdfDir)) {
            await fs.promises.mkdir(pdfDir, { recursive: true });
        }

        if (requestBody?.step === 1) {
            html = await fs.promises.readFile(
                path.join(__dirname, "../../templates/pdf/contents/resource_diagnostics.html"),
                "utf8"
            );

            let step1Data = JSON.parse(requestBody.step1?.data || '{}');
            let loopHtml =
                '<div class="row-main-content"><div class="row-column" style="align-items: flex-start;"><div class="row-title">Ressourcen</div>';

            // Add resources
            for (const key in step1Data) {
                const datas = step1Data[key];
                loopHtml +=
                    '<div class="placeholder-title placeholder-title-wh" style="justify-content: left;padding:5px"><div class="placeholder-border">' +
                    datas?.resource +
                    "</div></div>";
            }
            loopHtml += "</div></div>";

            // Add rows for each index (0-11)
            Array.from({ length: 12 }, (_, i) => {
                let val = i === 11 ? "R" : i;
                loopHtml +=
                    '<div class="row-main-content"><div class="row-column"><div class="row-title">' +
                    val +
                    "</div>";

                // Add values for each resource at this index
                let stepsData = "";
                for (const key in step1Data) {
                    const data = step1Data[key];
                    stepsData +=
                        '<div class="placeholder-title other-title-wh"><div class="placeholder-border">' +
                        data?.otherArray?.[i]?.value +
                        "</div></div>";
                }
                loopHtml += stepsData + "</div></div>";
            });

            html = html.replace("{{ResourceDiagnostics}}", loopHtml);
        } else if (requestBody?.step === 2) {
            html = await fs.promises.readFile(
                path.join(__dirname, "../../templates/pdf/contents/social_network_diagnostics.html"),
                "utf8"
            );
            console.log('requestBody.step2', requestBody.step2)
            const graphData = JSON.parse(requestBody.step2?.data || '{}')?.mergedData as GraphDataItem[];
            console.log('graphData', graphData)
            if (graphData?.length > 0) {
                const firstRing = graphData?.filter(
                    (item: GraphDataItem) =>
                        item?.relationshipQuality === "sehr gut" ||
                        item?.relationshipQuality === "sehr belastend"
                );

                const secRing = graphData?.filter(
                    (item: GraphDataItem) =>
                        item?.relationshipQuality === "gut" || item?.relationshipQuality === "belastend"
                );

                const thirdRing = graphData?.filter(
                    (item: GraphDataItem) =>
                        item?.relationshipQuality === "eher belastend" ||
                        item?.relationshipQuality === "eher gut"
                );

                if (firstRing?.length > 0) {
                    const firstRingHTMLTemplate = `
            <div class="clock-number transformX" style="top: 16px; left: 70%;">1</div>
            <div class="clock-number transformX" style="top: 40px; left: 86%;">2</div>
            <div class="clock-number transformY" style="right: 7px; top: 50%;">3</div>
            <div class="clock-number transformY" style="right: 16px;top: 70%;">4</div>
            <div class="clock-number transformY" style="bottom: 2px; left: 65%;">5</div>
            <div class="clock-number transformX" style="bottom: 10px; left: 50%;">6</div>
            <div class="clock-number transformX" style="bottom: 14px; left: 30%;">7</div>
            <div class="clock-number transformY" style="left: 20px; top: 73%;">8</div>
            <div class="clock-number transformY" style="left: 7px; top: 50%;">9</div>
            <div class="clock-number transformX" style="top: 40px; right: 73%;">10</div>
            <div class="clock-number transformX" style="top: 13px; right: 58%;">11</div>
            <div class="clock-number transformX" style="top: 10px; left: 50%;">12</div>
        `;

                    html = processRing(
                        firstRing,
                        firstRingHTMLTemplate,
                        "{{firstRingData}}",
                        html
                    );
                } else {
                    html = html.replace("{{firstRingData}}", "");
                }

                if (secRing?.length > 0) {
                    const secRingHTMLTemplate = `
            <div class="clock-number transformX" style="top: 18px; left: 70%;">1</div>
            <div class="clock-number transformX" style="top: 58px; left: 87%;">2</div>
            <div class="clock-number transformY" style="right: 7px; top: 50%;">3</div>
            <div class="clock-number transformX" style="right: 16px;top: 70%;">4</div>
            <div class="clock-number transformX" style="bottom: 15px; left: 70%;">5</div>
            <div class="clock-number transformX" style="bottom: 10px; left: 50%;">6</div>
            <div class="clock-number transformX" style="bottom: 18px; left: 29%;">7</div>
            <div class="clock-number transformY" style="left: 28px; top: 75%;">8</div>
            <div class="clock-number transformY" style="left: 7px; top: 50%;">9</div>
            <div class="clock-number transformX" style="top: 58px; right: 78%;">10</div>
            <div class="clock-number transformX" style="top: 20px; right: 63%;">11</div>
            <div class="clock-number transformX" style="top: 10px; left: 50%;">12</div>
          `;
                    html = processRing(
                        secRing,
                        secRingHTMLTemplate,
                        "{{secRingData}}",
                        html
                    );
                } else {
                    html = html.replace("{{secRingData}}", "");
                }

                if (thirdRing?.length > 0) {
                    const thirdRingHTMLTemplate = `
            <div class="clock-number transformX" style="top: 25px; left: 72%;">1</div>
            <div class="clock-number transformX" style="top: 75px; left: 88%;">2</div>
            <div class="clock-number transformY" style="right: 7px; top: 50%;">3</div>
            <div class="clock-number transformY" style="right: 30px; top: 74%;">4</div>
            <div class="clock-number transformY" style="bottom: 15px; left: 70%;">5</div>
            <div class="clock-number transformX" style="bottom: 10px; left: 50%;">6</div>
            <div class="clock-number transformY" style="bottom: 15px; right: 70%;">7</div>
            <div class="clock-number transformY" style="left: 33px; top: 75%;">8</div>
            <div class="clock-number transformY" style="left: 7px; top: 50%;">9</div>
            <div class="clock-number transformX" style="top: 85px; right: 82%;">10</div>
            <div class="clock-number transformY" style="top: 35px; right: 70%;">11</div>
            <div class="clock-number transformX" style="top: 10px; left: 50%;">12</div>
          `;

                    html = processRing(
                        thirdRing,
                        thirdRingHTMLTemplate,
                        "{{thirdRingData}}",
                        html
                    );
                } else {
                    html = html.replace("{{thirdRingData}}", "");
                }

                const tableDatas = [...firstRing, ...secRing, ...thirdRing];
                const tableRows = tableDatas
                    ?.map(
                        (item: GraphDataItem) => `
              <tr class="tableRow">
                  <td class="vTopLeft">
                      <p class="clock-number ${item?.positive
                                ? "clock-number-bg-green"
                                : "clock-number-bg-red"
                            }" style="line-height: 18px;">${getInitials(
                                item?.name
                            )}</p>
                  </td>
                  <td class="vTopLeft">
                      <p class="detailsTD mbMinus12" style="color: #363F4A;">${item?.name
                            }</p>
                      <p class="detailsTD mbMinus12" style="color: #6F7680;">${item?.gender
                            } ${item?.age} J.</p>
                      <p class="detailsTD mbMinus12" style="color: #6F7680;">Kontakt: ${item?.contactFrequency
                            }</p>
                      ${item?.relationshipType &&
                            `<p
                            class='detailsTD mbMinus12'
                            style='color: #6F7680;'
                          >
                            Beziehungsverhältnis: ${item?.relationshipType}
                          </p>`
                            }
                      <p class="detailsTD mbMinus12" style="color: #6F7680;">Beziehungsdauer: ${item?.relationshipDuration
                            }</p>
                      <p class="detailsTD" style="color: #6F7680;">${item?.positive ? "Belastung" : "Unterstützung "
                            }: ${item?.relationshipQuality}</p>
                  </td>
                  <td class="vTopLeft">
                      <p class="detailsTD mbMinus12" style="color: #363F4A;">Was macht ${item?.name
                            }? Wie wirkt es
                          auf Sie? Wie fühlen Sie sich dadurch? Was bewirkt es?</p>
                      <p class="detailsTD" style="color: #6F7680;">${item?.question1
                            }</p>
                      <p class="detailsTD mbMinus12" style="color: #363F4A;">Wie gut sind Sie im Kontakt mit ${item?.name
                            }?
                          Wie gut können Sie den Kontakt und die Nähe selbst bestimmen? Können Sie auch schwierige
                          Situationen gemeinsam überstehen?
                      </p>
                      <p class="detailsTD" style="color: #6F7680;">${item?.question2
                            }</p>
                  </td>
              </tr>`
                    )
                    .join("");

                html = html.replace("{{tableRows}}", tableRows);
            }
        } else if (requestBody?.step === 3) {
            html = await fs.promises.readFile(
                path.join(__dirname, "../../templates/pdf/contents/biographical_lifeline.html"),
                "utf8"
            );

            const step3Data = JSON.parse(requestBody.step3?.data || '[]') as Step3DataItem[];

            const tableRows = step3Data
                ?.map(
                    (item: Step3DataItem, i: number) =>
                        `<tr class="tableRow">
                                <td class="vTopLeft">
                                    <p class="clock-number ${Number(i + 1) === step3Data?.length ? "m-3px" : "m-2px"} ${item?.valence === "positiv" ? "clock-number-bg-green" : "clock-number-bg-red"}">${i + 1}</p>
                                </td>
                                <td class="vTopLeft">
                                    <span class="detailsTD" style="color: #6F7680;">
                                        <p class="">Stichwort: ${item?.keyword}</p>
                                    </span>
                                    <span class="detailsTD" style="color: #6F7680;">
                                        <p style="margin-top:-10px">Lebensjahr: ${item?.yearOfLife}</p>
                                    </span>
                                    <span class="detailsTD" style="color: #6F7680;">
                                        <p style="margin-top:-10px">Intensität: ${item?.intensity}</p>
                                    </span>
                                </td>
                                <td class="vTopLeft">
                                    <p class="detailsTD ${Number(i + 1) === step3Data?.length ? "m-3px" : "m-2px"}" style="color: #6F7680;">${item?.description}</p>
                                </td>
                            </tr>`
                )
                .join("");

            let maxLifeYear = -Infinity;
            let extractedValues: ExtractedValue[] = [{ index: 0, intensity: 0, lifespan: 0 }];

            step3Data.sort((a: Step3DataItem, b: Step3DataItem) => parseInt(a.yearOfLife) - parseInt(b.yearOfLife));
            // Iterate through the data to find the maximum age value
            step3Data.forEach((item: Step3DataItem, index: number) => {
                const intensity = parseInt(item.intensity, 10); // Parse intensity as an integer
                const lifeYear = parseInt(item.yearOfLife, 10); // Parse age as an integer
                if (lifeYear > maxLifeYear) {
                    maxLifeYear = lifeYear;
                }

                // Create the object and push it to the array
                const extractedObject: ExtractedValue = {
                    index: index + 1,
                    intensity:
                        item.valence === "positiv" ? intensity : -intensity,
                    lifespan: lifeYear,
                };
                extractedValues.push(extractedObject);
            });
            console.log('tableRows', tableRows)
            html = html
                .replace("{{tableRows}}", tableRows)
                .replace("{{yAxisVal}}", String(maxLifeYear))
                .replace("{{allData}}", JSON.stringify(extractedValues));
        } else if (requestBody?.step === 4) {
            html = await fs.promises.readFile(
                path.join(__dirname, "../../templates/pdf/contents/sporl_analysis.html"),
                "utf8"
            );

            const step4Data = JSON.parse(requestBody.step4?.data || '[]');

            for (const key in step4Data) {
                html = html.replace(`{{${key}}}`, step4Data[key]);
            }
        } else if (requestBody?.step === 5) {
            html = await fs.promises.readFile(
                path.join(__dirname, "../../templates/pdf/contents/system_analysis.html"),
                "utf8"
            );

            const step5Data = JSON.parse(requestBody.step5?.data || '[]');

            for (const key in step5Data) {
                html = html.replace(`{{${key}}}`, step5Data[key]);
            }
        }

        // Create a browser instance
        const browser = await puppeteer.launch({
            headless: true,
            executablePath: process.env.CHROMIUM_PATH
                ? "/usr/bin/chromium-browser"
                : undefined,
            args: ["--no-sandbox", "--font-render-hinting=none"],
        });

        // Create a new page
        const page = await browser.newPage();

        // Set a higher device scale factor for better canvas quality
        await page.setViewport({
            width: 980,
            height: 1000,
            deviceScaleFactor: 5,
        });

        // Load your HTML content
        await page.setContent(html, { waitUntil: "domcontentloaded" });

        // Load your external CSS
        await page.addStyleTag({ path: path.join(__dirname, "../../templates/pdf/components/style.css") });

        // Emulate print media styles
        await page.emulateMediaType("screen");

        // Evaluate fonts loading
        await page.evaluateHandle("document.fonts.ready");

        if (requestBody?.step === 3) {
            await new Promise((r) => setTimeout(r, 1000));
        }

        // Read the header template from file
        const header = await fs.promises.readFile(
            path.join(__dirname, "../../templates/pdf/components/header.html"),
            "utf8"
        );

        // Replace placeholders in the header template with actual data
        const headerWithValues = header
            .replace("{{stepName}}", stepData.stepName)
            .replace("{{patientCode}}", patientCode)
            .replace("{{Date}}", formattedDate)
            .replace("{{CustomPadding}}", requestBody?.step === 1 || requestBody?.step === 2 ? `style="padding: 0 20mm;"` : "");

        if (requestBody?.step === 3) {
            // Replace placeholders in the header template with actual data
            const step3Header = header
                .replace("{{stepName}}", stepData.stepName)
                .replace("{{patientCode}}", patientCode)
                .replace("{{Date}}", formattedDate)
                .replace("{{CustomPadding}}", "");

            // Set the format for the first page (landscape)
            const firstPdfBytes = await page.pdf({
                format: "A4",
                printBackground: true,
                displayHeaderFooter: true,
                footerTemplate: "<div></div>",
                headerTemplate: step3Header,
                margin: {
                    top: "130px",
                    bottom: "65px",
                },
                pageRanges: "1", // Specify the first page
                landscape: true,
            });

            // Save the first page PDF to a file
            await fs.promises.writeFile(pdfFilePath, firstPdfBytes);

            // Append the rest of the pages with portrait format
            const restOfThePagesBytes = await page.pdf({
                format: "A4",
                printBackground: true,
                displayHeaderFooter: true,
                footerTemplate: "<div></div>",
                headerTemplate: headerWithValues,
                margin: {
                    top: "135px",
                    bottom: "65px",
                },
                pageRanges: "2-", // Specify the rest of the pages
                landscape: false,
            });

            // Save the rest of the pages PDF to a file
            await fs.promises.writeFile(pdfFilePath, restOfThePagesBytes);

            // Combine the first page and the rest of the pages using pdf-lib
            const combinedDoc = await PDFDocument.create();
            const firstPageDoc = await PDFDocument.load(firstPdfBytes);
            const restOfThePagesDoc = await PDFDocument.load(restOfThePagesBytes);

            const [firstPage] = await combinedDoc.copyPages(firstPageDoc, [0]);
            combinedDoc.addPage(firstPage);

            const restPages = await combinedDoc.copyPages(
                restOfThePagesDoc,
                restOfThePagesDoc.getPageIndices()
            );
            restPages.forEach((page) => combinedDoc.addPage(page));

            // Save the combined PDF to the file
            const combinedBytes = await combinedDoc.save();
            await fs.promises.writeFile(pdfFilePath, combinedBytes);

            await browser.close();
        } else {
            const pdfBytes = await page.pdf({
                path: pdfFilePath,
                printBackground: true,
                format: "A4",
                displayHeaderFooter: true,
                footerTemplate: "<div></div>",
                headerTemplate: headerWithValues,
                margin: {
                    top: "135px",
                    bottom: "65px",
                },
                landscape:
                    requestBody?.step === 4 || requestBody?.step === 5 ? true : false,
            });

            await fs.promises.writeFile(pdfFilePath, pdfBytes);
        }

        await browser.close();

        const bitmap = await fs.promises.readFile(pdfFilePath);
        // convert binary data to base64 encoded string
        const base64Pdf = Buffer.from(bitmap).toString("base64");

        const dataToSave: IDocument = {
            fileName: pdf_name,
            base64File: base64Pdf,
            patientCode: patientCode,
        };

        await DocumentSchema.create(dataToSave);

        const downloadToSave: IDownload = {
            fileName: pdf_name,
            base64File: base64Pdf,
            email: email || '',
            patientCode: patientCode,
            password: password || '',
        };

        const savedDocument = await DownloadSchema.create(downloadToSave);
        const documentId = savedDocument._id.toString();

        const subject = requestBody?.stepName + " " + requestBody?.patientCode;
        const emailTemplate = {
            contentFileName: "email",
            baseData: {
                emailSubject: subject
            },
            greetingsData: {
                recipientGreetingName: ''
            },
            contentData: {
                stepName: requestBody?.stepName || '',
                patientCode: requestBody?.patientCode || '',
                downloadLink: (process.env.FRONTEND_URL || '') + "download/" + documentId
            }
        };
        if (email) {
            await sendEmail({ email, subject, emailTemplate });
        }

        /* Delete generated file */
        fs.unlinkSync(pdfFilePath);

        const response = {
            status: 200,
            message: "Datei wurde generiert",
            data: {
                file_name: pdf_name,
            },
        };
        res.status(200).send(response);
    } catch (error) {
        console.log('error', error)
        const response = {
            status: 500,
            message: "Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.",
            data: error,
        };
        res.status(500).send(response);
    }
};

function processRing(
    ringData: GraphDataItem[],
    ringHTMLTemplate: string,
    ringPlaceholder: string,
    html: string
): string {
    const ringHTML = new JSDOM(
        `<!DOCTYPE html><body>${ringHTMLTemplate} </body>`
    );
    const tempDiv = ringHTML.window.document.body;

    const modifiedElements: Element[] = [];
    const addGeneratedNumbers: string[] = [];

    // Assuming ringData is an array of objects with a "Name" property
    ringData?.forEach((item: GraphDataItem) => {
        const number = getRandomUniqueNumber(1, 12, addGeneratedNumbers);
        const elementsToReplace = tempDiv.querySelector(
            `div.clock-number:nth-child(${number})`
        );

        if (elementsToReplace) {
            elementsToReplace.innerHTML = getInitials(item.name || ''); // Replace innerHTML with Name property
            elementsToReplace.classList.add(
                item.positive ? "clock-number-bg-green" : "clock-number-bg-red"
            );
            modifiedElements.push(elementsToReplace);
        }
    });

    // Serialize the modified elements to get the HTML
    const modifiedHTML = modifiedElements
        .map((element: Element) => element.outerHTML)
        .join("");
    return html.replace(ringPlaceholder, modifiedHTML);
}

function getRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomUniqueNumber(min: number, max: number, existingNumbers: string[]): string {
    let number: string;

    do {
        number = String(getRandomNumber(min, max));
    } while (existingNumbers.includes(number));

    existingNumbers.push(number);

    return number;
}

function getInitials(name: string): string {
    if (!name) return '';
    const words = name.split(' ');
    const initials = words.map((word: string) => word[0]?.toUpperCase() || '').join('');
    return initials;
}
