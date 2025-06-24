import path from 'path';
import { addConfig, updateConfig, setConfig } from '@blueprint/shared/config/email/emailConfig';
import { addConfig as addPdfConfig, updateConfig as updatePdfConfig, setConfig as setPdfConfig } from '@blueprint/shared/config/pdf/pdfConfig';

// Centralized color configuration
export const THEME_COLORS = {
    primaryColor: "#005859", // Main brand color used across PDF and email templates
    greetingTextColor: "#363f4a", // Greeting component text color
    mutedTextColor: "#6f7680", // Content templates and closing text color
    closingNameColor: "#6f7680", // Closing component text color (same as mutedTextColor)
    footerTextColor: "#6f7680", // Footer text color
    footerNameColor: "#6f7680", // Footer name color
};

/**
 * Configures PDF settings for Systemica Institut
 * This runs once at application startup
 */
export const configurePdfSettings = (): void => {
    try {
        // Add a new config for Systemica Institut PDF
        addPdfConfig('systemica');

        // Update the config with proper PDF settings
        updatePdfConfig('systemica', {
            templateFolderPath: path.resolve(__dirname, "..", "templates", "pdf", "contents"),
            cssVariables: {
                "--primary-color": THEME_COLORS.primaryColor,
                "--font-family": "Inter",
                "--font-size": "16px",
                "--letter-spacing": "0",
                "--text-align": "left",
                "--text-color": THEME_COLORS.mutedTextColor,
                "--background-color": "#FFFFFF",
            },
            headerVariables: {
                formData: {
                    senderCompanyNameOfficial: "Systemica Institut",
                    documentType: "Document Type",
                    documentReference: "Document Reference",
                },
            },
            footerVariables: {
                formData: {
                    senderCompanyNameInOfficial: "Systemica Institut ",
                    senderStreetAddress: "Systemica Institut GmbH",
                    senderPlace: "Einsteinstraße 35",
                    senderPostCode: "89077 Ulm",
                    senderVATorTaxID: "DE328932264",
                },
            },
            MAX_BROWSER_AGE_MS: 60 * 60 * 1000, // 1 hour
            MAX_BROWSER_USAGE: 1000, // e.g., recycle after 1000 PDFs
        });

        // Set the active config to systemica
        setPdfConfig('systemica');

        console.log('PDF configuration set successfully for Systemica Institut');
    } catch (error) {
        console.error('Error configuring PDF settings:', error);
        throw error;
    }
};

/**
 * Configures email settings for Systemica Institut
 * This runs once at application startup
 */
export const configureEmailSettings = (): void => {
    try {
        // Add a new config for Systemica Institut
        addConfig('systemica');

        // Update the config with proper email settings from environment variables
        updateConfig('systemica', {
            templateFolderPath: path.resolve(__dirname, "..", "templates", "email"),
            // Use centralized CSS variables from THEME_COLORS
            cssVariables: {
                "--primary-color": THEME_COLORS.primaryColor,
                "--greeting-text-color": THEME_COLORS.greetingTextColor,
                "--muted-text-color": THEME_COLORS.mutedTextColor,
                "--closing-name-color": THEME_COLORS.closingNameColor,
                "--footer-text-color": THEME_COLORS.footerTextColor,
                "--footer-name-color": THEME_COLORS.footerNameColor,
            },
            headerData: {
                logoSrc: 'https://docs.systemica-institut.de/systemica.png',
                logoHref: "https://systemica-institut.de",
                logoAlt: "Systemica Institut",
            },
            emailFrom: process.env.EMAIL_FROM || "Systemica <app@systemica-institut.de>",
            emailHost: process.env.EMAIL_HOST || "mail.your-server.de",
            emailPort: parseInt(process.env.EMAIL_PORT || "587"),
            emailUser: process.env.EMAIL_USER || "app@systemica-institut.de",
            emailPassword: process.env.EMAIL_PASSWORD || "",
        });

        // Set the active config to systemica
        setConfig('systemica');

        console.log('Email configuration set successfully for Systemica Institut');
    } catch (error) {
        console.error('Error configuring email settings:', error);
        throw error;
    }
};

/**
 * Initializes all Systemica Institut configurations
 * Call this once at application startup
 */
export const initializeSystemicaConfig = (): void => {
    configureEmailSettings();
    configurePdfSettings();
}; 