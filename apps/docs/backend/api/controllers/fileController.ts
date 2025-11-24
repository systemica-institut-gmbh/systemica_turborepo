import { Request, Response } from "express";
import path from "path";
import fs from "fs";
import { mergePdfProcessor, logger, ensureDirectoryExists } from "@repo/shared";

/**
 * Save PDF files
 */
export const savePdfs = async (req: Request, res: Response): Promise<Response> => {
    try {
        // Check if files were uploaded
        if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
            const response = {
                status: 400,
                message: "No files uploaded. A file is required to proceed.",
            };
            return res.status(400).send(response);
        }

        const filenames = req.files.map((file: Express.Multer.File) => {
            return file.filename;
        });

        const response = {
            status: 200,
            message: "File Saved.",
            data: filenames,
        };

        return res.status(200).send(response);
    } catch (error) {
        const response = {
            status: 500,
            message: "Etwas ist schief gelaufen",
            data: error,
        };
        return res.status(500).send(response);
    }
};

/**
 * Save and merge TravelExpense PDF files
 */
export const saveTravelExpensesPdfs = async (req: Request, res: Response): Promise<Response> => {
    try {
        // Check if files were uploaded
        if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
            const response = {
                status: 400,
                message: "No files uploaded. A file is required to proceed.",
            };
            return res.status(400).send(response);
        }

        const originalFilenames = req.body.originalFileNames || []; // Extract original filenames

        // Extract filenames of uploaded PDF files from request
        const filenames = req.files.map((file: Express.Multer.File) => {
            return file.filename;
        });

        // Check if there are any files to process
        if (filenames.length === 0) {
            const response = {
                status: 400,
                message: "No files uploaded.",
            };
            return res.status(400).send(response);
        }

        const uploadsDir = path.join(__dirname, "../../public/pdfs/uploads/");
        ensureDirectoryExists(uploadsDir);

        const pdfPaths = filenames.map((filename) => path.join(uploadsDir, filename));
        const mergedFilename = `${Date.now()}.pdf`;
        const mergedFilePath = path.join(uploadsDir, mergedFilename);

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

        // Clean up the individual PDF files
        pdfPaths.forEach((pdfPath) => {
            if (fs.existsSync(pdfPath)) {
                fs.unlinkSync(pdfPath);
            }
        });

        // Respond with success message and merged file details
        const response = {
            status: 200,
            message: "Files merged and saved successfully.",
            data: mergedFilename, // Return the filename of the merged PDF
        };

        return res.status(200).send(response);
    } catch (error) {
        const response = {
            status: 500,
            message: "Etwas ist schief gelaufen",
            data: error instanceof Error ? error.message : error,
        };
        return res.status(500).send(response);
    }
};
