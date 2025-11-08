/**
 * Environment Configuration Utility
 * Helps manage public environment variables.
 *
 * Note: NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE is replaced at runtime by entrypoint.sh
 * Build-time placeholder: _GOOGLE_VERIFICATION_KEYWORD_
 */

interface EnvConfig {
    googleVerificationCode: string;
    nodeEnv: string;
}

export const getEnvConfig = (): EnvConfig => {
    const nodeEnv = process.env.NODE_ENV || "development";
    const googleVerificationCode = process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE || "_GOOGLE_VERIFICATION_KEYWORD_";

    return { googleVerificationCode, nodeEnv };
};

export default getEnvConfig;

