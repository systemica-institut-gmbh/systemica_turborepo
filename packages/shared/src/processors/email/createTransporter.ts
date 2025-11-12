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

    if (!host || !port || !user || !pass) {
        throw new Error("Email configuration is not properly set. Please check your email configuration.");
    }

    const configHash = createConfigHash(host, port, user);

    // Create a new transporter if config has changed or doesn't exist
    if (!transporterCache || transporterCache.configHash !== configHash) {
        if (transporterCache?.transporter) {
            transporterCache.transporter.close();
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
    } else {
        // Existing transporter is reused
    }

    return transporterCache.transporter;
};
