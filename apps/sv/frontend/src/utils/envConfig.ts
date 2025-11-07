/**
 * Environment Configuration Utility
 * Helps debug and configure environment variables
 * 
 * Note: NEXT_PUBLIC_API_HOST is replaced at runtime by entrypoint.sh
 * Build-time placeholder: _API_URL_KEYWORD_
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
