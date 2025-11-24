import path from "path";
import {
    addConfig as addPdfConfig,
    updateConfig as updatePdfConfig,
    setConfig as setPdfConfig,
} from "@repo/shared";

// Centralized color configuration
export const THEME_COLORS = {
    primaryColor: "#005859", // Main brand color used across PDF templates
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
 * Initializes all Systemica Institut configurations
 * Call this once at application startup
 */
export const initializeSystemicaConfig = (): void => {
    configurePdfSettings();
};
