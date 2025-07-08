import { Request, Response } from 'express';
import { DownloadSchema } from '../models/downloadModel';
import { DocumentSchema } from '../models/documentModel';

export const getDocuments = async (req: Request, res: Response) => {
    try {
        const pdfs = await DocumentSchema.find().sort({ createdAt: -1 });
        // Create a new array with selected fields only
        const filteredData = pdfs.map(
            ({ base64File, fileName, patientCode }: { base64File: string, fileName: string, patientCode: string }) => ({
                patientinnenchiffre: patientCode, // patientCode
                fileName,
                base64File,
            })
        );
        if (filteredData?.length > 0) {
            let response = {
                status_code: 200,
                message: "Data Retrived",
                data: filteredData,
            };
            return res.status(200).send(response);
        } else {
            let response = {
                status_code: 404,
                message: "Data not found",
                data: filteredData,
            };
            return res.status(404).send(response);
        }
    } catch (error) {
        let response = {
            status_code: 500,
            message: "Something went wrong.",
            data: error,
        };
        return res.status(500).send(response);
    }
};

export const clearDocuments = async (req: Request, res: Response) => {
    try {
        await DocumentSchema.deleteMany();

        let response = {
            status_code: 200,
            message: "Document deleted",
        };
        return res.status(200).send(response);
    } catch (error) {
        let response = {
            status_code: 500,
            message: "Something went wrong.",
            data: error,
        };
        return res.status(500).send(response);
    }
};

export const getFileById = async (req: Request, res: Response) => {
    try {
        const fileId = req.params.id;
        await DownloadSchema.findById(fileId).then((document: any) => {
            if (document) {
                const currentDate = new Date();
                const createdAtDate = new Date(document.createdAt);
                const timeDifference = currentDate.getTime() - createdAtDate.getTime();

                const daysDifference = timeDifference / (1000 * 3600 * 24);
                const numOfDaysToDeleteFile = Number(process.env.NUM_OF_DAYS_TO_DELETE_FILE) || 30;

                if (daysDifference < numOfDaysToDeleteFile) {
                    let response = {
                        message: "File available",
                        data: document?.fileName,
                    };
                    return res.status(200).send(response);
                }
            }
            let response = {
                message: "File not found",
                data: [],
            };
            return res.status(404).send(response);
        });
    } catch (error) {
        let response = {
            message: "Something went wrong.",
            data: error,
        };
        return res.status(500).send(response);
    }
};

export const download = async (req: Request, res: Response) => {
    try {
        const fileId = req.params.id;
        const password = (req.body as any)?.password;
        await DownloadSchema.findById(fileId).then((document: any) => {
            if (document) {
                if (document?.password === password) {
                    const currentDate = new Date();
                    const createdAtDate = new Date(document.createdAt);
                    const timeDifference = currentDate.getTime() - createdAtDate.getTime();

                    const daysDifference = timeDifference / (1000 * 3600 * 24);

                    const numOfDaysToDeleteFile = Number(process.env.NUM_OF_DAYS_TO_DELETE_FILE) || 30;

                    if (daysDifference < numOfDaysToDeleteFile) {
                        let response = {
                            message: "File available",
                            data: {
                                base64File: document?.base64File,
                                fileName: document?.fileName,
                            },
                        };
                        return res.status(200).send(response);
                    }
                }
            }
            let response = {
                message: "Falsches Passwort",
                data: [],
            };
            return res.status(404).send(response);
        });
    } catch (error) {
        let response = {
            message: "Something went wrong.",
            data: error,
        };
        return res.status(500).send(response);
    }
};

export const deleteFilesCron = async (req: Request, res: Response) => {
    try {
        const thirtyDaysAgo = new Date();
        const numOfDaysToDeleteFile = Number(process.env.NUM_OF_DAYS_TO_DELETE_FILE) || 30;
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - numOfDaysToDeleteFile);
        await DownloadSchema.deleteMany({
            createdAt: { $lt: thirtyDaysAgo },
        });
        let response = {
            message: "File deleted",
        };
        return res.status(200).send(response);
    } catch (error) {
        let response = {
            message: "Something went wrong.",
            data: error,
        };
        return res.status(500).send(response);
    }
};