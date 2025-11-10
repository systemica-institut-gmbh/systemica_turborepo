import path from "path";

export const configs: Record<string, any> = {
    default: {
        templateFolderPath: (() => {
            let rootPath = process.cwd();

            // Find the repo root by looking for the packages directory
            while (rootPath !== path.dirname(rootPath)) {
                if (require("fs").existsSync(path.join(rootPath, "packages", "shared"))) {
                    break;
                }
                rootPath = path.dirname(rootPath);
            }

            return path.resolve(rootPath, "packages", "shared", "src", "templates", "email");
        })(),
        // CSS variables for email templates (similar to PDF cssVariables)
        cssVariables: {
            "--primary-color": "#ea4343", // Default primary color (replaces #ea4343)
            "--link-color": "#2B86FC", // Default link color (replaces #2B86FC)
            "--heading-color": "#3c3c3c", // Default heading color (replaces #3c3c3c)
            "--text-color": "#333", // Default text color (replaces #333)
            "--muted-text-color": "#6f7680", // Default muted text color (replaces #6f7680)
            "--dark-text-color": "#0e0e0e", // Dark text color (replaces #0e0e0e)
            "--footer-text-color": "#707070", // Footer text color (replaces #707070)
            "--footer-name-color": "#707070", // Footer sender name color (semantic: same as footerTextColor)
            "--greeting-text-color": "#333", // Greeting text color (semantic: same as textColor)
            "--closing-name-color": "#333", // Closing sender name color (semantic: same as textColor)
            "--warning-color": "#ea3b4a", // Warning/error color (replaces #ea3b4a)
            "--white-color": "#FFFFFF", // White color (replaces #FFFFFF)
            "--secondary-color": "#E2F2F2", // Light background color (replaces #E2F2F2)
            "--light-background-color": "#f4f4f4", // Light gray background (replaces #f4f4f4)
            "--background-color": "#FFFFFF", // Default background color
        },
        headerData: {
            logoSrc: "https://staging.example.com",
            logoHref: "https://staging.example.com",
            logoAlt: "logo",
        },
        footerData: {
            senderFooterName: "Systemica - Systemisch Erleben",
            senderStreetAddress: "Systemica Institut GmbH",
            senderPlace: "Einsteinstraße 35",
            senderPostCode: "89077 Ulm",
            senderVATorTaxID: "DE328932264",
            senderTelephone: "0731 718 862 40",
            senderEmailAddress: "kontakt@systemica-institut.de",
            senderWebAddress: "www.systemica-institut.de",
        },
        closingData: {
            senderClosingName: "Ihr Systemica Team",
        },
        emailFrom: process.env.EMAIL_FROM || `Systemica Support Desk <${process.env.EMAIL_USER}>`,
        emailHost: process.env.EMAIL_HOST,
        emailPort: process.env.EMAIL_PORT ? parseInt(process.env.EMAIL_PORT) : undefined,
        emailUser: process.env.EMAIL_USER,
        emailPassword: process.env.EMAIL_PASSWORD,
    },
    incidentManagement: {},
};

let currentConfig = configs.default;

export function setConfig(configKey: keyof typeof configs): void {
    if (configs[configKey]) {
        currentConfig = configs[configKey];
    } else {
        throw new Error(`Config "${configKey}" not found`);
    }
}

export function getConfig() {
    return currentConfig;
}

export function addConfig(configKey: string): void {
    // add config to configs
    configs[configKey] = {};
}

export function updateConfig(configKey: string, config: Record<string, any>): void {
    // Deep merge with default config to preserve defaults
    if (configs[configKey]) {
        // Start with existing config merged with new config
        const updatedConfig = {
            ...configs.default,
            ...configs[configKey],
            ...config,
        };

        // Only merge nested objects if they are actually being updated
        if (config.cssVariables) {
            updatedConfig.cssVariables = {
                ...configs.default?.cssVariables,
                ...configs[configKey]?.cssVariables,
                ...config.cssVariables,
            };
        }

        if (config.headerData) {
            updatedConfig.headerData = {
                ...configs.default?.headerData,
                ...configs[configKey]?.headerData,
                ...config.headerData,
            };
        }

        if (config.footerData) {
            updatedConfig.footerData = {
                ...configs.default?.footerData,
                ...configs[configKey]?.footerData,
                ...config.footerData,
            };
        }

        if (config.closingData) {
            updatedConfig.closingData = {
                ...configs.default?.closingData,
                ...configs[configKey]?.closingData,
                ...config.closingData,
            };
        }

        configs[configKey] = updatedConfig;
    } else {
        throw new Error(`Config "${configKey}" not found. Use addConfig first.`);
    }
}
