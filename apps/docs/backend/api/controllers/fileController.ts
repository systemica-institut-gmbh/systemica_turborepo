import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { mergePdfProcessor } from '@blueprint/shared/processors/pdf/mergePdfProcessor';

/**
 * Save PDF files
 */
export const savePdfs = async (req: Request, res: Response): Promise<Response> => {
    try {
        // Check if files were uploaded
        if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
            return res.status(400).send({
                status: 400,
                message: "No files uploaded. A file is required to proceed.",
            });
        }

        const filenames = req.files.map((file: Express.Multer.File) => file.filename);

        const response = {
            status: 200,
            message: "File Saved.",
            data: filenames,
        };

        return res.status(200).send(response);
    } catch (error) {
        console.error("Error in savePdfs:", error);
        return res.status(500).send({
            status: 500,
            message: "Etwas ist schief gelaufen",
            data: error,
        });
    }
};

/**
 * Save and merge TravelExpense PDF files
 */
export const saveTravelExpensesPdfs = async (req: Request, res: Response): Promise<Response> => {
    try {
        // Check if files were uploaded
        if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
            return res.status(400).send({
                status: 400,
                message: "No files uploaded. A file is required to proceed.",
            });
        }

        const originalFilenames = req.body.originalFileNames || []; // Extract original filenames

        // Extract filenames of uploaded PDF files from request
        const filenames = req.files.map((file: Express.Multer.File) => file.filename);

        // Check if there are any files to process
        if (filenames.length === 0) {
            return res.status(400).send({
                status: 400,
                message: "No files uploaded."
            });
        }

        const pdfPaths = filenames.map((filename) => path.join(__dirname, "../../public/pdfs/uploads/", filename));
        const mergedFilename = `${Date.now()}.pdf`;
        const mergedFilePath = path.join(__dirname, "../../public/pdfs/uploads/", mergedFilename);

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
                color: { r: 1, g: 0, b: 0 }
            }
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
        console.error("Error merging PDFs:", error);
        return res.status(500).send({
            status: 500,
            message: "Etwas ist schief gelaufen",
            data: error instanceof Error ? error.message : error,
        });
    }
};