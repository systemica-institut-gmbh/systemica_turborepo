import multer from "multer";
import { ensureDirectoryExists, logger } from "@repo/shared";
import path from "path";
import fs from "fs";

// Type for multer instance
type MulterInstance = multer.Multer;

// Upload types for better type safety
type UploadType = "pdf" | "travel-expense";

/**
 * Common multer storage setup function
 * @param uploadType - Type of upload configuration needed
 */
export function setupMulterStorage(uploadType: UploadType): MulterInstance {
    // Determine upload path based on type
    const getUploadPath = (type: UploadType): string => {
        switch (type) {
            case "pdf":
            case "travel-expense":
                return path.join(__dirname, "../public/pdfs/uploads/");
            default:
                throw new Error(`Unknown upload type: ${type}`);
        }
    };

    // Determine filename strategy based on type
    const getFilename = (type: UploadType) => {
        return function (req: any, file: any, cb: (error: Error | null, filename: string) => void) {
            logger.info(`[multerSetup] Processing file: ${file.originalname}, type: ${type}`);
            switch (type) {
                case "pdf":
                    // Use timestamp for PDF uploads
                    const timestamp = Date.now();
                    const filename = `${timestamp}.pdf`;
                    logger.info(`[multerSetup] Generated filename for PDF: ${filename}`);
                    cb(null, filename);
                    break;
                case "travel-expense":
                    logger.info(`[multerSetup] Using original filename for travel-expense: ${file.originalname}`);
                    cb(null, file.originalname);
                    break;
                default:
                    logger.error(`[multerSetup] Unknown upload type: ${type}`);
                    cb(new Error(`Unknown upload type: ${type}`), "");
            }
        };
    };

    const uploadsPath = getUploadPath(uploadType);
    logger.info(`[multerSetup] Upload path for ${uploadType}: ${uploadsPath}`);

    // Ensure directory exists
    try {
        if (!fs.existsSync(uploadsPath)) {
            logger.info(`[multerSetup] Directory does not exist, creating: ${uploadsPath}`);
            ensureDirectoryExists(uploadsPath);
            logger.info(`[multerSetup] Directory created successfully: ${uploadsPath}`);
        } else {
            logger.info(`[multerSetup] Directory already exists: ${uploadsPath}`);
        }
    } catch (error) {
        logger.error(`[multerSetup] Failed to create directory ${uploadsPath}:`, error);
        throw error;
    }

    const storage = multer.diskStorage({
        destination: (req: any, file: any, cb: (error: Error | null, destination: string) => void) => {
            logger.info(`[multerSetup] Setting destination: ${uploadsPath} for file: ${file.originalname}`);
            cb(null, uploadsPath);
        },
        filename: getFilename(uploadType),
    });

    logger.info(`[multerSetup] Multer instance created for ${uploadType}`);
    return multer({ storage: storage });
}
