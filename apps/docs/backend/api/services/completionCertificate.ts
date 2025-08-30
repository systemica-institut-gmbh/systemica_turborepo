import fs from "fs";
import path from "path";
import { ApprovalSchema } from "../models/approvalModel";
import sendEmail, { teamEmail } from "@package/utils/email/sendEmail";
import pdfGenerator from "@package/utils/pdf/pdfGenerator";
import { ensureDirectoryExists } from "@package/utils/file/ensureDirectoryExists";
import { getConfig as getPdfConfig } from "@blueprint/shared/config/pdf/pdfConfig";

interface PracticalActivityData {
    cooperationPartner: string;
    startDate: string;
    endDate: string;
    hours: string;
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
    birthDate?: string | null;
    birthPlace?: string | null;

    // System fields
    emailAddress?: string | null;
    isTest?: boolean;

    // Training data
    practicalActivity?: PracticalActivityData[];
    practicalActivity2?: PracticalActivityData[];
    theoreticalTrainingHours?: string;
    treatmentUnitsHours?: string;
    supervisionUnitsHours?: string;
    individualSupervisionHours?: string;
    supervisors?: string;
    selfExperienceHours?: string;
    selfExperienceInstructors?: string;
    freeChoiceHours?: string;
    trainingCompleted?: boolean;
    gotCredit?: boolean;

    // Credit fields
    practicalActivityCreditHours?: string;
    practicalActivity2CreditHours?: string;
    theoreticalTrainingCreditHours?: string;
    treatmentUnitsCreditHours?: string;
    supervisionUnitsCreditHours?: string;
    individualSupervisionCreditHours?: string;
    selfExperienceCreditHours?: string;
    freeChoiceCreditHours?: string;
}

export const completionCertificate = async (data: FormData): Promise<object> => {
    try {
        const date = new Date();
        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const year = date.getFullYear();

        // Filter practical activities with valid hours
        const filteredPraktischeTaetigkeit = (data?.practicalActivity || []).filter(
            (item: PracticalActivityData) => Number(item.hours) > 0
        );
        const filteredPraktischeTaetigkeit2 = (data?.practicalActivity2 || []).filter(
            (item: PracticalActivityData) => Number(item.hours) > 0
        );

        // Prepare credits data
        const credits = [
            {
                label: "Praktische Tätigkeit I",
                key: "practicalActivityCreditHours",
                value: Number(data?.practicalActivityCreditHours || 0),
            },
            {
                label: "Praktische Tätigkeit II",
                key: "practicalActivity2CreditHours",
                value: Number(data?.practicalActivity2CreditHours || 0),
            },
            {
                label: "Theoretischen Ausbildung",
                key: "theoreticalTrainingCreditHours",
                value: Number(data?.theoreticalTrainingCreditHours || 0),
            },
            {
                label: "Praktische Ausbildung Behandlungseinheiten",
                key: "treatmentUnitsCreditHours",
                value: Number(data?.treatmentUnitsCreditHours || 0),
            },
            {
                label: "Praktische Ausbildung Supervisionseinheiten",
                key: "supervisionUnitsCreditHours",
                value: Number(data?.supervisionUnitsCreditHours || 0),
            },
            {
                label: "Praktische Ausbildung Einzelsupervisionen",
                key: "individualSupervisionCreditHours",
                value: Number(data?.individualSupervisionCreditHours || 0),
            },
            {
                label: "Selbsterfahrung",
                key: "selfExperienceCreditHours",
                value: Number(data?.selfExperienceCreditHours || 0),
            },
            { label: "Freie Spitze", key: "freeChoiceCreditHours", value: Number(data?.freeChoiceCreditHours || 0) },
        ].filter((credit) => credit.value > 0);

        const templateVariables = {
            // Keep original variables for backward compatibility
            salutation: data?.salutation || "",
            title: data?.title || "",
            firstName: data?.firstName || "",
            lastName: data?.lastName || "",
            streetAndHouseNumber: data?.streetAndHouseNumber || "",
            postalCode: data?.postalCode || "",
            city: data?.city || "",
            country: data?.country || "",
            birthDate: data?.birthDate || "",
            birthPlace: data?.birthPlace || "",
            todayDate: `${day}.${month}.${year}`,

            // Pass structured data for template logic with English variable names
            practicalActivity: filteredPraktischeTaetigkeit,
            practicalActivity2: filteredPraktischeTaetigkeit2,
            theoreticalTrainingHours: Number(data?.theoreticalTrainingHours || 0),
            treatmentUnitsHours: Number(data?.treatmentUnitsHours || 0),
            supervisionUnitsHours: Number(data?.supervisionUnitsHours || 0),
            individualSupervisionHours: Number(data?.individualSupervisionHours || 0),
            supervisors: data?.supervisors || "",
            selfExperienceHours: Number(data?.selfExperienceHours || 0),
            selfExperienceInstructors: data?.selfExperienceInstructors || "",
            freeChoiceHours: Number(data?.freeChoiceHours || 0),
            trainingCompleted: data?.trainingCompleted || false,
            gotCredit: data?.gotCredit || false,
            credits: credits,
        };

        // Use custom template approach with automatic CSS loading
        const pdfConfig = getPdfConfig();
        const templatePath = path.join(pdfConfig.templateFolderPath, "completionCertificate.html");
        if (!fs.existsSync(templatePath)) {
            throw new Error(`Custom template file not found: ${templatePath}`);
        }

        // Read footer template
        const footerPath = path.join(__dirname, "../../templates/pdf/components/footer.html");
        let footer = "<div></div>"; // Default empty footer
        if (fs.existsSync(footerPath)) {
            footer = fs.readFileSync(footerPath, "utf8");
        }

        let pdf_name = `${year}${month}${day}_${data?.firstName}_${data?.lastName}_Abschlussbescheinigung.pdf`;
        const oldPdfName = pdf_name;
        // Generate a random 3-digit number
        const randomThreeDigits = Math.floor(100 + Math.random() * 900);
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
            templateVariables,
            footer,
            margin: {
                top: "120px",
                bottom: "190px",
            },
        });
        if (!pdfBuffer) {
            throw new Error("PDF generation failed - no buffer returned");
        }

        // Write the PDF buffer to file
        fs.writeFileSync(pdfFilePath, pdfBuffer);

        const dataToSave = new ApprovalSchema({
            file_name: pdf_name,
            allData: JSON.stringify(data),
        });

        const resData = await dataToSave.save();

        let newPath = __dirname + "/../public/pdfs/temp/" + oldPdfName;

        ensureDirectoryExists(path.join(__dirname, "../public/pdfs/temp"));

        if (fs.existsSync(pdfFilePath)) {
            fs.copyFileSync(pdfFilePath, newPath);
        }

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
                    approveLink: `${process.env.FRONTEND_URL}${`form/approve/`}${resData._id}`,
                    disApproveLink: `${process.env.FRONTEND_URL}${`form/reject/`}${resData._id}`,
                    disApproveLinkJustification: `${process.env.FRONTEND_URL}${`form/reject-justification/`}${resData._id}`,
                },
            };

            // Read PDF file for attachment
            const pdfBuffer = fs.readFileSync(pdfFilePath);
            const attachments = [
                {
                    filename: path.basename(oldPdfName),
                    content: pdfBuffer,
                    contentType: "application/pdf",
                },
            ];
            await sendEmail({ email: teamEmail, subject, emailTemplate, attachments });
        }

        if (fs.existsSync(newPath)) {
            fs.unlinkSync(newPath);
        }

        return { file: oldPdfName };
    } catch (error) {
        throw error;
    }
};
