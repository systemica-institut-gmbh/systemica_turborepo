import express, { Router } from "express";
import { registerAdminController, registerController, loginController, forgotPasswordController, changePasswordController, changeStatusController } from "../controllers/authController";
import { validateRequest } from "../middleware/validation";
import { authCredentialsSchema, forgotPasswordSchema, changePasswordSchema, changeStatusSchema, accountSettingsSchema } from "../schemas/auth";
import { authMiddleware } from "../middleware/auth";
import * as accountSettingsController from "../controllers/accountSettingsController";
import * as superviseeController from "../controllers/superviseeController";
import { saveSuperviseesSchema } from "../schemas/supervisee";
import { saveSupervisionAppointmentsSchema } from "../schemas/supervisionAppointment";
import * as supervisionAppointmentController from "../controllers/supervisionAppointmentController";
import * as invoiceController from "../controllers/invoiceController";
import { createInvoiceSchema, downloadZipSchema, updateInvoiceNameSchema } from "../schemas/invoice";

/**
 * Creates an Express router and mounts all SV application routes.
 * @remarks
 * This router handles authentication, account settings, supervisee management, and billing.
 */
const router: Router = express.Router();

// Auth routes
router.post("/register/admin", validateRequest(authCredentialsSchema), registerAdminController);
router.post("/register", validateRequest(authCredentialsSchema), registerController);
router.post("/login", validateRequest(authCredentialsSchema), loginController);

router.post("/forgotPassword", validateRequest(forgotPasswordSchema), forgotPasswordController);

router.post("/changePassword", validateRequest(changePasswordSchema), changePasswordController);

router.post("/changeStatus/:id", validateRequest(changeStatusSchema), changeStatusController);

// Account settings routes (Kontoeinstellungen)
// Old route: /kontoeinstellungen
router.post("/account-settings", authMiddleware, validateRequest(accountSettingsSchema), accountSettingsController.save);

router.get("/account-settings", authMiddleware, accountSettingsController.get);

router.get("/account-settings/all", authMiddleware, accountSettingsController.getAllSupervisor);

// Supervisee routes (Supervisand)
router.post("/supervisee", authMiddleware, validateRequest(saveSuperviseesSchema), superviseeController.save);
router.get("/supervisee", authMiddleware, superviseeController.getAll);

// Billing routes (Abrechnung)
//saveSuperVisionstermine
router.post("/supervision-appointments", authMiddleware, validateRequest(saveSupervisionAppointmentsSchema), supervisionAppointmentController.save);

router.get("/supervision-appointments", authMiddleware, supervisionAppointmentController.getAll);

router.post("/create-invoice", authMiddleware, validateRequest(createInvoiceSchema), invoiceController.createInvoice);
router.get("/downloadZip/:id", authMiddleware, validateRequest(downloadZipSchema), invoiceController.downloadZip);
router.get("/getSummary", authMiddleware, invoiceController.getSummary);
router.post("/updateInvoiceName", authMiddleware, validateRequest(updateInvoiceNameSchema), invoiceController.updateInvoiceName);
router.post("/testRun", authMiddleware, invoiceController.testRunInvoices);

// Export the router configured with all routes
export default router;
