// Load environment variables first
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables based on NODE_ENV
const nodeEnv = process.env.NODE_ENV || 'development';
const envFile = `.env.${nodeEnv}`;

// Try to load the environment-specific file first, then fallback to .env
dotenv.config({ path: path.resolve(process.cwd(), envFile) });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

import express from "express";
import cors, { CorsOptions } from "cors";
import { apiLimiter } from "@blueprint/shared/middleware/security/rateLimiterMiddleware";
import { connectToDatabase } from "@blueprint/shared/config/db/databaseConfig";
import { notFoundHandler, globalErrorHandler } from "@blueprint/shared/middleware/error/errorMiddleware";
import logger from "@blueprint/shared/utils/logging/logger";
import { router } from "./api/routes/index";
import { addConfig, updateConfig, setConfig } from '@blueprint/shared/config/email/emailConfig';

const app = express();
const PORT = process.env.PORT || 4000;

const allowUrls = process.env.ALLOW_ORIGINS || "[]"; // Ensure allowUrls is always a string
// Parse the ALLOW_ORIGINS string from the .env file
const allowedOrigins: string[] = JSON.parse(allowUrls);

const corsOptions: CorsOptions = {
  origin: (
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void
  ) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true); // Allow the request
    } else {
      callback(new Error("Not allowed by CORS")); // Reject the request
    }
  },
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE", // Allow these HTTP methods
  credentials: true, // Enable passing cookies, authorization headers, etc.
  allowedHeaders: ["Content-Type", "x-access-token", "Authorization"],
  exposedHeaders: ["x-access-token"],
};

// Middleware
app.use(cors(corsOptions));

// Body parsing middleware - use only express built-in parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Trust proxy setting to handle 'X-Forwarded-For' header correctly
app.set("trust proxy", 1);

// Apply rate limiting to API routes
app.use("/api/", apiLimiter);

/**
 * Configures email settings for Systemica Institut
 * This runs once at application startup
 */
const configureEmailSettings = (): void => {
  try {
    // Add a new config for Systemica Institut
    addConfig('systemica');

    // Update the config with proper email settings from environment variables
    updateConfig('systemica', {
      templateFolderPath: path.resolve(__dirname, "templates", "email"),
      headerData: {
        logoSrc: 'https://docs.systemica-institut.de/systemica.png',
        // logoSrc: 'https://systemica-institut.de/media/2019/12/green_SVG_227x51.png',
        logoHref: "https://systemica-institut.de",
        logoAlt: "Systemica Institut",
      },
      footerData: {
        senderFooterName: "Systemica - Systemisch Erleben",
        senderStreetAddress: "Systemica Institut GmbH",
        senderPlace: "Einsteinstraße 35",
        senderPostCode: "89077 Ulm",
        senderVATorTaxID: "DE328932264",
        senderTelephone: "0731 718 862 40",
        senderEmailAddress: "kontakt@systemica-institut.de",
        senderWebAddress: "www.systemica-institut.de",
      },
      closingData: {
        senderClosingName: "Ihr Systemica Team",
      },
      emailFrom: process.env.EMAIL_FROM || "Systemica <app@systemica-institut.de>",
      emailHost: process.env.EMAIL_HOST || "mail.your-server.de",
      emailPort: parseInt(process.env.EMAIL_PORT || "587"),
      emailUser: process.env.EMAIL_USER || "app@systemica-institut.de",
      emailPassword: process.env.EMAIL_PASSWORD || "",
    });

    // Set the active config to systemica
    setConfig('systemica');

    console.log('Email configuration set successfully for Systemica Institut');
  } catch (error) {
    console.error('Error configuring email settings:', error);
    throw error;
  }
};

(async () => {
  // Initializing vault
  // await initVault();

  // Connect to the database
  await connectToDatabase();

  // Configure email settings once at startup
  configureEmailSettings();

  // Health check route - define before main router
  app.get("/api/health", (req, res) => {
    res.json({
      status: "OK",
      message: "Document API is working",
      timestamp: new Date().toISOString()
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


