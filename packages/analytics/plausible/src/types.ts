export const DEFAULT_RUNTIME_CONFIG_KEY = "RUNTIME_CONFIG" as const;

export type PlausibleRuntimeConfig = {
    PLAUSIBLE_DOMAIN: string;
    PLAUSIBLE_CUSTOM_DOMAIN?: string;
    PLAUSIBLE_SCRIPT_SRC?: string;
    API_HOST?: string;
};

export type PlausibleClientConfig = {
    domain: string;
    customDomain?: string;
    scriptSrc?: string;
};

export type PlausibleEnvSource = Record<string, string | undefined>;
