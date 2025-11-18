/**
 * Environment Configuration Utility
 * Helps manage public environment variables.
 *
 * NEXT_PUBLIC_API_HOST is provided via /env at runtime.
 */

interface EnvConfig {
    apiHost: string;
    nodeEnv: string;
}

const getRuntimeApiHost = (): string | undefined => {
    if (typeof window === "undefined") {
        return undefined;
    }

    const runtimeConfig = (window as any).RUNTIME_CONFIG;
    return runtimeConfig?.API_HOST;
};

export const getEnvConfig = (): EnvConfig => {
    const nodeEnv = process.env.NODE_ENV || "development";
    const runtimeApiHost = getRuntimeApiHost();
    const apiHost = runtimeApiHost || process.env.NEXT_PUBLIC_API_HOST || "";

    return { apiHost, nodeEnv };
};

export default getEnvConfig;
