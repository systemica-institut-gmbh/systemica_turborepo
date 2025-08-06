import path from "path";
import { addConfig, updateConfig, setConfig } from "@blueprint/shared/config/email/emailConfig";

// Centralized color configuration
export const THEME_COLORS = {
    primaryColor: "#ea3b4a", // Main brand color used across PDF and email templates
    primaryLight: "#1e9091", // Lighter variant of primary color
    greetingTextColor: "#363f4a", // Greeting component text color
    mutedTextColor: "#6f7680", // Content templates and closing text color
    closingNameColor: "#6f7680", // Closing component text color (same as mutedTextColor)
    footerTextColor: "#6f7680", // Footer text color
    footerNameColor: "#6f7680", // Footer name color
};

/**
 * Configures email settings for Systemica Institut
 * This runs once at application startup
 */
export const configureEmailSettings = (): void => {
    try {
        // Add a new config for Systemica Institut
        addConfig("psyomat");

        // Update the config with proper email settings from environment variables
        updateConfig("psyomat", {
            templateFolderPath: path.resolve(__dirname, "..", "templates", "email"),
            // Use centralized CSS variables from THEME_COLORS
            cssVariables: {
                "--primary-color": THEME_COLORS.primaryColor,
                "--primary-light": THEME_COLORS.primaryLight,
                "--greeting-text-color": THEME_COLORS.greetingTextColor,
                "--muted-text-color": THEME_COLORS.mutedTextColor,
                "--closing-name-color": THEME_COLORS.closingNameColor,
                "--footer-text-color": THEME_COLORS.footerTextColor,
                "--footer-name-color": THEME_COLORS.footerNameColor,
            },
            headerData: {},
            emailFrom: process.env.EMAIL_FROM || "Psy-o-mat® <app@systemica-institut.de>",
            emailHost: process.env.EMAIL_HOST || "mail.psyscreen.de",
            emailPort: parseInt(process.env.EMAIL_PORT || "465"),
            emailUser: process.env.EMAIL_USER || "app@psyscreen.de",
            emailPassword: process.env.EMAIL_PASSWORD || "",
        });

        // Set the active config to systemica
        setConfig("psyomat");

        console.log("Email configuration set successfully for Systemica Institut");
    } catch (error) {
        console.error("Error configuring email settings:", error);
        throw error;
    }
};

/**
 * Initializes all Systemica Institut configurations
 * Call this once at application startup
 */
export const initializePsyomatConfig = (): void => {
    configureEmailSettings();
};
