import multer from "multer";
import { ensureDirectoryExists } from "@repo/shared";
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
            switch (type) {
                case "pdf":
                    // Use timestamp for PDF uploads
                    const timestamp = Date.now();
                    const filename = `${timestamp}.pdf`;
                    cb(null, filename);
                    break;
                case "travel-expense":
                    cb(null, file.originalname);
                    break;
                default:
                    cb(new Error(`Unknown upload type: ${type}`), "");
            }
        };
    };

    const uploadsPath = getUploadPath(uploadType);

    // Ensure directory exists
    try {
        if (!fs.existsSync(uploadsPath)) {
            ensureDirectoryExists(uploadsPath);
        } else {
        }
    } catch (error) {
        throw error;
    }

    const storage = multer.diskStorage({
        destination: (req: any, file: any, cb: (error: Error | null, destination: string) => void) => {
            cb(null, uploadsPath);
        },
        filename: getFilename(uploadType),
    });

    return multer({ storage: storage });
}
