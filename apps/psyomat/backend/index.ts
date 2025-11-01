// Load environment variables first
import dotenv from "dotenv";
import path from "path";

// Load environment variables based on NODE_ENV
const nodeEnv = process.env.NODE_ENV || "development";

// Only load .env files in development and test environments
// In production/staging, K8s fetches all variables from 1Password Vault and injects via envFrom
if (nodeEnv === "development" || nodeEnv === "test") {
    const envFile = `.env.${nodeEnv}`;
    dotenv.config({ path: path.resolve(process.cwd(), envFile) });
    dotenv.config({ path: path.resolve(process.cwd(), ".env") });
    console.log(`[${nodeEnv}] Loaded environment from ${envFile}`);
}

import express from "express";
import cors, { CorsOptions } from "cors";
import { apiLimiter, connectToDatabase, notFoundHandler, globalErrorHandler, logger } from "@repo/shared";
import router from "./api/routes/index";
import { initializePsyomatConfig } from "./config/psyomatConfig";
import { setupSwagger } from "./swagger";

const app = express();
const PORT = process.env.PORT || 4006;

const allowUrls = process.env.ALLOW_ORIGINS || "[]"; // Ensure allowUrls is always a string
// Parse the ALLOW_ORIGINS string from the .env file
const allowedOrigins: string[] = JSON.parse(allowUrls);

const corsOptions: CorsOptions = {
    origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) {
            callback(null, true);
            return;
        }

        // Allow requests from allowed origins
        if (allowedOrigins.includes(origin)) {
            callback(null, true);
            return;
        }

        // In development, allow all origins for easier testing
        if (nodeEnv === "development") {
            callback(null, true);
            return;
        }

        // Reject the request
        callback(new Error("Not allowed by CORS"));
    },
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE", // Allow these HTTP methods
    credentials: true, // Enable passing cookies, authorization headers, etc.
    allowedHeaders: ["Content-Type", "x-access-token", "Authorization"],
    exposedHeaders: ["x-access-token"],
};

// Middleware
app.use(cors(corsOptions));

// Body parsing middleware - use only express built-in parsers
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Trust proxy setting to handle 'X-Forwarded-For' header correctly
app.set("trust proxy", 1);

// Apply rate limiting to API routes
app.use("/api/", apiLimiter);

// After setting up your Express app
setupSwagger(app);

(async () => {
    // Connect to the database
    await connectToDatabase();

    // Configure email and PDF settings once at startup
    await initializePsyomatConfig();

    // Health check route - define before main router
    app.get("/api/health", (req, res) => {
        res.json({
            status: "OK",
            message: "Document API is working",
            timestamp: new Date().toISOString(),
        });
    });

    // Use the routes with the "/api" prefix
    app.use("/api", router);

    // Error handlers must be last
    app.use(notFoundHandler);
    app.use(globalErrorHandler);

    // Start the server
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
        logger.info(`Listening on port ${PORT}`);
    });
})();
