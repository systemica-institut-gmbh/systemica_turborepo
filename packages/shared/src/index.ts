// Config utilities
export { getConfig, setConfig, addConfig, updateConfig } from "./config/pdfConfig";
export {
    getConfig as getEmailConfig,
    setConfig as setEmailConfig,
    addConfig as addEmailConfig,
    updateConfig as updateEmailConfig,
} from "./config/emailConfig";
export { connectToDatabase, mongoose } from "./config/databaseConfig";

// Processor utilities
export { default as logger, LoggerStream } from "./processors/logging/logger";
export { ApiError } from "./processors/error/apiError";
export {
    renderSvelteComponent,
    renderPdfTemplateProcessor,
    prewarmTemplateCache,
    validateTemplateFields,
} from "./processors/pdf/renderPdfTemplateProcessor";
export { mergePdfProcessor } from "./processors/pdf/mergePdfProcessor";
export { generatePdfProcessor } from "./processors/pdf/generatePdfProcessor";
export { createTransporter } from "./processors/email/createTransporter";
export { renderEmailTemplateProcessor } from "./processors/email/renderEmailTemplateProcessor";
export { sendEmailProcessor } from "./processors/email/sendEmailProcessor";
export { generateEpcQrCodeProcessor } from "./processors/qrcode/generateEpcQrCodeProcessor";

// Middleware utilities
export { apiLimiter } from "./middleware/rateLimiterMiddleware";
export { notFoundHandler, globalErrorHandler } from "./middleware/errorMiddleware";

// Type definitions
export type {
    RenderPdfResult,
    RenderPdfProcessorParams,
    TemplateParams,
    MergePdfProcessorParams,
    PDFOptions,
    FilenameAnnotationStyle,
    FooterVariables,
    CreateProcessorParams,
} from "./types/pdfInterface";
export type { EmailMessage, BaseData, GreetingsData, SmtpTemplate } from "./types/smtpInterface";
export type { IGenerateQrCode, IQrCodeDataElement, QrCodeDataArray, QrCodeType } from "./types/qrCodeInterface";
