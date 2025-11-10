import path from "path";
import {
    addEmailConfig,
    updateEmailConfig,
    setEmailConfig,
    addConfig as addPdfConfig,
    updateConfig as updatePdfConfig,
    setConfig as setPdfConfig,
} from "@repo/shared";

// Centralized color configuration
export const THEME_COLORS = {
    primaryColor: "#005859", // Main brand color used across PDF and email templates
    primaryLight: "#1e9091", // Lighter variant of primary color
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
        addPdfConfig("systemica");

        // Update the config with proper PDF settings
        updatePdfConfig("systemica", {
            templateFolderPath: path.resolve(__dirname, "..", "templates", "pdf", "contents"),
            cssVariables: {
                // === PRIMARY BRAND COLORS ===
                "--primary-color": THEME_COLORS.primaryColor, // #005859 - Main brand color
                "--primary-light": "#1e9091", // Lighter variant of primary color

                // === TEXT COLORS ===
                "--text-primary": "#363f4a", // Primary text color
                "--text-secondary": "#6f7680", // Secondary/muted text color
                "--text-white": "#ffffff", // White text
                "--text-dark": "#1E1E1E", // Added for #1E1E1E
                "--text-muted-787878": "#787878", // Added for #787878

                // === BACKGROUND COLORS ===
                "--bg-white": "#ffffff", // White background
                "--bg-light-gray": "#f8f9fa", // Light gray background
                "--bg-secondary": "#e2f2f2", // Secondary background color

                // === BORDER COLORS ===
                "--border-light": "#d6d8dc", // Light border color
                "--border-table": "#d7d9db", // Table border color
                "--border-checkbox": "#a4a4a4", // Checkbox border color
                "--border-checkbox-hover": "#5a5a5a", // Checkbox hover border color

                // === TYPOGRAPHY ===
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
        setPdfConfig("systemica");

        console.log("PDF configuration set successfully for Systemica Institut");
    } catch (error) {
        console.error("Error configuring PDF settings:", error);
        throw error;
    }
};

/**
 * Configures email settings for Systemica Institut
 * This runs once at application startup
 */
export const configureEmailSettings = (): void => {
    try {
        console.log("[DIA EMAIL CONFIG] Reading environment variables...");
        console.log(`  - EMAIL_FROM: ${process.env.EMAIL_FROM || "NOT SET (will use default)"}`);
        console.log(`  - EMAIL_HOST: ${process.env.EMAIL_HOST || "NOT SET (will use default)"}`);
        console.log(`  - EMAIL_PORT: ${process.env.EMAIL_PORT || "NOT SET (will use default)"}`);
        console.log(`  - EMAIL_USER: ${process.env.EMAIL_USER || "NOT SET (will use default)"}`);
        console.log(
            `  - EMAIL_PASSWORD: ${process.env.EMAIL_PASSWORD ? "***SET***" : "NOT SET (will use default)"} (length: ${process.env.EMAIL_PASSWORD?.length || 0})`
        );

        // Add a new config for Systemica Institut
        addEmailConfig("systemica");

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
            headerData: {
                logoSrc: "https://docs.systemica-institut.de/systemica.png",
                logoHref: "https://systemica-institut.de",
                logoAlt: "Systemica Institut",
            },
            emailFrom: process.env.EMAIL_FROM || "Systemica <app@systemica-institut.de>",
            emailHost: process.env.EMAIL_HOST || "mail.your-server.de",
            emailPort: parseInt(process.env.EMAIL_PORT || "587"),
            emailUser: process.env.EMAIL_USER || "app@systemica-institut.de",
            emailPassword: process.env.EMAIL_PASSWORD || "",
        };

        // Update the config with proper email settings from environment variables
        updateEmailConfig("systemica", emailConfig);

        // Set the active config to systemica
        setEmailConfig("systemica");

        console.log("[DIA EMAIL CONFIG] ✓ Email configuration set successfully");
        console.log(`  - Final Host: ${emailConfig.emailHost}`);
        console.log(`  - Final Port: ${emailConfig.emailPort}`);
        console.log(`  - Final User: ${emailConfig.emailUser}`);
    } catch (error) {
        console.error("[DIA EMAIL CONFIG] ❌ Error configuring email settings:", error);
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
