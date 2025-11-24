import { NextResponse } from "next/server";
import { buildPlausibleRuntimeConfig, serializeRuntimeConfig } from "@repo/analytics-plausible/server";

export function GET() {
    const runtimeConfig = { ...buildPlausibleRuntimeConfig() };

    return new NextResponse(serializeRuntimeConfig(runtimeConfig), {
        headers: {
            "content-type": "application/javascript; charset=utf-8",
            "cache-control": "no-cache, no-store, must-revalidate",
        },
    });
}
