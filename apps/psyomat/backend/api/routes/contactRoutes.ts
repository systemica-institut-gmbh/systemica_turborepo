import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { createContact } from "../controllers/contactController";

const router: Router = Router();

// Set up multer for file uploads to public folder
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = "public/uploads/attachments/";
        // Check if the directory exists, if not create it
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir); // Set the destination folder
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
    },
});

const upload = multer({ storage: storage });

// Create a new Contact
router.post("/submit", upload.single("attachment"), createContact);

export default router;
