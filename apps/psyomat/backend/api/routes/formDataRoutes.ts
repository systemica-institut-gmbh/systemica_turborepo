import { Router } from "express";
import { saveFormData, getSubmissions, deleteFormData } from "../controllers/formDataController";

const router: Router = Router();

// POST /api/formData/save - Save form data
router.post("/save", saveFormData);

// DELETE /api/formData/delete/:id - Delete a specific form data
router.delete("/delete/:id", deleteFormData);

// GET /api/formData/submissions - Get submissions (with pagination and filtering)
router.get("/submissions", getSubmissions);

export default router;
