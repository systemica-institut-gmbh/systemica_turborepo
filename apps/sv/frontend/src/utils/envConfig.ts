/**
 * Environment Configuration Utility
 * Helps manage public environment variables.
 *
 * NEXT_PUBLIC_API_HOST is provided via /env at runtime via entrypoint.sh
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
