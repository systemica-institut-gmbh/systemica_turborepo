import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { saveSupervisees, getAllSupervisees } from "../services/superviseeService";

export const save = async (req: Request, res: Response): Promise<Response> => {
    try {
        const requestBody = req.body;
        const decodedToken = jwt.verify(
            req.headers["x-access-token"] as string,
            process.env.TOKEN_KEY || "secret"
        );
        if (requestBody?.supervisees?.length > 0) {
            await saveSupervisees(
                (decodedToken as any)?.user_id,
                requestBody.supervisees,
                requestBody.deletedIds || []
            );
            return res.status(200).json({
                status_code: 200,
                message: "Daten wurden gespeichert.",
            });
        } else {
            return res.status(500).json({
                status_code: 500,
                message: "Etwas ist schief gelaufen.",
            });
        }
    } catch (error) {
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error,
        });
    }
};

export const getAll = async (req: Request, res: Response): Promise<Response> => {
    try {
        const token = req.headers["x-access-token"] as string;
        const decodedToken = jwt.verify(token, process.env.TOKEN_KEY || "secret");
        const supervisees = await getAllSupervisees((decodedToken as any)?.user_id);
        return res.status(200).json({
            status_code: 200,
            message: "Daten gefunden.",
            data: supervisees,
        });
    } catch (error) {
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error,
        });
    }
}; 