import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { FormDataSchema } from "../models/formDataModel";
import { sendEmail, pdfGenerator, SmtpTemplate } from "@repo/shared";
import { formScoreData } from "../../utils/resultCalculation";

/**
 * @swagger
 * components:
 *   schemas:
 *     FormDataRequest:
 *       type: object
 *       required:
 *         - resultData
 *       properties:
 *         resultData:
 *           type: array
 *           description: Array of form data sections
 *           items:
 *             type: object
 *             properties:
 *               section:
 *                 type: string
 *                 description: Section name
 *               data:
 *                 type: object
 *                 description: Section data
 *     FormDataResponse:
 *       type: object
 *       properties:
 *         statusCode:
 *           type: integer
 *           example: 200
 *         message:
 *           type: string
 *           example: "Added successful"
 *         data:
 *           type: object
 *           properties:
 *             file:
 *               type: string
 *               description: Base64 encoded PDF
 *             fileName:
 *               type: string
 *               description: Generated PDF filename
 *     SubmissionsResponse:
 *       type: object
 *       properties:
 *         metadata:
 *           type: object
 *           properties:
 *             pageNumber:
 *               type: integer
 *               example: 1
 *             totalPages:
 *               type: integer
 *               example: 5
 *             totalCount:
 *               type: integer
 *               example: 100
 *             hasPreviousPage:
 *               type: boolean
 *               example: false
 *             hasNextPage:
 *               type: boolean
 *               example: true
 *         responses:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               ID:
 *                 type: string
 *                 description: Form data ID
 *               DATETIME:
 *                 type: string
 *                 format: date-time
 *               sections:
 *                 type: array
 *                 description: Form data sections
 *     DeleteResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: "FormData with id=123 was deleted successfully"
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: "Error message"
 */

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

        const maxSerialNumber = await FormDataSchema.findOne().sort({ serialNumber: -1 });
        const serialNumber = maxSerialNumber && maxSerialNumber.serialNumber? maxSerialNumber.serialNumber + 1 : 1;

        await FormDataSchema.create({
            serialNumber,
            resultData,
        });

        const completionSection = resultData?.find((item: any) => item.section === "abschluss");
        let email = completionSection?.data?.EMAIL || "";
        const currentDate = new Date();
        // Get year, month, and day components
        const year = currentDate.getFullYear();
        const month = (currentDate.getMonth() + 1).toString().padStart(2, "0"); // Add 1 because month is zero-based
        const day = currentDate.getDate().toString().padStart(2, "0");
        let pdfName = `${year}${month}${day} Psyomat Auswertung.pdf`;

        // Calculate form score data
        const formScoreResult = await formScoreData(resultData);

        const {
            systemicTherapyData,
            behavioralTherapyData,
            psychodynamicTherapyData,
            honestyHumilityData,
            emotionalityData,
            extraversionData,
            agreeablenessData,
            conscientiousnessData,
            opennessToExperienceData,
            cubeAnswer,
        } = formScoreResult;

        // Calculate percentages
        const total =
            systemicTherapyData.reduce((sum: number, value: number) => sum + value, 0) +
            behavioralTherapyData.reduce((sum: number, value: number) => sum + value, 0) +
            psychodynamicTherapyData.reduce((sum: number, value: number) => sum + value, 0);

        const systemicTherapyPercentage = Math.round(
            (systemicTherapyData.reduce((sum: number, value: number) => sum + value, 0) * 100) / total
        );

        const behavioralTherapyPercentage = Math.round(
            (behavioralTherapyData.reduce((sum: number, value: number) => sum + value, 0) * 100) / total
        );

        const psychodynamicTherapyPercentage = Math.round(
            (psychodynamicTherapyData.reduce((sum: number, value: number) => sum + value, 0) * 100) / total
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
            tofChart: [systemicTherapyPercentage, behavioralTherapyPercentage, psychodynamicTherapyPercentage],
            cubeAnswer: cubeAnswer,
            systemicTherapyData: systemicTherapyData,
            behavioralTherapyData: behavioralTherapyData,
            psychodynamicTherapyData: psychodynamicTherapyData,
            honestyHumilityData: honestyHumilityData,
            emotionalityData: emotionalityData,
            extraversionData: extraversionData,
            agreeablenessData: agreeablenessData,
            conscientiousnessData: conscientiousnessData,
            opennessToExperienceData: opennessToExperienceData,
            // Add image placeholders as base64
            boxImg: fs.existsSync(BOXIMG) ? fs.readFileSync(BOXIMG).toString("base64") : "",
            Psychotherapie: fs.existsSync(SYSTEMICAIMG) ? fs.readFileSync(SYSTEMICAIMG).toString("base64") : "",
            Psychofy: fs.existsSync(PSYCHOFYIMG) ? fs.readFileSync(PSYCHOFYIMG).toString("base64") : "",
            Psyfobi: fs.existsSync(PSYFOBIIMG) ? fs.readFileSync(PSYFOBIIMG).toString("base64") : "",
        };

        // Generate PDF using the shared package
        const templatePath = path.resolve(process.cwd(), "templates", "pdf", "contents", "result.html");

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

        // Determine output path
        const outputDir = path.resolve(process.cwd(), "temp");
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        const pdfFilePath = path.join(outputDir, pdfName);

        // Generate PDF using shared package with customTemplate mode
        const pdfBuffer = await pdfGenerator({
            templatePath: "", // Not used in customTemplate mode
            templateVariables: {}, // Not used in customTemplate mode
            customTemplate: {
                html,
                outputPath: pdfFilePath,
                cssPath: path.resolve(process.cwd(), "templates", "pdf", "components", "style.css"),
                pageRanges: "1",
                viewport: {
                    width: 1150,
                    height: 2500,
                    deviceScaleFactor: 5,
                },
            },
            margin: {
                top: "50px",
                bottom: "60px",
            },
        });

        // Create the result object that matches the expected interface
        const pdfResult = {
            file: pdfBuffer.toString("base64"),
            fileName: pdfName,
            filePath: pdfFilePath,
        };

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
            statusCode: 200,
            message: "Added successful",
            data: response,
        };
        return res.status(200).send(responseData);
    } catch (err: any) {
        const responseData = {
            statusCode: 500,
            message: err.message,
        };
        return res.status(500).send(responseData);
    }
};

/**
 * @swagger
 * /api/formData/submissions:
 *   get:
 *     summary: Get form data submissions
 *     description: Retrieves paginated and filtered form data submissions from the database
 *     tags: [Form Data]
 *     security:
 *       - TokenAuth: []
 *     parameters:
 *       - in: query
 *         name: pageNumber
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: pageSize
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Number of items per page
 *       - in: query
 *         name: from
 *         schema:
 *           type: string
 *           pattern: '^[0-9]{8}$'
 *         description: Start date filter (YYYYMMDD format)
 *         example: "20250101"
 *       - in: query
 *         name: until
 *         schema:
 *           type: string
 *           pattern: '^[0-9]{8}$'
 *         description: End date filter (YYYYMMDD format)
 *         example: "20250131"
 *     responses:
 *       200:
 *         description: Submissions retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SubmissionsResponse'
 *             example:
 *               metadata:
 *                 pageNumber: 1
 *                 totalPages: 5
 *                 totalCount: 100
 *                 hasPreviousPage: false
 *                 hasNextPage: true
 *               responses:
 *                 - ID: "1"
 *                   DATETIME: "2025-01-01T10:00:00.000Z"
 *                   sections:
 *                     - section: "personalInfo"
 *                       data:
 *                         firstName: "John"
 *                         lastName: "Doe"
 *       401:
 *         description: Unauthorized - Invalid or missing authorization token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
// Retrieve all FormData from the database.
export const getSubmissions = async (req: Request, res: Response) => {
    try {
        const { authorization } = req.headers;

         if (authorization !== process.env.TOKEN_KEY) {
            return res.status(401).send({ message: "Unauthorized" });
        }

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
            data = await FormDataSchema.find(filter).skip(offset).limit(parseInt(pageSize));

            const totalCount = await FormDataSchema.countDocuments(filter);
            data = { rows: data, count: totalCount };
        } else {
            data = await FormDataSchema.find(filter);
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
                        ID: row.serialNumber || row._id,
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
    } catch (err: any) {
        return res.status(500).send({ message: err.message });
    }
};

/**
 * @swagger
 * /api/formData/delete/{id}:
 *   delete:
 *     summary: Delete form data by ID
 *     description: Deletes a specific form data record by its ID. Accepts either serialNumber (integer) for new records or MongoDB ObjectId (24 hex characters) for legacy records.
 *     tags: [Form Data]
 *     security:
 *       - TokenAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Either serialNumber (e.g., "1", "42") or MongoDB ObjectId (e.g., "507f1f77bcf86cd799439011")
 *         examples:
 *           serialNumber:
 *             value: "1"
 *             summary: Serial number (new records)
 *           objectId:
 *             value: "507f1f77bcf86cd799439011"
 *             summary: MongoDB ObjectId (legacy records)
 *     responses:
 *       200:
 *         description: Form data deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DeleteResponse'
 *             example:
 *               message: "FormData with ID=1 was deleted successfully"
 *       400:
 *         description: Invalid ID format
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "Invalid ID format: invalid-id. Must be either a serialNumber (integer) or MongoDB ObjectId (24 hex characters)."
 *       401:
 *         description: Unauthorized - Invalid or missing authorization token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Form data not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "No FormData found with ID=1"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
// Delete a FormData by the specified id
export const deleteFormData = async (req: Request, res: Response) => {
    try {
        const { authorization } = req.headers;

        if (authorization !== process.env.TOKEN_KEY) {
            return res.status(401).send({ message: "Unauthorized" });
        }

        const id = req.params.id;

        if (!id) {
            return res.status(400).send({
                message: "ID parameter is required",
            });
        }

        let existing;
        let deleteQuery;

        // Check if it's a MongoDB ObjectId (24 hex characters) - for old data
        if (/^[0-9a-fA-F]{24}$/.test(id)) {
            deleteQuery = { _id: id };
            existing = await FormDataSchema.findById(id);
        }
        // Check if it's a positive integer (serialNumber) - for new data
        else if (/^[0-9]+$/.test(id)) {
            const serialNumber = parseInt(id, 10);
            deleteQuery = { serialNumber };
            existing = await FormDataSchema.findOne({ serialNumber });
        }
        // Invalid format
        else {
            return res.status(400).send({
                message: `Invalid ID format: ${id}. Must be either a serialNumber (integer) or MongoDB ObjectId (24 hex characters).`,
            });
        }

        // Check if record exists
        if (!existing) {
            return res.status(404).send({
                message: `No FormData found with ID=${id}`,
            });
        }

        // Delete the record
        await FormDataSchema.deleteOne(deleteQuery);

        return res.status(200).send({
            message: `FormData with ID=${id} was deleted successfully`,
        });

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
