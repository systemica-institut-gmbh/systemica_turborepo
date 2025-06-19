import { Request, Response } from 'express';
import { approveDocumentService } from '../services/approveService';

/**
 * Approve document by ID
 */
export const approve = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = req?.params?.id;
        const isTest = req?.body?.isTest;

        if (!id) {
            return res.status(500).send({
                status: 500,
                message: "Etwas ist schief gelaufen",
                data: [],
            });
        }

        const result = await approveDocumentService(id, isTest);

        return res.status(result.status).send(result);

    } catch (error) {
        return res.status(500).send({
            status: 500,
            message: "Etwas ist schief gelaufen",
            data: error,
        });
    }
};

