import type { PlausibleEnvSource, PlausibleRuntimeConfig } from "./types";
import { DEFAULT_RUNTIME_CONFIG_KEY } from "./types";

const DEFAULT_SCRIPT_SRC = "https://plausible.io/js/script.js";

export const buildPlausibleRuntimeConfig = (env: PlausibleEnvSource = process.env): PlausibleRuntimeConfig => ({
    PLAUSIBLE_DOMAIN: env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ?? "",
    PLAUSIBLE_CUSTOM_DOMAIN: env.NEXT_PUBLIC_PLAUSIBLE_CUSTOM_DOMAIN || undefined,
    PLAUSIBLE_SCRIPT_SRC: env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_SRC || DEFAULT_SCRIPT_SRC,
});

export const serializePlausibleRuntimeConfig = (
    config: PlausibleRuntimeConfig,
    runtimeKey = DEFAULT_RUNTIME_CONFIG_KEY
) => `window.${runtimeKey}=${JSON.stringify(config)};window.dispatchEvent(new Event("runtime-config-ready"));`;

export const buildPlausibleRuntimeScript = (
    env: PlausibleEnvSource = process.env,
    runtimeKey = DEFAULT_RUNTIME_CONFIG_KEY
) => serializePlausibleRuntimeConfig(buildPlausibleRuntimeConfig(env), runtimeKey);
