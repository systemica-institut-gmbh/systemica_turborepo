import express, { Router } from "express";
import { generatePdf, testSendEmail } from "../controllers/documentController";
import { approve } from "../controllers/approveController";
import { reject } from "../controllers/rejectController";

/**
 * Creates an Express router and mounts document-related routes.
 * @remarks
 * This router handles PDF generation, approval workflows, and email functionalities.
 */
const router: Router = express.Router();

// Document and approval routes
router.post("/generatePdf", generatePdf);
router.get("/approve/:id", approve);
router.get("/reject/:id", reject);
router.post("/reject-justification", reject);

// Email testing route
router.get("/sendEmail", testSendEmail);

// Export the router configured with merged routes
export { router };
