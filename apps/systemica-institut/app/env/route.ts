import { NextResponse } from "next/server";
import { buildPlausibleRuntimeConfig, serializeRuntimeConfig } from "@repo/analytics-plausible";

export function GET() {
    const runtimeConfig = {
        ...buildPlausibleRuntimeConfig(),
        API_HOST: process.env.NEXT_PUBLIC_API_HOST || "",
    };

    return new NextResponse(serializeRuntimeConfig(runtimeConfig), {
        headers: {
            "content-type": "application/javascript; charset=utf-8",
            "cache-control": "no-cache, no-store, must-revalidate",
        },
    });
}
