import express, { Router } from "express";
import { generatePdf } from "../controllers/documentController";
import { approve } from "../controllers/approveController";
import { reject } from "../controllers/rejectController";
import { login } from "../controllers/authController";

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

router.post("/login", login);

// Export the router configured with merged routes
export { router };
