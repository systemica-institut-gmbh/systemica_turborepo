import { Router } from "express";
import contactRoutes from "./contactRoutes";
import formDataRoutes from "./formDataRoutes";

const router: Router = Router();

// Mount routes
router.use("/contacts", contactRoutes);
router.use("/formData", formDataRoutes);

export default router;
