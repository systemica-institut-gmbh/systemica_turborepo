/**
 * Environment Configuration Utility
 * Helps debug and configure environment variables
 *
 * NEXT_PUBLIC_API_HOST is injected at runtime via /env (RUNTIME_CONFIG.API_HOST)
 */

interface EnvConfig {
    apiHost: string;
    nodeEnv: string;
}

export const getEnvConfig = (): EnvConfig => {
    const nodeEnv = process.env.NODE_ENV || "development";
    const apiHost = process.env.NEXT_PUBLIC_API_HOST || "_API_URL_KEYWORD_";

    return { apiHost, nodeEnv };
};

export default getEnvConfig;
