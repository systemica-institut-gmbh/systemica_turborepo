import fs from "fs";
import path from "path";
import { sendEmail, teamEmail, pdfGenerator, ensureDirectoryExists } from "@repo/shared";
import { createQrCode } from "../../utils/epcQr";
import { mergePdfProcessor, renderSvelteComponent, getConfig as getPdfConfig } from "@repo/shared";
import { TravelExpenseSchema } from "../models/travelExpenseModel";

interface CompanyVehicleItem {
    fuelReceipt?: string;
    amount?: string;
}

interface PrivateVehicleItem {
    mileage?: string;
    date?: string;
    startLocation?: string;
    endLocation?: string;
}

interface TaxiItem {
    art?: string; // Type/Category
    type?: string; // Transport type
    receipts?: string; // Receipt information
    date?: string;
    startLocation?: string;
    endLocation?: string;
    amount?: string;
}

interface MealAllowanceItem {
    date?: string; // Legacy field
    mealDate?: string; // Date in DD.MM.YYYY
    breakfast?: boolean; // Frühstück
    lunch?: boolean; // Mittagessen
    dinner?: boolean; // Abendessen
}

interface AccommodationCostItem {
    receipts?: string; // Receipts/Belege
    checkIn?: string; // Check-in date
    checkOut?: string; // Check-out date
    costs?: string; // Accommodation costs
    meals?: string; // Meal costs to deduct
}

interface TravelIncidentalCostItem {
    type?: string; // Type of incidental cost
    receipts?: string; // Receipt information
    costs?: string; // Cost amount
}

interface FormData {
    salutation?: string;
    title?: string;
    firstName?: string;
    lastName?: string;
    streetAndHouseNumber?: string;
    postalCode?: string;
    city?: string;
    country?: string;
    total?: string;
    phoneNumber?: string;
    iban?: string;
    statement?: string;
    emailAddress?: string | null; // this is from last step
    isTest?: boolean;
    step1?: number;
    mergedFileName?: string; // Single uploaded file name for merging

    // Travel expense specific fields
    travelType?: string; // Reisetyp
    start?: string; // Start date
    end?: string; // End date
    purpose?: string; // Anlass
    destinations?: string; // Reiseziele
    mealAllowance24h?: string; // Verpflegungsmehraufwandspauschale 24h
    mealAllowance8h?: string; // Verpflegungsmehraufwandspauschale 8h
    overnightAllowance?: string; // Übernachtungspauschale
    reimbursementType?: string; // Erstattungsart
    companyVehicle?: CompanyVehicleItem[]; // Firmenfahrzeug items
    privateVehicle?: PrivateVehicleItem[]; // Privatfahrzeug items
    taxi?: TaxiItem[]; // Öffentliche Verkehrsmittel items
    mealAllowance?: MealAllowanceItem[]; // Verpflegung items
    increasedMealAllowance?: string; // Erhöhter Verpflegungsaufwand ("true"/"false")
    licensePlate?: string; // Kennzeichen
    privateVehicleRate?: number; // Rate per km for private vehicle
    multiplier?: string; // Multiplikator
    accommodationCosts?: AccommodationCostItem[]; // Übernachtungskosten items
    travelIncidentalCosts?: TravelIncidentalCostItem[]; // Reisenebenkosten items
}

const parseDate = (value?: string): Date | null => {
    if (!value) return null;

    const [datePart, timePart] = value.trim().split(" ");
    if (!datePart) return null;

    const [dayStr, monthStr, yearStr] = datePart.split(".");
    const day = parseInt(dayStr || "", 10);
    const month = parseInt(monthStr || "", 10);
    const year = parseInt(yearStr || "", 10);

    if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) {
        return null;
    }

    let hours = 0;
    let minutes = 0;

    if (timePart) {
        const [hourStr, minuteStr] = timePart.split(":");
        hours = parseInt(hourStr || "0", 10) || 0;
        minutes = parseInt(minuteStr || "0", 10) || 0;
    }

    return new Date(year, month - 1, day, hours, minutes);
};

const formatDate = (value?: string): string => {
    const parsed = parseDate(value);
    if (parsed) {
        return parsed.toLocaleDateString("de-DE");
    }
    if (!value) {
        return "";
    }
    const fallback = new Date(value);
    return Number.isNaN(fallback.getTime()) ? "" : fallback.toLocaleDateString("de-DE");
};

export const travelExpense = async (data: FormData): Promise<object> => {
    try {
        const date = new Date();
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);

        const endOfToday = new Date();
        endOfToday.setHours(23, 59, 59, 999);

        const checkInvoiceNum = await TravelExpenseSchema.findOne({
            createdAt: {
                $gte: startOfToday,
                $lt: endOfToday,
            },
        }).sort({ createdAt: -1 });

        // Calculate new last two digits or default to "01" if no invoice found
        const newLastTwoDigits = checkInvoiceNum
            ? (parseInt(checkInvoiceNum.invoiceNumber.slice(-2), 10) + 1).toString().padStart(2, "0")
            : "01";

        // delete all invoices record
        await TravelExpenseSchema.deleteMany({});

        const invoiceNumber =
            "RF" +
            date.getDate().toString().padStart(2, "0") +
            (date.getMonth() + 1).toString().padStart(2, "0") +
            date.getFullYear().toString().slice(-2) +
            newLastTwoDigits;

        const travelExpense = new TravelExpenseSchema({
            invoiceNumber: invoiceNumber,
        });
        await travelExpense.save();

        const CreditorName = `${data?.firstName} ${data?.lastName}`;

        const isErhoehter = data?.increasedMealAllowance === "true";

        const mealAllowanceItems = (data?.mealAllowance || []).map((item) => {
            if (!item) {
                return item;
            }

            return {
                ...item,
                mealDate: item.mealDate || formatDate(item.date),
            };
        });

        // Calculate totals for QR code (same logic as in template)
        let companyVehicleAmount = 0;
        if (data?.companyVehicle) {
            data.companyVehicle.forEach((item) => {
                if (item?.amount) {
                    companyVehicleAmount += parseFloat(item.amount);
                }
            });
        }

        let privateVehicleAmount = 0;
        if (data?.privateVehicle) {
            data.privateVehicle.forEach((item) => {
                if (item?.mileage) {
                    privateVehicleAmount += parseFloat(item.mileage) * 0.3;
                }
            });
        }

        let transportAmount = 0;
        if (data?.taxi) {
            data.taxi.forEach((item) => {
                if (item?.art && item?.amount) {
                    transportAmount += parseFloat(item.amount);
                }
            });
        }

        // Calculate meal allowance amounts
        let mealAllowanceTotal = 0;
        let mealAllowanceTotalIncreased = 0;

        if (mealAllowanceItems.length > 0) {
            mealAllowanceItems.forEach((item, index) => {
                if (item) {
                    // Determine base value (8h for first/last day, 24h for middle days)
                    const isFirstOrLast = index === 0 || index === mealAllowanceItems.length - 1;
                    const baseValue = isFirstOrLast
                        ? parseFloat(data.mealAllowance8h || "0")
                        : parseFloat(data.mealAllowance24h || "0");

                    // Calculate deductions
                    const breakfastAmount = item.breakfast ? (baseValue * 20) / 100 : 0;
                    const lunchAmount = item.lunch ? (baseValue * 40) / 100 : 0;
                    const dinnerAmount = item.dinner ? (baseValue * 40) / 100 : 0;

                    const totalDeductions = breakfastAmount + lunchAmount + dinnerAmount;
                    const finalAmount = Math.max(0, baseValue - totalDeductions);

                    mealAllowanceTotal += finalAmount;

                    // Calculate increased amount
                    const multiplier = parseFloat(data.multiplier || "0");
                    if (data.increasedMealAllowance === "true" && multiplier > 0) {
                        mealAllowanceTotalIncreased += finalAmount * multiplier;
                    } else {
                        mealAllowanceTotalIncreased += finalAmount;
                    }
                }
            });
        }

        // Calculate overnight allowance
        let overnightAllowanceAmount = 0;
        let overnightDaysValue = 0;
        if (data?.start && data?.end) {
            const startDate = parseDate(data.start);
            const endDate = parseDate(data.end);

            if (startDate && endDate) {
                const timeDiff = endDate.getTime() - startDate.getTime();

                if (!Number.isNaN(timeDiff) && timeDiff > 0) {
                    overnightDaysValue = Math.max(0, Math.ceil(timeDiff / (1000 * 60 * 60 * 24)) - 1);

                    if (data?.reimbursementType === "Pauschale" && data?.overnightAllowance) {
                        const overnightAllowanceValue = parseFloat(data.overnightAllowance) || 0;
                        overnightAllowanceAmount = overnightDaysValue * overnightAllowanceValue;
                    }
                }
            }
        }

        // Calculate accommodation costs
        let accommodationCostsAmount = 0;
        if (data?.accommodationCosts) {
            data.accommodationCosts.forEach((item) => {
                if (item?.costs) {
                    let costs = 0;
                    const meals = item?.meals ? parseFloat(item.meals) : 0;

                    if (meals === 0) {
                        // Find matching meal allowance item by date
                        const checkInDate = formatDate(item.checkIn);
                        const mealAllowanceItem = mealAllowanceItems.find((mealItem) => {
                            if (!mealItem) return false;
                            const mealDate = mealItem.mealDate || formatDate(mealItem.date);
                            return mealDate === checkInDate;
                        });

                        if (mealAllowanceItem) {
                            const minusPerc =
                                (mealAllowanceItem.breakfast ? 20 : 0) +
                                (mealAllowanceItem.lunch ? 40 : 0) +
                                (mealAllowanceItem.dinner ? 40 : 0);
                            const minusVal = (parseFloat(data?.mealAllowance24h || "0") * minusPerc) / 100;
                            costs = parseFloat(item.costs) > minusVal ? parseFloat(item.costs) - minusVal : 0;
                        } else {
                            costs = parseFloat(item.costs);
                        }
                    } else if (meals > 0) {
                        costs = parseFloat(item.costs) > meals ? parseFloat(item.costs) - meals : 0;
                    }

                    accommodationCostsAmount += costs;
                }
            });
        }

        // Calculate travel incidental costs
        let travelIncidentalCostsAmount = 0;
        if (data?.travelIncidentalCosts) {
            data.travelIncidentalCosts.forEach((item) => {
                if (item?.costs) {
                    travelIncidentalCostsAmount += parseFloat(item.costs);
                }
            });
        }

        const grandTotalRegular =
            companyVehicleAmount +
            privateVehicleAmount +
            transportAmount +
            mealAllowanceTotal +
            (overnightAllowanceAmount + accommodationCostsAmount) +
            travelIncidentalCostsAmount;

        const grandTotalIncreased =
            companyVehicleAmount +
            privateVehicleAmount +
            transportAmount +
            mealAllowanceTotalIncreased +
            (overnightAllowanceAmount + accommodationCostsAmount) +
            travelIncidentalCostsAmount;

        // Determine final amount for QR code
        const betrag = isErhoehter ? grandTotalIncreased : grandTotalRegular;

        // Generate QR code
        const qrCode = await createQrCode({
            paymentAmount: betrag,
            invoiceNumber,
            BIC: "",
            CreditorName: CreditorName,
            IBAN: data?.iban,
        });

        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const year = date.getFullYear();

        const templateVariables = {
            // Personal information
            title: data?.title || "",
            firstName: data?.firstName || "",
            lastName: data?.lastName || "",
            streetAndHouseNumber: data?.streetAndHouseNumber || "",
            postalCode: data?.postalCode || "",
            city: data?.city || "",
            country: data?.country || "",
            phoneNumber: data?.phoneNumber || "",
            iban:
                data?.iban
                    ?.replace(/\s+/g, "")
                    .replace(/(.{4})(?=.)/g, "$1 ")
                    .trim() || "",

            // Invoice information
            invoiceNumber: invoiceNumber || "",
            todayDate: `${day}.${month}.${year}`,
            total: data?.total || "",

            // Travel information
            travelType: data?.travelType || "", // Reisetyp
            start: data?.start || "", // Beginn
            end: data?.end || "", // Ende
            purpose: data?.purpose || "", // Anlass
            destinations: data?.destinations || "", // Reiseziele

            // Allowances
            mealAllowance24h: data?.mealAllowance24h || "", // Verpflegungsmehraufwandspauschale24h
            mealAllowance8h: data?.mealAllowance8h || "", // Verpflegungsmehraufwandspauschale8h
            overnightAllowance: data?.overnightAllowance || "", // Übernachtungspauschale
            reimbursementType: data?.reimbursementType || "", // Erstattungsart

            // Vehicle and costs
            companyVehicle: data?.companyVehicle || [],
            privateVehicle: data?.privateVehicle || [],
            taxi: data?.taxi || [],
            mealAllowance: mealAllowanceItems,
            increasedMealAllowance: data?.increasedMealAllowance || "false",
            licensePlate: data?.licensePlate || "",
            privateVehicleRate: 0.3,
            accommodationCosts: data?.accommodationCosts || [],
            travelIncidentalCosts: data?.travelIncidentalCosts || [],
            qrCode: qrCode,
            multiplier: data?.multiplier || "",

            // Pre-calculated amounts (to avoid duplication in template)
            companyVehicleAmount: companyVehicleAmount,
            privateVehicleAmount: privateVehicleAmount,
            transportAmount: transportAmount,
            mealAllowanceTotal: mealAllowanceTotal,
            mealAllowanceTotalIncreased: mealAllowanceTotalIncreased,
            overnightAllowanceAmount: overnightAllowanceAmount,
            accommodationCostsAmount: accommodationCostsAmount,
            travelIncidentalCostsAmount: travelIncidentalCostsAmount,
            grandTotalRegular: grandTotalRegular,
            grandTotalIncreased: grandTotalIncreased,

            // Calculate overnight days for template
            overnightDays: overnightDaysValue,
        };

        // Use custom template approach with automatic CSS loading
        const pdfConfig = getPdfConfig();
        const templatePath = path.join(pdfConfig.templateFolderPath, "travelExpense.html");

        if (!fs.existsSync(templatePath)) {
            throw new Error(`Custom template file not found: ${templatePath}`);
        }

        const pdf_name = `${invoiceNumber}_${data?.firstName}_${data?.lastName}_Reisekostenabrechnung.pdf`;

        const pdfFilePath = path.join(__dirname, "../../public/pdfs/", pdf_name);

        // Ensure the pdfs directory exists
        const pdfDir = path.dirname(pdfFilePath);
        if (!fs.existsSync(pdfDir)) {
            ensureDirectoryExists(pdfDir);
        }

        // Read header template
        const headerPath = path.join(__dirname, "../../templates/pdf/components/header/travelExpenseHeader.html");

        let header = "<div></div>"; // Default empty header
        if (fs.existsSync(headerPath)) {
            const headerResult = await renderSvelteComponent(headerPath, { formData: templateVariables });
            header = headerResult.html;
        }

        // Read footer template
        const footerPath = path.join(__dirname, "../../templates/pdf/components/footer.html");
        let footer = "<div></div>"; // Default empty footer
        if (fs.existsSync(footerPath)) {
            footer = fs.readFileSync(footerPath, "utf8");
        }

        const pdfBuffer = await pdfGenerator({
            templatePath,
            templateVariables,
            footer,
            header,
            margin: {
                top: "270px",
                bottom: "170px",
            },
        });

        if (!pdfBuffer) {
            throw new Error("PDF generation failed - no buffer returned");
        }

        // Write the PDF buffer to file
        fs.writeFileSync(pdfFilePath, pdfBuffer);

        // Initially use the generated PDF path for reading
        let finalPdfPath = pdfFilePath;

        // Handle PDF merging if additional file is provided
        if (data?.mergedFileName) {
            const pdfPath = path.join(__dirname, "../../public/pdfs/uploads/", data.mergedFileName);
            const mergedPdfPath = path.join(__dirname, `../../public/pdfs/merged_${date.getTime()}.pdf`);
            const mergedFiles = [pdfFilePath, pdfPath];

            // Create filename annotations array with exact docs-old filename logic
            // First file (main document) should have no annotation, only uploaded files get annotations
            const splitFile = data.mergedFileName.split("_"); // Split the file name by underscore
            let annotationFilename = data.mergedFileName;

            // If there's more than one part (has underscores), remove last element and add .pdf
            if (splitFile.length > 1) {
                splitFile.pop(); // Remove the last element from the array
                annotationFilename = splitFile.join("_") + ".pdf"; // Join back after removing the last part and add .pdf extension
            }

            const filenameAnnotations = [
                "", // No annotation for the main travel expense document
                annotationFilename, // Annotation for the uploaded file
            ];

            try {
                await mergePdfProcessor({
                    inputFilePaths: mergedFiles,
                    outputFilePath: mergedPdfPath,
                    outputType: "file",
                    originalFilenameAnnotations: filenameAnnotations,
                    annotationStyle: {
                        x: 70, // Left margin
                        y: 820, // Top position (near header)
                        fontSize: 10, // Small, readable font size
                        color: { r: 1, g: 0, b: 0 }, // Red color for visibility
                    },
                });

                // Update final path to use merged PDF
                finalPdfPath = mergedPdfPath;

                // Clean up individual uploaded file after successful merge
                if (fs.existsSync(pdfPath)) {
                    fs.unlinkSync(pdfPath);
                }
            } catch (error) {
                throw new Error(`PDF merge failed: ${error instanceof Error ? error.message : "Unknown error"}`);
            }
        }

        // Read the final PDF file (either original or merged) for base64 encoding and email attachment
        const bitmap = fs.readFileSync(finalPdfPath);
        const base64Str = Buffer.from(bitmap).toString("base64");

        // Send email if email address is provided and not a test
        const email = data?.emailAddress;
        if (!data?.isTest) {
            const recipientName = `${data.salutation || ""} ${data.firstName || ""} ${data.lastName || ""}`.trim();
            const subject = `Reisekostenabrechnung vom ${date.getDate().toString().padStart(2, "0") + "." + (date.getMonth() + 1).toString().padStart(2, "0") + "." + date.getFullYear()}`;

            // Prepare template data for predefined email processor
            const emailTemplate = {
                contentFileName: "travelExpense",
                baseData: {
                    emailSubject: subject,
                },
                greetingsData: {
                    recipientGreetingName: recipientName,
                },
                contentData: {},
            };

            // Read PDF file for attachment (use final path which could be merged)
            const pdfBuffer = fs.readFileSync(finalPdfPath);

            const attachments = [
                {
                    filename: path.basename(pdf_name),
                    content: pdfBuffer,
                    contentType: "application/pdf",
                },
            ];

            if (email) {
                // Send email to user with BCC to team
                await sendEmail({
                    email,
                    subject,
                    emailTemplate,
                    attachments,
                });
            }
            // If no user email, just send to team
            await sendEmail({ email: teamEmail, subject, emailTemplate, attachments });

            if (fs.existsSync(finalPdfPath)) {
                fs.unlinkSync(finalPdfPath);
            }
            if (fs.existsSync(pdfFilePath)) {
                fs.unlinkSync(pdfFilePath);
            }
        }

        return {
            encoded_file: base64Str,
            file_name: pdf_name,
        };
    } catch (error) {
        throw error;
    }
};
