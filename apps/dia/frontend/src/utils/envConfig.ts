/**
 * Environment Configuration Utility
 * Helps debug and configure environment variables
 */

interface EnvConfig {
    apiHost: string;
    nodeEnv: string;
}

export const getEnvConfig = (): EnvConfig => {
    const nodeEnv = process.env.NODE_ENV || 'development';
    const apiHost = process.env.NEXT_PUBLIC_API_HOST || 'localhost:4001';

    return { apiHost, nodeEnv };
};

export default getEnvConfig;
