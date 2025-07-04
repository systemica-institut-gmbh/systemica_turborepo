import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import * as bcrypt from 'bcryptjs';
import { SupervisorSchema } from '../models/supervisorModel';
import sendEmail, { teamEmail } from '../../utils/sendEmail';
import { saveAccountSettings, getAccountSettings, getAllSupervisors } from '../services/accountSettingsService';

export const save = async (req: Request, res: Response): Promise<Response> => {
    try {
        const requestBody = req.body;
        const token = req.headers["x-access-token"] as string;
        const decodedToken = jwt.verify(token, process.env.TOKEN_KEY || "secret");
        const user = await saveAccountSettings((decodedToken as any)?.user_id, requestBody);
        if (user) {
            return res.status(200).json({
                status_code: 200,
                message: "Daten gefunden.",
                data: user,
            });
        } else {
            return res.status(400).json({
                status_code: 400,
                message: "Benutzer nicht gefunden",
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

export const get = async (req: Request, res: Response): Promise<Response> => {
    try {
        const token = req.headers["x-access-token"] as string;
        const decodedToken = jwt.verify(token, process.env.TOKEN_KEY || "secret");
        const user = await getAccountSettings((decodedToken as any)?.user_id);
        if (user) {
            return res.status(200).json({
                status_code: 200,
                message: "Daten gefunden.",
                data: user,
            });
        } else {
            return res.status(400).json({
                status_code: 400,
                message: "Benutzer nicht gefunden",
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

export const getAllSupervisor = async (_: Request, res: Response): Promise<Response> => {
    try {
        const supervisors = await getAllSupervisors();
        return res.status(200).json({
            status_code: 200,
            message: "Daten gefunden.",
            data: supervisors,
        });
    } catch (error) {
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error,
        });
    }
}; 