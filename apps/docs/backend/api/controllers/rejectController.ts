import { Request, Response } from 'express';
import { rejectDocumentService } from '../services/rejectService';

/**
 * reject document by ID
 */
export const reject = async (req: Request, res: Response): Promise<Response> => {
    try {
        let id = req?.params?.id;
        const isTest = req?.body?.isTest;

        const requestBody = req?.body;
        let isJustification = false;
        if (requestBody?.id) {
            id = requestBody?.id;
            isJustification = true;
        }

        if (!id) {
            return res.status(500).send({
                status: 500,
                message: "Etwas ist schief gelaufen",
                data: [],
            });
        }

        const result = await rejectDocumentService(id, isTest, isJustification, requestBody.justification);

        return res.status(result.status).send(result);

    } catch (error) {
        return res.status(500).send({
            status: 500,
            message: "Etwas ist schief gelaufen",
            data: error,
        });
    }
};

