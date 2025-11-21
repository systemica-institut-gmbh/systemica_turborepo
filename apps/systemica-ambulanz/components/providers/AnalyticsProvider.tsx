"use client";

import { PlausibleAnalyticsProvider } from "@repo/analytics-plausible";
import React from "react";

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
    return <PlausibleAnalyticsProvider>{children}</PlausibleAnalyticsProvider>;
}
