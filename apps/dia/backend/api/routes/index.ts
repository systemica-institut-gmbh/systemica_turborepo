import express, { Router } from 'express';
import * as documentController from '../controllers/documentController';
import * as authController from '../controllers/authController';
import * as apiController from '../controllers/apiController';
import auth from '../middleware/auth';
import { validateRequest } from "../middleware/validation";
import { authCredentialsSchema } from "../schemas/auth.schema";

const router: Router = express.Router();

router.post("/register", validateRequest(authCredentialsSchema), authController.register);
router.post("/login", validateRequest(authCredentialsSchema), authController.login);

router.post("/generatePdf", documentController.generatePdf);

router.get("/getDocuments", auth, apiController.getDocuments);
router.get("/clearDocuments", auth, apiController.clearDocuments);

router.get("/getFileById/:id", apiController.getFileById);
router.post("/download/:id", apiController.download);
router.get("/deleteFilesCron", apiController.deleteFilesCron);

export default router;