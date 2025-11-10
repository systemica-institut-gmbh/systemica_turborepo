import path from "path";
import { addEmailConfig, updateEmailConfig, setEmailConfig } from "@repo/shared";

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
        console.log("[PSYOMAT EMAIL CONFIG] Reading environment variables...");
        console.log(`  - EMAIL_FROM: ${process.env.EMAIL_FROM || "NOT SET (will use default)"}`);
        console.log(`  - EMAIL_HOST: ${process.env.EMAIL_HOST || "NOT SET (will use default)"}`);
        console.log(`  - EMAIL_PORT: ${process.env.EMAIL_PORT || "NOT SET (will use default)"}`);
        console.log(`  - EMAIL_USER: ${process.env.EMAIL_USER || "NOT SET (will use default)"}`);
        console.log(
            `  - EMAIL_PASSWORD: ${process.env.EMAIL_PASSWORD ? "***SET***" : "NOT SET (will use default)"} (length: ${process.env.EMAIL_PASSWORD?.length || 0})`
        );

        // Add a new config for Systemica Institut
        addEmailConfig("psyomat");

        const emailConfig = {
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
        };

        // Update the config with proper email settings from environment variables
        updateEmailConfig("psyomat", emailConfig);

        // Set the active config to systemica
        setEmailConfig("psyomat");

        console.log("[PSYOMAT EMAIL CONFIG] ✓ Email configuration set successfully");
        console.log(`  - Final Host: ${emailConfig.emailHost}`);
        console.log(`  - Final Port: ${emailConfig.emailPort}`);
        console.log(`  - Final User: ${emailConfig.emailUser}`);
    } catch (error) {
        console.error("[PSYOMAT EMAIL CONFIG] ❌ Error configuring email settings:", error);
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
