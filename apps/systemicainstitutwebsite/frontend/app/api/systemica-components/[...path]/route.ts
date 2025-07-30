import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs";

// Helper function to get the correct base path for both dev and Docker environments
function getBasePath() {
    const cwd = process.cwd();
    // Check if we're in Docker (working directory is /app/apps/systemicainstitutwebsite/frontend)
    if (cwd.includes("/app/apps/systemicainstitutwebsite/frontend")) {
        return "/app";
    }
    // In dev mode, we're in the frontend directory, so we need to go up to the monorepo root
    if (cwd.includes("/apps/systemicainstitutwebsite/frontend")) {
        return path.join(cwd, "../../..");
    }
    // Fallback to current directory
    return cwd;
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
    try {
        const resolvedParams = await params;
        const filePath = resolvedParams.path.join("/");

        const basePath = getBasePath();

        // Serve files directly from the package
        let packagePath = path.join(basePath, "packages/systemica-components/dist", filePath);
        let fileExists = fs.existsSync(packagePath);

        // Handle FullCalendar CSS files from node_modules
        if (filePath.startsWith("fullcalendar-")) {
            const fullcalendarFile = filePath.replace("fullcalendar-", "");

            if (fullcalendarFile === "common.css") {
                packagePath = path.join(
                    basePath,
                    "node_modules/.pnpm/@fullcalendar+common@5.11.5/node_modules/@fullcalendar/common/main.min.css"
                );
            } else if (fullcalendarFile === "daygrid.css") {
                packagePath = path.join(
                    basePath,
                    "node_modules/.pnpm/@fullcalendar+daygrid@5.11.5/node_modules/@fullcalendar/daygrid/main.min.css"
                );
            } else if (fullcalendarFile === "timegrid.css") {
                packagePath = path.join(
                    basePath,
                    "node_modules/.pnpm/@fullcalendar+timegrid@5.11.5/node_modules/@fullcalendar/timegrid/main.min.css"
                );
            } else if (fullcalendarFile === "list.css") {
                packagePath = path.join(
                    basePath,
                    "node_modules/.pnpm/@fullcalendar+list@5.11.5/node_modules/@fullcalendar/list/main.min.css"
                );
            }
            fileExists = fs.existsSync(packagePath);
        }
        // Handle Swiper CSS files from node_modules
        else if (filePath === "swiper.css") {
            packagePath = path.join(basePath, "node_modules/.pnpm/swiper@11.2.10/node_modules/swiper/swiper.min.css");
            fileExists = fs.existsSync(packagePath);
        }
        // Handle Ionic CSS files from node_modules
        else if (filePath === "ionic-core.css") {
            packagePath = path.join(
                basePath,
                "node_modules/.pnpm/@ionic+core@8.6.5/node_modules/@ionic/core/css/core.css"
            );
            fileExists = fs.existsSync(packagePath);
        } else if (filePath === "ionic-utils.css") {
            packagePath = path.join(
                basePath,
                "node_modules/.pnpm/@ionic+core@8.6.5/node_modules/@ionic/core/css/utils.bundle.css"
            );
            fileExists = fs.existsSync(packagePath);
        }
        // Handle systemica global CSS
        else if (filePath === "global/global.css") {
            packagePath = path.join(basePath, "packages/systemica-components/src/global/global.css");
            fileExists = fs.existsSync(packagePath);
        }
        // Handle Ionic imports from global CSS
        else if (filePath === "global/~@ionic/core/css/core.css") {
            packagePath = path.join(
                basePath,
                "node_modules/.pnpm/@ionic+core@8.6.5/node_modules/@ionic/core/css/core.css"
            );
            fileExists = fs.existsSync(packagePath);
        } else if (filePath === "global/~@ionic/core/css/utils.bundle.css") {
            packagePath = path.join(
                basePath,
                "node_modules/.pnpm/@ionic+core@8.6.5/node_modules/@ionic/core/css/utils.bundle.css"
            );
            fileExists = fs.existsSync(packagePath);
        }
        // Handle assets from collection directory
        else if (filePath.startsWith("collection/assets/")) {
            packagePath = path.join(basePath, "packages/systemica-components/dist", filePath);
        } else if (filePath.startsWith("assets/")) {
            packagePath = path.join(basePath, "packages/systemica-components/dist/collection", filePath);
        }

        if (!fs.existsSync(packagePath)) {
            console.log(`File not found: ${filePath}`);
            return new NextResponse("File not found", { status: 404 });
        }

        const fileContent = fs.readFileSync(packagePath);

        // Determine content type
        let contentType = "text/plain";
        if (filePath.endsWith(".js")) {
            contentType = "application/javascript";
        } else if (filePath.endsWith(".css")) {
            contentType = "text/css";
        } else if (filePath.endsWith(".svg")) {
            contentType = "image/svg+xml";
        } else if (filePath.endsWith(".png")) {
            contentType = "image/png";
        } else if (filePath.endsWith(".webp")) {
            contentType = "image/webp";
        }

        return new NextResponse(fileContent, {
            headers: {
                "Content-Type": contentType,
                "Cache-Control": "public, max-age=31536000, immutable",
            },
        });
    } catch (error) {
        console.error("Error serving systemica component:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}
