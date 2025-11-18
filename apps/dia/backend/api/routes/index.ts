import express, { Router } from "express";
import * as documentController from "../controllers/documentController";

const router: Router = express.Router();

router.post("/generatePdf", documentController.generatePdf);

export default router;
