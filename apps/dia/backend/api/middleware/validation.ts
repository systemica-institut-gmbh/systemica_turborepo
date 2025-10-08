import { Request, Response, NextFunction } from "express";
import { z } from "zod";

export const validateRequest = (schema: z.ZodSchema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            const validatedData = schema.parse(req.body);
            req.body = validatedData;
            next();
        } catch (error) {
            if (error instanceof z.ZodError) {
                const err = error.issues[0]; // Use .issues instead of .errors
                let message = "Validation Error!";
                if (err) {
                    // Prefer custom message, otherwise show field and Zod's default message
                    message =
                        err.message && err.message !== "Required"
                            ? err.message
                            : `${err.path.join(".")} is ${err.message.toLowerCase() || "Validation Error!"}`;
                }
                return res.status(400).json({
                    status_code: 400,
                    message,
                });
            }
            return res.status(400).json({
                status_code: 400,
                message: "Ungültige Anfrage. Bitte überprüfen Sie die Eingabedaten.",
            });
        }
    };
};
