import { NextResponse } from "next/server";
import { buildPlausibleRuntimeScript } from "@repo/analytics-plausible";

export function GET() {
    return new NextResponse(buildPlausibleRuntimeScript(), {
        headers: {
            "content-type": "application/javascript; charset=utf-8",
            "cache-control": "no-cache, no-store, must-revalidate",
        },
    });
}
