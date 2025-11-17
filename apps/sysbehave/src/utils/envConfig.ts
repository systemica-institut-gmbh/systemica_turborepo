/**
 * Environment Configuration Utility
 * Helps manage public environment variables.
 *
 * Note: NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE is replaced at runtime by entrypoint.sh
 * Build-time placeholder: _GOOGLE_VERIFICATION_KEYWORD_
 */

import type { Metadata } from "next";

const GOOGLE_VERIFICATION_PLACEHOLDER = "_GOOGLE_VERIFICATION_KEYWORD_";

interface EnvConfig {
    googleVerificationCode: string | null;
    googleVerificationMetadata?: Metadata["verification"];
    nodeEnv: string;
}

export const getEnvConfig = (): EnvConfig => {
    const nodeEnv = process.env.NODE_ENV || "development";
    const resolvedVerificationCode = process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE || GOOGLE_VERIFICATION_PLACEHOLDER;
    const googleVerificationCode =
        resolvedVerificationCode === GOOGLE_VERIFICATION_PLACEHOLDER ? null : resolvedVerificationCode;
    const googleVerificationMetadata = googleVerificationCode ? { google: googleVerificationCode } : undefined;

    return { googleVerificationCode, googleVerificationMetadata, nodeEnv };
};

export default getEnvConfig;

