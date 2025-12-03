"use client";

import React, { useEffect, useState } from "react";
import PlausibleProvider from "next-plausible";

import type { PlausibleClientConfig } from "./types";
import { DEFAULT_RUNTIME_CONFIG_KEY } from "./types";

declare global {
    interface Window {
        [key: string]: unknown;
    }
}

const getClientConfig = (runtimeKey: string): PlausibleClientConfig | null => {
    if (typeof window === "undefined") {
        return null;
    }

    const runtimeConfig = window[runtimeKey] as Record<string, string | undefined> | undefined;
    if (!runtimeConfig?.PLAUSIBLE_DOMAIN) {
        return null;
    }

    return {
        domain: runtimeConfig.PLAUSIBLE_DOMAIN,
        customDomain: runtimeConfig.PLAUSIBLE_CUSTOM_DOMAIN || undefined,
        scriptSrc: runtimeConfig.PLAUSIBLE_SCRIPT_SRC || undefined,
    };
};

export interface PlausibleAnalyticsProviderProps {
    children: React.ReactNode;
    runtimeKey?: string;
    trackLocalhost?: boolean;
}

export const PlausibleAnalyticsProvider = ({
    children,
    runtimeKey = DEFAULT_RUNTIME_CONFIG_KEY,
    trackLocalhost = process.env.NODE_ENV !== "production",
}: PlausibleAnalyticsProviderProps) => {
    const [config, setConfig] = useState<PlausibleClientConfig | null>(null);
    console.log("config", config);

    useEffect(() => {
        let isMounted = true;

        const applyConfig = () => {
            const nextConfig = getClientConfig(runtimeKey);
            if (isMounted && nextConfig) {
                setConfig(nextConfig);
            }
            if (process.env.NODE_ENV !== "production") {
                console.log("[analytics] Runtime config update:", nextConfig);
            }
        };

        // Attempt immediately
        applyConfig();

        const handler = () => applyConfig();
        window.addEventListener("runtime-config-ready", handler);

        return () => {
            isMounted = false;
            window.removeEventListener("runtime-config-ready", handler);
        };
    }, [runtimeKey]);

    if (!config) {
        return <>{children}</>;
    }

    const scriptProps = config.scriptSrc ? { src: config.scriptSrc } : undefined;

    return (
        <PlausibleProvider
            domain={config.domain}
            customDomain={config.customDomain}
            scriptProps={scriptProps}
            enabled={Boolean(config.domain)}
            trackLocalhost={trackLocalhost}
        >
            <>{children}</>
        </PlausibleProvider>
    );
};

export default PlausibleAnalyticsProvider;
