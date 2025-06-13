import { Request, Response } from 'express';

/**
 * Reject document by ID
 */
export const reject = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const justification = req.body?.justification;

        // TODO: Implement rejection logic
        console.log('Rejecting document with ID:', id);
        if (justification) {
            console.log('Rejection justification:', justification);
        }

        res.json({
            success: true,
            message: `Document ${id} rejected successfully`,
            documentId: id,
            justification: justification
        });
    } catch (error: any) {
        console.error('Error rejecting document:', error);
        res.status(500).json({
            success: false,
            message: "Error rejecting document",
            error: error?.message || "Unknown error"
        });
    }
};