import { Request, Response } from "express";
import path from "path";
import fs from "fs";
import { mergePdfProcessor, logger, ensureDirectoryExists } from "@repo/shared";

/**
 * Save PDF files
 */
export const savePdfs = async (req: Request, res: Response): Promise<Response> => {
    try {
        logger.info("[savePdfs] API called - Controller entry point");
        logger.info(
            `[savePdfs] Request files: ${req.files ? (Array.isArray(req.files) ? req.files.length : "not array") : "undefined"}`
        );

        // Check if files were uploaded
        if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
            logger.warn("[savePdfs] No files uploaded");
            const response = {
                status: 400,
                message: "No files uploaded. A file is required to proceed.",
            };
            logger.info("[savePdfs] Sending 400 response");
            return res.status(400).send(response);
        }

        const filenames = req.files.map((file: Express.Multer.File) => {
            logger.info(`[savePdfs] File processed: ${file.filename}, size: ${file.size}, path: ${file.path}`);
            return file.filename;
        });
        logger.info(`[savePdfs] Successfully saved ${filenames.length} file(s): ${filenames.join(", ")}`);

        const response = {
            status: 200,
            message: "File Saved.",
            data: filenames,
        };

        logger.info("[savePdfs] Sending 200 response");
        return res.status(200).send(response);
    } catch (error) {
        logger.error("[savePdfs] Error:", error);
        const response = {
            status: 500,
            message: "Etwas ist schief gelaufen",
            data: error,
        };
        logger.info("[savePdfs] Sending 500 response");
        return res.status(500).send(response);
    }
};

/**
 * Save and merge TravelExpense PDF files
 */
export const saveTravelExpensesPdfs = async (req: Request, res: Response): Promise<Response> => {
    try {
        logger.info("[saveTravelExpensesPdfs] API called - Controller entry point");
        logger.info(`[saveTravelExpensesPdfs] Request body keys: ${Object.keys(req.body).join(", ")}`);
        logger.info(
            `[saveTravelExpensesPdfs] Request files: ${req.files ? (Array.isArray(req.files) ? req.files.length : "not array") : "undefined"}`
        );

        // Check if files were uploaded
        if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
            logger.warn("[saveTravelExpensesPdfs] No files uploaded");
            logger.warn(
                `[saveTravelExpensesPdfs] req.files type: ${typeof req.files}, isArray: ${Array.isArray(req.files)}`
            );
            const response = {
                status: 400,
                message: "No files uploaded. A file is required to proceed.",
            };
            logger.info("[saveTravelExpensesPdfs] Sending 400 response");
            return res.status(400).send(response);
        }

        const originalFilenames = req.body.originalFileNames || []; // Extract original filenames
        logger.info(`[saveTravelExpensesPdfs] Original filenames: ${JSON.stringify(originalFilenames)}`);

        // Extract filenames of uploaded PDF files from request
        const filenames = req.files.map((file: Express.Multer.File) => {
            logger.info(`[saveTravelExpensesPdfs] File: ${file.filename}, size: ${file.size}, path: ${file.path}`);
            return file.filename;
        });
        logger.info(
            `[saveTravelExpensesPdfs] Received ${filenames.length} file(s) for merging: ${filenames.join(", ")}`
        );

        // Check if there are any files to process
        if (filenames.length === 0) {
            logger.warn("[saveTravelExpensesPdfs] No files to process");
            const response = {
                status: 400,
                message: "No files uploaded.",
            };
            logger.info("[saveTravelExpensesPdfs] Sending 400 response");
            return res.status(400).send(response);
        }

        const uploadsDir = path.join(__dirname, "../../public/pdfs/uploads/");
        ensureDirectoryExists(uploadsDir);

        const pdfPaths = filenames.map((filename) => path.join(uploadsDir, filename));
        const mergedFilename = `${Date.now()}.pdf`;
        const mergedFilePath = path.join(uploadsDir, mergedFilename);

        logger.info(`[saveTravelExpensesPdfs] PDF paths: ${JSON.stringify(pdfPaths)}`);
        logger.info(`[saveTravelExpensesPdfs] Merged file path: ${mergedFilePath}`);
        logger.info(`[saveTravelExpensesPdfs] Starting PDF merge process. Output: ${mergedFilename}`);

        // Use the proper mergePdfProcessor
        await mergePdfProcessor({
            inputFilePaths: pdfPaths,
            outputFilePath: mergedFilePath,
            outputType: "file",
            originalFilenameAnnotations: originalFilenames,
            annotationStyle: {
                x: 70,
                y: 820,
                fontSize: 10,
                color: { r: 1, g: 0, b: 0 },
            },
        });

        logger.info(`[saveTravelExpensesPdfs] PDFs merged successfully: ${mergedFilename}`);

        // Clean up the individual PDF files
        pdfPaths.forEach((pdfPath) => {
            if (fs.existsSync(pdfPath)) {
                logger.info(`[saveTravelExpensesPdfs] Deleting temporary file: ${pdfPath}`);
                fs.unlinkSync(pdfPath);
            } else {
                logger.warn(`[saveTravelExpensesPdfs] Temporary file not found: ${pdfPath}`);
            }
        });

        logger.info(`[saveTravelExpensesPdfs] Cleaned up ${pdfPaths.length} temporary file(s)`);

        // Respond with success message and merged file details
        const response = {
            status: 200,
            message: "Files merged and saved successfully.",
            data: mergedFilename, // Return the filename of the merged PDF
        };

        logger.info("[saveTravelExpensesPdfs] Sending 200 response");
        return res.status(200).send(response);
    } catch (error) {
        logger.error("[saveTravelExpensesPdfs] Error merging PDFs:", error);
        const response = {
            status: 500,
            message: "Etwas ist schief gelaufen",
            data: error instanceof Error ? error.message : error,
        };
        logger.info("[saveTravelExpensesPdfs] Sending 500 response");
        return res.status(500).send(response);
    }
};
