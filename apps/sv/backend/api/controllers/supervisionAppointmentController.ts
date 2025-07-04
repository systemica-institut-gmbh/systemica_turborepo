import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { saveSupervisionAppointments } from "../services/supervisionAppointmentService";
import { SupervisionAppointment } from "../models/supervisionAppointmentModel";

export const save = async (req: Request, res: Response): Promise<Response> => {
    try {
        const appointments = req.body;
        const token = req.headers["x-access-token"] as string;
        const decodedToken = jwt.verify(token, process.env.TOKEN_KEY || "secret");
        await saveSupervisionAppointments((decodedToken as any)?.user_id, appointments);
        return res.status(200).json({
            status_code: 200,
            message: "Daten gespeichert",
        });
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
        const appointments = await SupervisionAppointment.find({
            supervisorId: (decodedToken as any)?.user_id,
            invoiceCreated: 0,
        })
            .select("-__v -invoiceCreated -createdAt -updatedAt -supervisorId")
            .populate({
                path: "superviseeId",
                model: "Supervisee"
            });
        return res.status(200).json({
            status_code: 200,
            message: "Daten gefunden",
            data: appointments,
        });
    } catch (error) {
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error,
        });
    }
};