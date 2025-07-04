import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { Types } from "mongoose";
import { SupervisionAppointment } from "../models/supervisionAppointmentModel";
import { Supervisee } from "../models/superviseeModel";
import { SupervisorSchema } from "../models/supervisorModel";
import pdfGenerator from "../../utils/pdfGenerator";
import sendEmail, { teamEmail } from "../../utils/sendEmail";
import { SupervisionAppointmentSummary } from "../models/supervisionAppointmentSummaryModel";
import { SupervisionAppointmentHistory } from "../models/supervisionAppointmentHistoryModel";
import { getConfig as getPdfConfig } from '@blueprint/shared/config/pdf/pdfConfig';
import path from "path";
const fs = require('fs');
const archiver = require('archiver');

const formatDate = (date: Date) => {
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear().toString().slice(2);
    return `${day}.${month}.${year}`;
};

const formatDateToDDMMYYYY = (date: Date) => {
    if (!date) {
        date = new Date();
    }
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
};

const generateInvoice = async (
    supervisor: any,
    supervisee: any,
    appointments: any[],
    invoiceNumber: string,
    invoiceDateString: string
) => {
    // Table rows and calculation
    let total = 0;
    let singleSessionCount = 0;
    let groupSessionCount = 0;
    const appointmentsForTemplate = appointments.map((appointment) => {
        const isSingle = appointment.setting === "Einzel";
        const amountPerUnit = isSingle ? supervisor.priceForSingle : supervisor.priceForGroup;
        const amount = amountPerUnit && appointment.value ? parseInt(appointment.value) * amountPerUnit : 0;
        total += amount;
        if (isSingle) {
            singleSessionCount += parseInt(appointment.value);
        } else {
            groupSessionCount += parseInt(appointment.value);
        }
        return {
            ...appointment.toObject(),
            amount,
        };
    });

    // Prepare variables for the PDF template
    const pdfVariables = {
        supervisor: supervisor.toObject(),
        supervisee: supervisee.toObject(),
        appointments: appointmentsForTemplate,
        invoiceNumber,
        invoiceDate: invoiceDateString,
        total: total.toString(),
    };

    // Use custom template approach with automatic CSS loading
    const pdfConfig = getPdfConfig();
    const templatePath = path.join(pdfConfig.templateFolderPath, "invoice.html");
    const footerPath = path.join(pdfConfig.templateFolderPath, "institut_footer.html");
    const isInstitut = supervisee.costBearer === "Institut";
    let footer = "";
    if (isInstitut && fs.existsSync(footerPath)) {
        footer = fs.readFileSync(footerPath, "utf8");
    }

    // Generate PDF
    const pdfBufferRaw = await pdfGenerator({
        templatePath: templatePath,
        templateVariables: pdfVariables,
        footer
    });
    const pdfBuffer: Buffer = Buffer.isBuffer(pdfBufferRaw) ? pdfBufferRaw : Buffer.from(pdfBufferRaw || "");

    return {
        pdfBuffer,
        total,
        singleSessionCount,
        groupSessionCount,
        appointmentsForTemplate
    };
};

const createSummary = async (
    invoiceCount: number,
    singleCount: number,
    groupCount: number,
    superviseeDetail: any[],
    name: string
) => {
    // Calculate total amount
    const totalAmount = superviseeDetail.reduce((sum, detail) => sum + detail.amount, 0);

    // Generate table rows for each supervisee detail
    const tableRows = superviseeDetail.map(detail => `
        <tr>
            <td class="tabletrtd border-right-hidden">${detail.supervisee}</td>
            <td class="tabletrtd border-right-hidden">${detail.group}</td>
            <td class="tabletrtd border-right-hidden">${detail.single}</td>
            <td class="tabletrtd border-right-hidden" style="text-align: right;">${detail.invoiceNumber}</td>
            <td class="tabletrtd" style="text-align: right; padding-right: 12px">${detail.amount}</td>
        </tr>
    `).join('');

    // Prepare variables for the summary PDF template
    const summaryVariables = {
        name: name,
        totalAmount: totalAmount,
        invoiceCount: invoiceCount,
        singleCount: singleCount,
        groupCount: groupCount,
        tableRows: tableRows
    };

    // Use custom template approach with automatic CSS loading
    const pdfConfig = getPdfConfig();
    const templatePath = path.join(pdfConfig.templateFolderPath, "invoice_summary.html");

    // Generate PDF
    const pdfBufferRaw = await pdfGenerator({
        templatePath: templatePath,
        templateVariables: summaryVariables
    });
    const pdfBuffer: Buffer = Buffer.isBuffer(pdfBufferRaw) ? pdfBufferRaw : Buffer.from(pdfBufferRaw || "");

    return {
        pdfBuffer,
        totalAmount,
        name
    };
};

const createZip = (fileNames: string[]): Promise<string> => {
    return new Promise((resolve, reject) => {
        const sourceFolder = path.join(process.cwd(), "public", "pdfs"); // Same location as old implementation
        const outputFileName = `${new Date().getTime()}.zip`;
        const outputFilePath = path.join(sourceFolder, outputFileName);

        // Ensure the source folder exists
        if (!fs.existsSync(sourceFolder)) {
            fs.mkdirSync(sourceFolder, { recursive: true });
        }

        const output = fs.createWriteStream(outputFilePath);
        const archive = archiver("zip", {
            zlib: { level: 9 } // Maximum compression
        });

        output.on("close", () => {
            resolve(outputFilePath);
        });

        archive.on("error", (err: any) => {
            reject(err);
        });

        archive.pipe(output);

        // Add each file to the archive
        fileNames.forEach((fileName) => {
            const filePath = path.join(sourceFolder, fileName);
            if (fs.existsSync(filePath)) {
                const stats = fs.statSync(filePath);
                if (stats.isFile()) {
                    archive.file(filePath, { name: fileName });
                }
            }
        });

        archive.finalize();
    });
};

export const createInvoice = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { name } = req.body;
        const token = req.headers["x-access-token"] as string;
        const decodedToken = jwt.verify(token, process.env.TOKEN_KEY || "secret");
        const supervisorId = (decodedToken as any)?.user_id;
        // const supervisorId = "686529b80ad8b5f805e3d282"

        // Fetch all non-invoiced appointments for this supervisor
        const appointments = await SupervisionAppointment.find({
            supervisorId,
            invoiceCreated: 0,
        }).sort({ date: 1 });

        if (!appointments.length) {
            return res.status(200).json({
                status_code: 200,
                message: "Bitte dokumentieren Sie zunächst Supervisionstermine, um eine Rechnung zu erstellen",
            });
        }

        const supervisionAppointmentIds = appointments.map((appointment) => appointment._id);
        const summary = new SupervisionAppointmentSummary({
            supervisorId,
            supervisionAppointmentIds,
            name: name,
        });
        await summary.save();

        const supervisees = await Supervisee.find({ supervisorId }).select("-__v");
        const supervisor = await SupervisorSchema.findById(supervisorId);
        if (!supervisor) throw new Error("Supervisor not found");

        // Remove sensitive fields
        delete (supervisor as any)?.token;
        delete (supervisor as any)?.isFirst;
        delete (supervisor as any)?.password;

        const date = new Date();
        const year = date.getFullYear().toString().slice(-2);
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const day = date.getDate().toString().padStart(2, "0");
        const invoiceDateString = `${day}.${month}.${year}`;

        let invoiceCount = 0;
        let singleCount = 0;
        let groupCount = 0;
        let superviseeDetail: any[] = [];

        const createdInvoices = await SupervisionAppointmentHistory.find();
        date.setUTCHours(0, 0, 0, 0);
        const todaysInvoices = createdInvoices.filter((invoice) => {
            const invoiceDate = new Date(invoice.invoiceDate);
            invoiceDate.setUTCHours(0, 0, 0, 0);
            return invoiceDate.getTime() === date.getTime();
        });
        const numericName = `SV${year}${month}${day}`;
        let maxInvoiceNumber = todaysInvoices
            .map((invoice) => {
                const numericPart = invoice?.invoiceNumber.replace(numericName, "");
                return parseInt(numericPart);
            })
            .reduce((max, current) => Math.max(max, current), 0);

        const processedAppointments = [];
        for (const supervisee of supervisees) {
            const superviseeAppointments = appointments.filter((appointment) => {
                return appointment.superviseeId.toString() === supervisee._id.toString();
            });

            if (!superviseeAppointments.length) continue;

            maxInvoiceNumber = maxInvoiceNumber ? parseInt(maxInvoiceNumber as any) : 0;
            maxInvoiceNumber++;
            const formattedMaxInvoiceNumber = maxInvoiceNumber < 10 ? `0${maxInvoiceNumber}` : maxInvoiceNumber;
            invoiceCount++;
            const invoiceNumber = `${numericName}${formattedMaxInvoiceNumber}`;
            const pdfName = `Rechnung_${invoiceNumber}-Supervision_${supervisee.firstName}_${supervisee.lastName}.pdf`;

            // Generate invoice PDF and get details
            const {
                pdfBuffer,
                total,
                singleSessionCount,
                groupSessionCount,
                appointmentsForTemplate
            } = await generateInvoice(
                supervisor,
                supervisee,
                superviseeAppointments,
                invoiceNumber,
                invoiceDateString
            );

            // Update counts
            singleCount += singleSessionCount;
            groupCount += groupSessionCount;

            if (appointmentsForTemplate.length > 0) {
                superviseeDetail.push({
                    supervisee: `${supervisee.firstName} ${supervisee.lastName}`,
                    group: groupSessionCount,
                    single: singleSessionCount,
                    invoiceNumber,
                    amount: total,
                });
            }

            // Save invoice history
            const history = new SupervisionAppointmentHistory({
                supervisorId: supervisor._id,
                superviseeId: supervisee._id,
                supervisionAppointmentSummaryId: summary._id,
                invoiceDate: date,
                invoiceNumber,
                supervisorData: supervisor,
                superviseeData: supervisee,
            });
            await history.save();

            // Send email to supervisee
            const subject = `Rechnung ${invoiceNumber} - Supervision ${supervisor.title ? supervisor.title : ""} ${supervisor.firstName} ${supervisor.lastName}`;
            let invoiceEmail = supervisee?.invoiceEmail ? [supervisee?.invoiceEmail] : [];
            await sendEmail({
                email: supervisee.email,
                subject,
                emailTemplate: {
                    contentFileName: 'invoice',
                    baseData: {
                        emailSubject: subject
                    },
                    greetingsData: {
                        recipientGreetingName: `${supervisee.firstName} ${supervisee.lastName}`
                    },
                    contentData: {
                        invoiceNumber,
                        title: supervisor.title,
                        firstName: supervisor.firstName,
                        lastName: supervisor.lastName,
                    }
                },
                attachments: [
                    {
                        filename: pdfName,
                        content: pdfBuffer,
                        contentType: 'application/pdf'
                    }
                ],
                bcc: invoiceEmail,
                replyTo: supervisee?.email
            });

            processedAppointments.push(...superviseeAppointments);
        }

        // Calculate time period string
        const dateValues = appointments.map(appointment => new Date(appointment.date));
        const minDateString = formatDate(new Date(Math.min(...dateValues.map(d => d.getTime()))));
        const maxDateString = formatDate(new Date(Math.max(...dateValues.map(d => d.getTime()))));
        const periodString = `${minDateString} - ${maxDateString}`;

        // Generate summary PDF
        if (processedAppointments.length > 0) {
            const { pdfBuffer, name: summaryName } = await createSummary(
                invoiceCount,
                singleCount,
                groupCount,
                superviseeDetail,
                periodString
            );

            // Send summary email to supervisor
            const summaryFileName = `Auswertung_${year}${month}${day}.pdf`;
            const subject = `Gesamtübersicht - ${summaryName}`;
            await sendEmail({
                email: supervisor.email,
                subject,
                emailTemplate: {
                    contentFileName: 'invoice_supervisor',
                    baseData: {
                        emailSubject: subject
                    },
                    greetingsData: {
                        recipientGreetingName: `${supervisor.firstName} ${supervisor.lastName}`
                    },
                    contentData: {}
                },
                attachments: [
                    {
                        filename: summaryFileName,
                        content: pdfBuffer,
                        contentType: 'application/pdf'
                    }
                ]
            });
        }

        // Update appointment status
        await SupervisionAppointment.updateMany(
            { _id: { $in: supervisionAppointmentIds } },
            { $set: { invoiceCreated: 1 } }
        );

        return res.status(200).json({
            status_code: 200,
            message: "Daten gespeichert",
        });

    } catch (error) {
        console.error("Error in createInvoice:", error);
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            error: error instanceof Error ? error.message : String(error)
        });
    }
};

export const downloadZip = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = req.params.id;
        const token = req.headers["x-access-token"] as string;
        const decodedToken = jwt.verify(token, process.env.TOKEN_KEY || "secret");
        const supervisorId = (decodedToken as any)?.user_id;

        // Find the summary record
        const summary = await SupervisionAppointmentSummary.findOne({ _id: id });
        if (!summary) {
            return res.status(404).json({
                status_code: 404,
                message: "Zusammenfassung nicht gefunden"
            });
        }

        // Get all appointments for this summary
        const appointments = await SupervisionAppointment.find({
            _id: { $in: summary.supervisionAppointmentIds }
        });

        if (!appointments.length) {
            return res.status(200).json({
                status_code: 200,
                message: "Keine Rechnungen gefunden"
            });
        }

        const supervisor = await SupervisorSchema.findById(supervisorId);
        if (!supervisor) {
            return res.status(404).json({
                status_code: 404,
                message: "Supervisor nicht gefunden"
            });
        }

        // Get invoice history records for this summary
        const invoiceHistories = await SupervisionAppointmentHistory.find({
            supervisionAppointmentSummaryId: id,
            supervisorId: supervisorId
        });

        const fileNames: string[] = [];
        let invoiceCount = 0;
        let singleCount = 0;
        let groupCount = 0;
        const superviseeDetail: any[] = [];
        let zipPath: string | undefined;

        try {
            // Generate individual invoices
            for (const history of invoiceHistories) {
                const supervisee = history.superviseeData;
                const supervisorData = history.supervisorData;

                // Filter appointments for this supervisee
                const superviseeAppointments = appointments.filter(
                    appointment => appointment.superviseeId.toString() === history.superviseeId.toString()
                );

                if (superviseeAppointments.length > 0) {
                    invoiceCount++;
                    const pdfName = `Rechnung_${history.invoiceNumber}-Supervision_${supervisee.firstName}_${supervisee.lastName}.pdf`;

                    // Generate invoice PDF
                    const {
                        pdfBuffer,
                        total,
                        singleSessionCount,
                        groupSessionCount
                    } = await generateInvoice(
                        supervisorData,
                        supervisee,
                        superviseeAppointments,
                        history.invoiceNumber,
                        formatDateToDDMMYYYY(history.invoiceDate)
                    );

                    // Save PDF to public/pdfs folder
                    const pdfPath = path.join(process.cwd(), "public", "pdfs", pdfName);
                    fs.writeFileSync(pdfPath, pdfBuffer);
                    fileNames.push(pdfName);

                    // Update counts for summary
                    if (singleSessionCount > 0) {
                        singleCount += singleSessionCount;
                    }
                    if (groupSessionCount > 0) {
                        groupCount += groupSessionCount;
                    }

                    // Add to supervisee details for summary
                    superviseeDetail.push({
                        supervisee: `${supervisee.firstName} ${supervisee.lastName}`,
                        group: groupSessionCount,
                        single: singleSessionCount,
                        invoiceNumber: history.invoiceNumber,
                        amount: total
                    });
                }
            }

            // Calculate time period for summary
            const dateValues = appointments.map(appointment => new Date(appointment.date));
            const minDateString = formatDate(new Date(Math.min(...dateValues.map(d => d.getTime()))));
            const maxDateString = formatDate(new Date(Math.max(...dateValues.map(d => d.getTime()))));
            const periodString = `${minDateString} - ${maxDateString}`;

            // Generate summary PDF
            const { pdfBuffer } = await createSummary(
                invoiceCount,
                singleCount,
                groupCount,
                superviseeDetail,
                periodString
            );

            // Save summary PDF
            const summaryFileName = `Auswertung_${formatDateToDDMMYYYY(summary.createdAt)}.pdf`;
            const summaryPath = path.join(process.cwd(), "public", "pdfs", summaryFileName);
            fs.writeFileSync(summaryPath, pdfBuffer);
            fileNames.push(summaryFileName);

            // Create zip file
            zipPath = await createZip(fileNames);
            const zipContent = fs.readFileSync(zipPath);
            const base64Zip = zipContent.toString("base64");

            return res.status(200).json({
                status_code: 200,
                message: "Daten gespeichert",
                data: {
                    fileName: `${new Date().getTime()}.zip`,
                    base64Pdf: base64Zip
                }
            });
        } catch (error) {
            console.error("Error in downloadZip:", error);
            return res.status(500).json({
                status_code: 500,
                message: "Etwas ist schief gelaufen.",
                error: error instanceof Error ? error.message : String(error)
            });
        } finally {
            // Clean up temporary files
            fileNames.forEach(fileName => {
                const filePath = path.join(process.cwd(), "public", "pdfs", fileName);
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            });
            if (zipPath && fs.existsSync(zipPath)) {
                fs.unlinkSync(zipPath);
            }
        }
    } catch (error) {
        console.error("Error in downloadZip:", error);
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            error: error instanceof Error ? error.message : String(error)
        });
    }
};

export const getSummary = async (req: Request, res: Response): Promise<Response> => {
    try {
        const token = req.headers["x-access-token"] as string;
        const decodedToken = jwt.verify(token, process.env.TOKEN_KEY || "secret");
        const supervisorId = (decodedToken as any)?.user_id;

        // Get all summaries for this supervisor, sorted by creation date (newest first)
        const list = await SupervisionAppointmentSummary.find({
            supervisorId: supervisorId
        })
            .select("-__v -supervisorId")
            .sort({ createdAt: -1 });

        // Get all supervision appointments for this supervisor
        const supervisionAppointments = await SupervisionAppointment.find({
            supervisorId: supervisorId
        });

        return res.status(200).json({
            status_code: 200,
            message: "Daten gespeichert",
            data: {
                list,
                supervisionAppointments
            }
        });

    } catch (error) {
        console.error("Error in getSummary:", error);
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            error: error instanceof Error ? error.message : String(error)
        });
    }
};

export const updateInvoiceName = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { summaryId, name } = req.body;

        const supervisionAppointmentSummary = await SupervisionAppointmentSummary.findOne({
            _id: summaryId
        });

        if (supervisionAppointmentSummary) {
            supervisionAppointmentSummary.name = name;
            await supervisionAppointmentSummary.save();
        }

        return res.status(200).json({
            status_code: 200,
            message: "Daten gespeichert"
        });

    } catch (error) {
        console.error("Error in updateInvoiceName:", error);
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            error: error instanceof Error ? error.message : String(error)
        });
    }
};

export const testRunInvoices = async (req: Request, res: Response): Promise<Response> => {
    try {
        const token = req.headers["x-access-token"] as string;
        const decodedToken = jwt.verify(token, process.env.TOKEN_KEY || "secret");
        const SupervisorId = (decodedToken as any)?.user_id;

        const invoices = await SupervisionAppointment.find({
            invoiceCreated: 0,
            supervisorId: SupervisorId
        })
            .select(" -__v")
            .sort({ date: 1 });

        if (invoices?.length > 0) {
            const SupervisionstermineIds = invoices.map((invoice) => invoice._id);

            const supervisandAll = await Supervisee.find({
                supervisorId: SupervisorId
            }).select(" -__v");

            const supervisarData = await SupervisorSchema.findOne({
                _id: SupervisorId
            });

            if (supervisandAll?.length > 0 && supervisarData) {
                const date = new Date();
                const year = date.getFullYear().toString().slice(-2);
                const month = (date.getMonth() + 1).toString().padStart(2, "0");
                const day = date.getDate().toString().padStart(2, "0");

                const Rechnungsdatum = `${day}.${month}.${year}`;

                let invoiceCount = 0;
                let EinzelCount = 0;
                let GruppeCount = 0;
                let supervisandDetail: any[] = [];
                let fileNames: string[] = [];

                const CreatedInvoices = await SupervisionAppointmentHistory.find();

                const invoice_date = date;
                invoice_date.setUTCHours(0, 0, 0, 0); // Set to the start of the day

                const todaysInvoices = CreatedInvoices.filter((invoice) => {
                    const invoiceDate = new Date(invoice.invoiceDate);
                    invoiceDate.setUTCHours(0, 0, 0, 0); // Set to the start of the day
                    return invoiceDate.getTime() === invoice_date.getTime();
                });

                const numenricName = `SV${year}${month}${day}`;
                let maxInvoiceNumber = todaysInvoices
                    .map((invoice) => {
                        const numericPart = invoice?.invoiceNumber?.replace(
                            numenricName,
                            ""
                        );
                        return parseInt(numericPart);
                    })
                    .reduce((max, current) => {
                        return Math.max(max, current);
                    }, 0);

                delete supervisarData?.token;
                delete supervisarData?.isFirst;
                delete supervisarData?.password;

                // Create an array to collect all promises returned by generateInvoice
                const invoicePromises = await Promise.all(
                    supervisandAll.map(async (supervisand) => {
                        const specificSupervisandId = supervisand?._id;
                        const specificSupervisandInvoices = invoices?.filter(
                            (invoice) => invoice.superviseeId.equals(specificSupervisandId)
                        );

                        if (specificSupervisandInvoices?.length > 0) {
                            maxInvoiceNumber = maxInvoiceNumber
                                ? parseInt(String(maxInvoiceNumber))
                                : 0;
                            maxInvoiceNumber++;
                            const formattedMaxInvoiceNumber =
                                maxInvoiceNumber < 10
                                    ? `0${maxInvoiceNumber}`
                                    : maxInvoiceNumber;

                            invoiceCount = invoiceCount + 1;
                            const Rechnungsnummer = `${numenricName}${formattedMaxInvoiceNumber}`;
                            let pdfName = `Rechnung_${Rechnungsnummer}-Supervision_${supervisand?.firstName}_${supervisand?.lastName}.pdf`;
                            const pdfFilePath = __dirname + "/../public/pdfs/" + pdfName;

                            const {
                                pdfBuffer,
                                total,
                                singleSessionCount,
                                groupSessionCount,
                                appointmentsForTemplate
                            } = await generateInvoice(
                                supervisarData,
                                supervisand,
                                specificSupervisandInvoices,
                                Rechnungsnummer,
                                Rechnungsdatum
                            );

                            // Save PDF
                            fs.writeFileSync(pdfFilePath, pdfBuffer);
                            fileNames.push(pdfName);

                            // Update counts
                            if (singleSessionCount > 0) EinzelCount += singleSessionCount;
                            if (groupSessionCount > 0) GruppeCount += groupSessionCount;

                            // Add to supervisee details for summary
                            supervisandDetail.push({
                                supervisee: `${supervisand.firstName} ${supervisand.lastName}`,
                                group: groupSessionCount,
                                single: singleSessionCount,
                                invoiceNumber: Rechnungsnummer,
                                amount: total
                            });

                            return {
                                pdfBuffer,
                                total,
                                singleSessionCount,
                                groupSessionCount,
                                appointmentsForTemplate
                            };
                        }
                    })
                );

                // Calculate time period for summary
                const getsuperVisionstermine = await SupervisionAppointment.find({
                    _id: { $in: SupervisionstermineIds }
                });
                const datumValues = getsuperVisionstermine?.map(
                    (item) => new Date(item.date)
                );
                const minDateString = formatDate(new Date(Math.min(...datumValues.map(d => d.getTime()))));
                const maxDateString = formatDate(new Date(Math.max(...datumValues.map(d => d.getTime()))));
                const zeitraumString = `${minDateString} - ${maxDateString}`;

                // Generate summary PDF
                const summarypdfName = `Auswertung_${Rechnungsdatum}.pdf`;
                const summarypdfFilePath = __dirname + "/../public/pdfs/" + summarypdfName;

                const generatedSummaryPDF = await createSummary(
                    invoiceCount,
                    EinzelCount,
                    GruppeCount,
                    supervisandDetail,
                    zeitraumString
                );

                if (generatedSummaryPDF) {
                    const { pdfBuffer } = generatedSummaryPDF;
                    fs.writeFileSync(summarypdfFilePath, pdfBuffer);
                    fileNames.push(summarypdfName);
                }

                try {
                    // Create zip file
                    const zipPath = await createZip(fileNames);
                    const zipContent = fs.readFileSync(zipPath);
                    const base64Pdf = zipContent.toString("base64");

                    // Clean up files
                    fileNames.forEach((deletefileName) => {
                        const deletefilePath = __dirname + "/../public/pdfs/" + deletefileName;
                        if (fs.existsSync(deletefilePath)) {
                            fs.unlinkSync(deletefilePath);
                        }
                    });
                    if (fs.existsSync(zipPath)) {
                        fs.unlinkSync(zipPath);
                    }

                    return res.status(200).json({
                        status_code: 200,
                        message: "Daten gespeichert",
                        data: {
                            fileName: new Date().getTime() + ".zip",
                            base64Pdf
                        }
                    });

                } catch (error) {
                    return res.status(500).json({
                        status_code: 500,
                        message: "Etwas ist schief gelaufen beim Lesen der Datei.",
                        data: error
                    });
                }
            } else {
                return res.status(404).json({
                    status_code: 404,
                    message: "Keine Supervisanden oder Supervisor gefunden",
                    data: null
                });
            }
        } else {
            return res.status(200).json({
                status_code: 200,
                message: "Keine Rechnungen gefunden",
                data: null
            });
        }
    } catch (error) {
        console.error("Error in testRunInvoices:", error);
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error
        });
    }
};