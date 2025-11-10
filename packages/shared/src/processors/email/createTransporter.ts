import { getConfig } from "../../config/emailConfig";
import nodemailer from "nodemailer";

interface TransporterCache {
    transporter: nodemailer.Transporter;
    configHash: string;
}

let transporterCache: TransporterCache | null = null;

/**
 * Creates a hash of the email configuration for comparison
 */
const createConfigHash = (host: string, port: number, user: string): string => {
    return `${host}:${port}:${user}`;
};

/**
 * Returns a nodemailer transporter instance, creating one if it doesn't already exist
 * or if the configuration has changed.
 * @returns {nodemailer.Transporter} - The nodemailer transporter instance.
 * @throws {Error} - Throws an error if email configuration is not properly set.
 */
export const createTransporter = (): nodemailer.Transporter => {
    const emailConfig = getConfig();

    const host = emailConfig.emailHost;
    const port = emailConfig.emailPort;
    const user = emailConfig.emailUser;
    const pass = emailConfig.emailPassword;

    // Log email configuration for debugging
    console.log("[EMAIL CONFIG] Creating/checking email transporter:");
    console.log(`  - Host: ${host || "NOT SET"}`);
    console.log(`  - Port: ${port || "NOT SET"}`);
    console.log(`  - Secure (SSL/TLS): ${port === 465 ? "YES (port 465)" : "NO (STARTTLS)"}`);
    console.log(`  - User: ${user || "NOT SET"}`);
    console.log(`  - Password: ${pass ? "***SET***" : "NOT SET"} (length: ${pass?.length || 0})`);
    console.log(`  - From: ${emailConfig.emailFrom || "NOT SET"}`);

    if (!host || !port || !user || !pass) {
        console.error("[EMAIL CONFIG] ❌ Missing required email configuration!");
        throw new Error("Email configuration is not properly set. Please check your email configuration.");
    }

    const configHash = createConfigHash(host, port, user);

    // Create a new transporter if config has changed or doesn't exist
    if (!transporterCache || transporterCache.configHash !== configHash) {
        if (transporterCache?.transporter) {
            console.log("[EMAIL CONFIG] Config changed, closing old transporter");
            transporterCache.transporter.close();
        } else {
            console.log("[EMAIL CONFIG] Creating new transporter (first time)");
        }

        transporterCache = {
            transporter: nodemailer.createTransport({
                host,
                port,
                secure: port === 465, // Use SSL/TLS for port 465
                auth: { user, pass },
                pool: true, // Enable connection pooling
                maxConnections: 5, // Adjust the number of connections as needed
                maxMessages: 100, // Adjust the number of messages per connection
                rateDelta: 2000, // Rate limit: Max messages per second
                rateLimit: 5, // Rate limit: Max messages per connection
            }),
            configHash,
        };

        console.log(`[EMAIL CONFIG] ✓ Transporter created with hash: ${configHash}`);
    } else {
        console.log(`[EMAIL CONFIG] ✓ Using cached transporter (hash: ${configHash})`);
    }

    return transporterCache.transporter;
};
