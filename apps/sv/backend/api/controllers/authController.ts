import { Request, Response } from 'express';
import { AuthCredentialsSchema, ForgotPasswordSchema, ChangePasswordSchema, ChangeStatusSchema } from '../schemas/auth';
import { register, registerAdmin, login, forgotPassword, changePassword, changeStatus } from '../services/authService';

/**
 * Auth Controller Functions
 * Handles authentication-related operations
 */

/**
 * Register admin user
 */
export const registerAdminController = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { email, password } = req.body as AuthCredentialsSchema;

        const result = await registerAdmin({ email, password });

        return res.status(result.status_code).json(result);
    } catch (error) {
        console.error('registerAdmin error:', error);
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error
        });
    }
};

/**
 * Register user
 */
export const registerController = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { email, password } = req.body as AuthCredentialsSchema;

        const result = await register({ email, password });

        return res.status(result.status_code).json(result);
    } catch (error) {
        console.error('register error:', error);
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error
        });
    }
};

/**
 * Login user
 */
export const loginController = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { email, password } = req.body as AuthCredentialsSchema;

        const result = await login({ email, password });

        return res.status(result.status_code).json(result);
    } catch (error) {
        console.error('login error:', error);
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error
        });
    }
};

export const forgotPasswordController = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { email } = req.body as ForgotPasswordSchema;
        const result = await forgotPassword({ email });
        return res.status(result.status_code).json(result);
    } catch (error) {
        console.error('forgotPassword error:', error);
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error
        });
    }
};

export const changePasswordController = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { token, password } = req.body as ChangePasswordSchema;
        const result = await changePassword({ token, password });
        return res.status(result.status_code).json(result);
    } catch (error) {
        console.error('changePassword error:', error);
        return res.status(500).json({
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error
        });
    }
};

export const changeStatusController = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({
                status_code: 400,
                message: "User ID is required.",
            });
        }
        const { status } = req.body as ChangeStatusSchema;
        const result = await changeStatus(id, { status });
        return res.status(result.status_code).json(result);
    } catch (error) {
        console.error('changeStatus error:', error);
        return res.status(500).json({
            status_code: 500,
            message: "Something went wrong.",
            data: error
        });
    }
};