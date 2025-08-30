import fs from "fs";
import path from "path";
import { ApprovalSchema } from "../models/approvalModel";
import sendEmail, { teamEmail } from "@package/utils/email/sendEmail";
import pdfGenerator from "@package/utils/pdf/pdfGenerator";
import { ensureDirectoryExists } from "@package/utils/file/ensureDirectoryExists";
import { getConfig as getPdfConfig } from "@blueprint/shared/config/pdf/pdfConfig";

interface AdditionalQualificationOption {
    emdr?: boolean;
    childAndAdolescentPsychotherapy?: boolean;
    groupPsychotherapy?: boolean;
    pmrAutogenicTrainingAndHypnosis?: boolean;
}

interface FormData {
    // Personal information
    salutation?: string;
    title?: string;
    firstName?: string;
    lastName?: string;
    streetAndHouseNumber?: string;
    postalCode?: string;
    city?: string;
    country?: string;

    // System fields
    emailAddress?: string | null;
    isTest?: boolean;

    // Additional qualification specific fields
    procedure?: string;
    additionalQualificationOption?: AdditionalQualificationOption;
}

export const additionalQualification = async (data: FormData): Promise<object> => {
    try {
        const date = new Date();
        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const year = date.getFullYear();

        // Generate a random 3-digit number for file naming
        const randomThreeDigits = Math.floor(100 + Math.random() * 900);

        // Define qualifications mapping with proper English keys
        const qualifications = [
            {
                key: "emdr",
                oldKey: "EMDR",
                title: "Eye Movement Desensitization and Reprocessing (EMDR)",
                subtitle: "",
                description: `Die Ausbildungsteilnehmer:in hat im Zuge der Ausbildung zur Psychologischen Psychotherapeut:in eingehende Kenntnisse, Erfahrungen und Fertigkeiten in der Behandlung der posttraumatischen Belastungsstörung und in der Eye-Movement-Desensitization and Reprocessing (EMDR) als Psychotherapiemethode für posttraumatische Belastungsstörungen bei Erwachsenen als Einzeltherapie, einschließlich der eigenständigen Anwendung der EMDR in Patientenbehandlungen, erworben.`,
            },
            {
                key: "childAndAdolescentPsychotherapy",
                oldKey: "Kinder_und_Jugendlichenpsychotherapie",
                title: `Kinder- und Jugendlichenpsychotherapie in der ${data.procedure || "Systemischen Therapie"}`,
                subtitle:
                    "Die Ausbildungsteilnehmer:in hat im Zuge der Ausbildung zur Psychologischen Psychotherapeut:in eingehende Kenntnisse, Erfahrungen und Fertigkeiten in der Behandlung von Kindern und Jugendlichen erworben.",
                description: `im Umfang von mindestens 200 Stunden eingehende theoretische Kenntnisse und Erfahrungen in der Einzelpsychotherapie, einschließlich der Entwicklungspsychologie, der Lernpsychologie, der verfahrensspezifischen Grundlagen psychischer Störungen und Psychodiagnostik bei Kindern und Jugendlichen und der verfahrensspezifischen Anwendung psychotherapeutischer Methoden und Techniken; mindestens 200 Therapieeinheiten eingehende praktische Erfahrungen und Fertigkeiten durch Patientenbehandlungen bei Kindern und Jugendlichen in mindestens drei Behandlungsfällen, davon mindestens ein Behandlungsfall in Langzeittherapie mit einer Mindestbehandlungsdauer entsprechend dem ersten Bewilligungsschritt für eine Langzeittherapie gemäß § 30 Psychotherapie-Richtlinie für das jeweilige Psychotherapieverfahren und mindestens ein Behandlungsfall in Kurzzeittherapie und mindestens 50 Stunden Supervision der Patientenbehandlungen.`,
            },
            {
                key: "groupPsychotherapy",
                oldKey: "Psychotherapie_in_Gruppen",
                title: `Psychotherapie in Gruppen in der ${data.procedure || "Systemischen Therapie"}`,
                subtitle:
                    "Die Ausbildungsteilnehmer:in hat im Zuge der Ausbildung zur Psychologischen Psychotherapeut:in eingehende Kenntnisse, Erfahrungen und Fertigkeiten in der Gruppenpsychotherapie erworben.",
                description: `im Umfang von mindestens 48 Stunden eingehende theoretische Kenntnisse in der Gruppenpsychotherapie und Gruppendynamik, einschließlich der verfahrens- und altersspezifischen Anwendung psychotherapeutischer Methoden und Techniken; mindestens 40 Doppelstunden Gruppenselbsterfahrung im jeweiligen Psychotherapieverfahren; mindestens 60 Therapieeinheiten eingehende praktische Erfahrungen und Fertigkeiten durch Patientenbehandlungen in kontinuierlicher Gruppenbehandlung im jeweiligen Psychotherapieverfahren, auch in mehreren Gruppen, und mindestens 30 Stunden Supervision der Patientenbehandlungen.`,
            },
            {
                key: "pmrAutogenicTrainingAndHypnosis",
                oldKey: "PMR_AT_und_Hypnose",
                title: "Progressive Muskelrelaxation nach Jacobson (PMR), Autogenes Training (AT), Hypnose",
                subtitle:
                    "Die Ausbildungsteilnehmer:in hat im Zuge der Ausbildung zur Psychologischen Psychotherapeut:in eingehende Kenntnisse, Erfahrungen und Fertigkeiten in der Anwendung folgender Methoden und Maßnahmen der Psychosomatischen Grundversorgung erworben:",
                description: [
                    {
                        subtitle: "Progressive Muskelrelaxation nach Jacobson (PMR)",
                        text: "als Einzel- und Gruppenbehandlung",
                    },
                    { subtitle: "Autogenes Training (AT)", text: "als Einzel- und Gruppenbehandlung" },
                    { subtitle: "Hypnose", text: "als Einzelbehandlung" },
                ],
            },
        ];

        // Process each selected qualification and store results
        const additionalQualificationOption = data.additionalQualificationOption || {};
        const generatedPDFs: Array<{
            key: string;
            pdfFilePath: string;
            pdfName: string;
            oldPdfName: string;
        }> = [];

        for (const [key, isSelected] of Object.entries(additionalQualificationOption)) {
            if (isSelected) {
                const qualification = qualifications.find((q) => q.key === key);
                if (!qualification) continue;

                // Build content based on qualification type
                let content = "";
                if (qualification && Array.isArray(qualification.description)) {
                    qualification.description.forEach(({ subtitle: ssubtitle, text }) => {
                        content += `
                            <div class="greendot zusatzqualifizierung pt-6 pl-4">${ssubtitle}</div>
                            <div class="spanText c6f7680 pt-4 pl-4">
                                <div class="headerLeftText" style="color: #6F7680;">${text}</div>
                            </div>`;
                    });
                } else {
                    content += `
                        <div class="greendot zusatzqualifizierung pt-6 pl-4">${qualification.title}</div>
                        <div class="spanText c6f7680 pt-4 pl-4">
                            <div class="headerLeftText" style="color: #6F7680;">${qualification.description}</div>
                        </div>`;
                }

                // Prepare template variables for this specific qualification
                const qualificationTemplateVariables = {
                    salutation: data?.salutation || "",
                    title: data?.title || "",
                    firstName: data?.firstName || "",
                    lastName: data?.lastName || "",
                    streetAndHouseNumber: data?.streetAndHouseNumber || "",
                    postalCode: data?.postalCode || "",
                    city: data?.city || "",
                    country: data?.country || "",
                    todayDate: `${day}.${month}.${year}`,
                    subtitle: qualification.subtitle,
                    content: content,
                };

                // Use custom template approach with automatic CSS loading
                const pdfConfig = getPdfConfig();
                const templatePath = path.join(pdfConfig.templateFolderPath, "additionalQualification.html");
                if (!fs.existsSync(templatePath)) {
                    throw new Error(`Template file not found: ${templatePath}`);
                }

                // Generate PDF name for this qualification
                let pdf_name = `${year}${month}${day}_${data?.firstName}_${data?.lastName}_Zusatzqualifizierung_${qualification.oldKey}.pdf`;
                const oldPdfName = pdf_name;
                let name = pdf_name.split(".pdf");
                pdf_name = `${name[0]}_${randomThreeDigits}.pdf`;

                const pdfFilePath = path.join(__dirname, "../../public/pdfs/", pdf_name);

                // Ensure the pdfs directory exists
                const pdfDir = path.dirname(pdfFilePath);
                if (!fs.existsSync(pdfDir)) {
                    ensureDirectoryExists(pdfDir);
                }

                const pdfBuffer = await pdfGenerator({
                    templatePath,
                    templateVariables: qualificationTemplateVariables,
                    margin: {
                        top: "0px",
                        bottom: "0px",
                    },
                });

                if (!pdfBuffer) {
                    throw new Error(`Failed to generate PDF for qualification: ${qualification.title}`);
                }

                // Write the PDF buffer to file
                fs.writeFileSync(pdfFilePath, pdfBuffer);

                // Store generated PDF info
                generatedPDFs.push({ key, pdfFilePath, pdfName: pdf_name, oldPdfName });
            }
        }

        if (generatedPDFs.length === 0) {
            throw new Error("No qualifications selected or generated");
        }

        const pdfNames = generatedPDFs.map((pdf) => pdf.pdfName);
        const pdfPaths = generatedPDFs.map((pdf) => pdf.pdfFilePath);

        const dataToSave = new ApprovalSchema({
            multi_file_name: pdfNames,
            allData: JSON.stringify(data),
        });

        const resData = await dataToSave.save();

        // Create temp copies of PDFs for download
        const tempDir = path.join(__dirname, "../../public/pdfs/temp");
        if (!fs.existsSync(tempDir)) {
            ensureDirectoryExists(tempDir);
        }

        // Copy all generated PDFs to temp directory
        const tempPaths: string[] = [];
        generatedPDFs.forEach((pdf) => {
            const tempPath = path.join(tempDir, pdf.oldPdfName);
            if (fs.existsSync(pdf.pdfFilePath)) {
                fs.copyFileSync(pdf.pdfFilePath, tempPath);
                tempPaths.push(tempPath);
            }
        });

        // Handle email sending if email address is provided and not a test
        const email = data?.emailAddress;
        if (email && !data?.isTest) {
            const subject = "Bitte Anlage prüfen";

            const emailTemplate = {
                contentFileName: "approvalRequest",
                baseData: {
                    emailSubject: subject,
                },
                greetingsData: {
                    recipientGreetingName: "Systemica",
                },
                contentData: {
                    firstName: data.firstName || "",
                    lastName: data.lastName || "",
                    approveLink: `${process.env.FRONTEND_URL}form/approve/${resData._id}`,
                    disApproveLink: `${process.env.FRONTEND_URL}form/reject/${resData._id}`,
                    disApproveLinkJustification: `${process.env.FRONTEND_URL}form/reject-justification/${resData._id}`,
                },
            };

            // Prepare attachments using tempPaths
            const attachments = tempPaths.map((tempPath) => {
                const pdfBuffer = fs.readFileSync(tempPath);
                return {
                    filename: path.basename(tempPath),
                    content: pdfBuffer,
                    contentType: "application/pdf",
                };
            });

            await sendEmail({ email: teamEmail, subject, emailTemplate, attachments });
        }

        // Clean up temp files after sending email
        tempPaths.forEach((tempPath) => {
            if (fs.existsSync(tempPath)) {
                fs.unlinkSync(tempPath);
            }
        });
        console.log("tempPaths", tempPaths);
        console.log("pdfPaths", pdfPaths);

        return {
            pdfFilePath: pdfPaths,
        };
    } catch (error) {
        console.error("Error in additionalQualification service:", error);
        throw new Error(
            `Failed to generate additional qualification certificate: ${error instanceof Error ? error.message : "Unknown error"}`
        );
    }
};
