import { Request, Response } from 'express';
import { trainingCertificate } from '../services/trainingCertificate';
import { individualCertificate } from '../services/individualCertificate';
import { continuingEducationCertificate } from '../services/continuingEducationCertificate';
import { intermediateExamCertificate } from '../services/intermediateExamCertificate';
import { individualParticipationCertificate } from '../services/individualParticipationCertificate';
import { cancellationFeeInvoice } from '../services/cancellationFeeInvoice';
import { expenseReimbursement } from '../services/expenseReimbursement';
import { travelExpense } from '../services/travelExpense';
import { completionCertificate } from '../services/completionCertificate';
import { outPatientIntro } from '../services/outPatientIntro';
import { examCasesCertificate } from '../services/examCasesCertificate';
import { selfDeclaration } from '../services/selfDeclaration';
import { additionalQualification } from '../services/additionalQualification';
import { excessFreePoint } from '../services/excessFreePoint';

/**
 * Document Controller Functions
 * Handles PDF generation, approval workflows, and email notifications
 */

/**
 * Generate PDF document
 */
export const generatePdf = async (req: Request, res: Response): Promise<Response> => {
    try {
        const step = req.body?.step1;
        const requestBody = req.body;

        let responseData = null;

        if (step === 1) {
            responseData = await trainingCertificate(requestBody);
        } else if (step === 2) {
            responseData = await individualCertificate(requestBody);
        } else if (step === 3) {
            responseData = await continuingEducationCertificate(requestBody);
        } else if (step === 4) {
            responseData = await intermediateExamCertificate(requestBody);
        } else if (step === 5) {
            responseData = await individualParticipationCertificate(requestBody);
        } else if (step === 6) {
            responseData = await cancellationFeeInvoice(requestBody);
        } else if (step === 7) {
            responseData = await expenseReimbursement(requestBody);
        } else if (step === 8) {
            responseData = await travelExpense(requestBody);
        } else if (step === 9) {
            responseData = await completionCertificate(requestBody);
        } else if (step === 10) {
            responseData = await outPatientIntro(requestBody);
        } else if (step === 11) {
            responseData = await examCasesCertificate(requestBody);
        } else if (step === 12) {
            responseData = await selfDeclaration(requestBody);
        } else if (step === 13) {
            responseData = await additionalQualification(requestBody);
        } else if (step === 14) {
            responseData = await excessFreePoint(requestBody);
        }

        if (responseData) {
            return res.status(200).json({
                status: 200,
                message: [2, 4, 5, 9, 10, 11, 13].includes(step) ? "Bitte prüfen Sie Ihren Posteingang" : "File Generated",
                data: responseData,
            });
        }

        return res.status(400).json({
            status: 400,
            message: `Step ${step} not implemented yet.`,
        });
    } catch (error) {
        console.log('error', error)
        return res.status(500).json({
            success: false,
            message: "Error generating PDF",
            data: error
        });
    }
};

/**
 * Test email sending functionality
 */
export const testSendEmail = async (req: Request, res: Response): Promise<Response> => {
    try {
        // TODO: Implement email sending logic
        console.log('Testing email send functionality');

        return res.json({
            success: true,
            message: "Test email sent successfully",
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Error sending test email:', error);
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        return res.status(500).json({
            success: false,
            message: "Error sending test email",
            error: errorMessage
        });
    }
}; 