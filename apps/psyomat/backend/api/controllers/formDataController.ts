import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { FormDataSchema } from "../models/formDataModel";
import pdfGenerator from "../../utils/pdfGenerator";
import { formScoreData } from "../utils/resultCalculation";
import sendEmail from "../../utils/sendEmail";
import { SmtpTemplate } from "@blueprint/shared/interfaces/email/smtpInterface";

interface FormDataRequest extends Request {
    body: {
        resultData: any[];
    };
}

interface PaginationQuery {
    pageNumber?: string;
    pageSize?: string;
    from?: string;
    until?: string;
}

// Create and Save a new FormData
export const saveFormData = async (req: FormDataRequest, res: Response) => {
    try {
        const { resultData } = req.body;

        await FormDataSchema.create({
            resultData: resultData,
        });

        const abschlussSection = resultData?.find((item: any) => item.section === "abschluss");
        let email = abschlussSection?.data?.EMAIL || "";
        const currentDate = new Date();
        // Get year, month, and day components
        const year = currentDate.getFullYear();
        const month = (currentDate.getMonth() + 1).toString().padStart(2, "0"); // Add 1 because month is zero-based
        const day = currentDate.getDate().toString().padStart(2, "0");
        let pdfName = `${year}${month}${day} Psyomat Auswertung.pdf`;

        // Calculate form score data
        const {
            systemischetherapie_data,
            verhaltenstherapie_data,
            psychodynamischetherapie_data,
            honestyHumility_data,
            emotionality_data,
            extraversions_data,
            agreeableness_data,
            conscientiousness_data,
            opennesstoExperience_data,
            cubeAnswer,
        } = await formScoreData(resultData);

        // Calculate percentages
        const total =
            systemischetherapie_data.reduce((sum, value) => sum + value, 0) +
            verhaltenstherapie_data.reduce((sum, value) => sum + value, 0) +
            psychodynamischetherapie_data.reduce((sum, value) => sum + value, 0);

        const systemischetherapiePer = Math.round(
            (systemischetherapie_data.reduce((sum, value) => sum + value, 0) * 100) / total
        );

        const verhaltenstherapiePer = Math.round(
            (verhaltenstherapie_data.reduce((sum, value) => sum + value, 0) * 100) / total
        );

        const psychodynamischetherapiepPer = Math.round(
            (psychodynamischetherapie_data.reduce((sum, value) => sum + value, 0) * 100) / total
        );

        const BOXIMG = path.resolve(process.cwd(), "templates", "pdf", "components", "images", "box-img.png");

        const SYSTEMICAIMG = path.resolve(process.cwd(), "templates", "pdf", "components", "images", "Systemica.png");

        const PSYCHOFYIMG = path.resolve(
            process.cwd(),
            "templates",
            "pdf",
            "components",
            "images",
            "Womanpsychofy.png"
        );

        const PSYFOBIIMG = path.resolve(process.cwd(), "templates", "pdf", "components", "images", "Psyfobi.png");

        // Prepare template variables with image placeholders
        const templateVariables = {
            tofChart: [systemischetherapiePer, verhaltenstherapiePer, psychodynamischetherapiepPer],
            cubeAnswer: cubeAnswer,
            systemischetherapie_data: systemischetherapie_data,
            verhaltenstherapie_data: verhaltenstherapie_data,
            psychodynamischetherapie_data: psychodynamischetherapie_data,
            honestyHumility_data: honestyHumility_data,
            emotionality_data: emotionality_data,
            extraversions_data: extraversions_data,
            agreeableness_data: agreeableness_data,
            conscientiousness_data: conscientiousness_data,
            opennesstoExperience_data: opennesstoExperience_data,
            // Add image placeholders as base64
            boxImg: fs.existsSync(BOXIMG) ? fs.readFileSync(BOXIMG).toString("base64") : "",
            Psychotherapie: fs.existsSync(SYSTEMICAIMG) ? fs.readFileSync(SYSTEMICAIMG).toString("base64") : "",
            Psychofy: fs.existsSync(PSYCHOFYIMG) ? fs.readFileSync(PSYCHOFYIMG).toString("base64") : "",
            Psyfobi: fs.existsSync(PSYFOBIIMG) ? fs.readFileSync(PSYFOBIIMG).toString("base64") : "",
        };

        // Generate PDF using the generic PDF generator
        const templatePath = path.resolve(process.cwd(), "templates", "pdf", "contents", "result.html");
        const pdfResult = await pdfGenerator({
            templatePath,
            templateVariables,
            fileName: pdfName,
        });

        // Send email if provided
        if (email) {
            // Prepare email template data
            const emailTemplate: SmtpTemplate = {
                contentFileName: "result",
                baseData: {
                    emailSubject: "Ihr Psy-o-mat® Ergebnis",
                },
                greetingsData: {
                    recipientGreetingName: "Teilnehmer",
                },
                contentData: {
                    pdfName: pdfName,
                    message: "Anbei finden Sie Ihr persönliches Psy-o-mat® Ergebnis.",
                },
            };

            // Prepare PDF attachment
            const pdfBuffer = fs.readFileSync(pdfResult.filePath);
            const attachments = [
                {
                    filename: pdfName,
                    content: pdfBuffer,
                    contentType: "application/pdf",
                },
            ];

            // Send email using the shared email utility
            await sendEmail({
                email: email,
                subject: "Ihr Psy-o-mat® Ergebnis",
                emailTemplate,
                attachments,
            });
        }

        const response = pdfResult;

        const responseData = {
            status_code: 200,
            message: "Added successful",
            data: response,
        };
        return res.status(200).send(responseData);
    } catch (err: any) {
        const responseData = {
            status_code: 500,
            message: err.message,
        };
        return res.status(500).send(responseData);
    }
};

// Retrieve all FormData from the database.
export const getSubmissions = async (req: Request, res: Response) => {
    try {
        const { authorization } = req.headers;
        if (authorization === process.env.STATIC_TOKEN) {
            // Extract pagination and filter parameters from query string
            const { pageNumber, pageSize, from, until } = req.query as PaginationQuery;

            // Define filter object based on from and until parameters
            const filter: any = {};
            if (from && until) {
                filter.createdAt = {
                    $gte: parseDateString(from),
                    $lte: new Date(parseDateString(until).getTime() + 24 * 60 * 60 * 1000), // Adjust until date to include records up to end of day
                };
            }

            let data: any = [];
            if (pageNumber && pageSize) {
                const offset = (parseInt(pageNumber) - 1) * parseInt(pageSize);
                // Retrieve paginated and filtered FormData records from the database
                data = await FormDataSchema.find(filter).skip(offset).limit(parseInt(pageSize)).lean();

                const totalCount = await FormDataSchema.countDocuments(filter);
                data = { rows: data, count: totalCount };
            } else {
                data = await FormDataSchema.find(filter).lean();
                const totalCount = await FormDataSchema.countDocuments(filter);
                data = { rows: data, count: totalCount };
            }

            if (data?.rows?.length > 0) {
                // Calculate metadata for pagination
                const totalCount = data.count;
                const totalPages = Math.ceil(totalCount / parseInt(pageSize || "10"));
                const hasPreviousPage = parseInt(pageNumber || "1") > 1;
                const hasNextPage = parseInt(pageNumber || "1") < totalPages;

                // Construct metadata object
                const metadata = {
                    pageNumber: parseInt(pageNumber || "1"),
                    totalPages: totalPages,
                    totalCount: totalCount,
                    hasPreviousPage: hasPreviousPage,
                    hasNextPage: hasNextPage,
                };

                const transformedResponses =
                    data?.rows?.map((row: any) => {
                        const { DATETIME, ...rest } = row?.resultData[0] || {};
                        return {
                            ID: row._id,
                            DATETIME: DATETIME,
                            sections: [{ ...rest }, ...row?.resultData.slice(1)],
                        };
                    }) || [];

                // Return the paginated and filtered data along with metadata as a JSON response
                return res.status(200).json({
                    metadata: metadata,
                    responses: transformedResponses,
                });
            } else {
                return res.status(200).json({
                    data: [],
                });
            }
        } else {
            return res.status(401).send({ message: "Unauthorized" });
        }
    } catch (err: any) {
        return res.status(500).send({ message: err.message });
    }
};

// Delete a FormData by the specified id
export const deleteFormData = async (req: Request, res: Response) => {
    try {
        const { authorization } = req.headers;
        if (authorization === process.env.STATIC_TOKEN) {
            const id = req.params.id;

            const deletedCount = await FormDataSchema.deleteOne({ _id: id });

            if (deletedCount.deletedCount === 0) {
                return res.status(404).send({
                    message: `No FormData found with id=${id}`,
                });
            }

            return res.status(200).send({
                message: `FormData with id=${id} was deleted successfully`,
            });
        } else {
            return res.status(401).send({ message: "Unauthorized" });
        }
    } catch (err: any) {
        return res.status(500).send({ message: err.message });
    }
};

function parseDateString(dateString: string): Date {
    const year = dateString.substring(0, 4);
    const month = parseInt(dateString.substring(4, 6)) - 1; // Month is zero-based
    const day = dateString.substring(6, 8);
    return new Date(parseInt(year), month, parseInt(day));
}
