import { NextFunction, Request, Response } from "express";
import { ApiError } from "../processors/error/apiError";
import { ZodError } from "zod";
import logger from "../processors/logging/logger";

/**
 * Global error handling middleware for Express applications.
 *
 * @param {any} error - The error object thrown by the application or middleware.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @param {NextFunction} next - The next middleware function in the stack.
 *
 * @description
 * This middleware function handles errors thrown within the application,
 * converting them into instances of ApiError if they are not already.
 * It logs the error using a logger and returns an error response to the client.
 * For validation errors, it creates an ApiError with a BAD_REQUEST status.
 * For other errors, it returns an INTERNAL_SERVER_ERROR status unless the error
 * is an instance of ApiError. It uses the error's isPublic property to determine
 * whether to expose the error message to the client. In development mode, it
 * includes the error stack trace in the response for debugging purposes.
 */

const globalErrorHandler = (error: any, req: Request, res: Response, next: NextFunction) => {
    if (error instanceof ZodError) {
        error = new ApiError(
            400,
            "Validation Error!",
            true,
            (error as any).errors.map((err: any) => `${err.path.join(".")}: ${err.message}`).join(", ")
        );
    }

    if (!(error instanceof ApiError)) error = new ApiError(500, error.message, false, "", error.stack);

    const message = error.isPublic ? error.message : "Sorry, something went wrong on the server!";

    logger.http(`HTTP ${error.status} - ${message}`);
    if (error.status >= 500) logger.error(error.stack);

    logger.error(error);

    return res.status(error.status).json({
        status: "error",
        message: message,
        stack: process.env.NODE_ENV == "development" ? error.stack : undefined,
        validationError: error.validationError.length ? error.validationError : undefined,
    });
};

/**
 * Handles 404 Not Found errors by returning a JSON response with a descriptive message.
 *
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @param {NextFunction} next - The next middleware function in the stack.
 */
const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
    next(new ApiError(404, "Endpoint not found!"));
};

export { globalErrorHandler, notFoundHandler };
