import mongoose, { ConnectOptions } from "mongoose";
import logger from "../processors/logging/logger";

/**
 * Connects to the MongoDB database.
 *
 * This function establishes a connection to the MongoDB database using the URL
 * defined in the environment variables. It also supports a callback function
 * to be executed after the connection is established.
 *
 * @param {Function} [afterConnectCallback] - Optional callback to execute after the database connection is established.
 * @returns {Promise<void>} A promise that resolves when the connection is established.
 */
export async function connectToDatabase(afterConnectCallback?: () => void): Promise<void> {
    try {
        // Use DB_URL from environment variables
        const dbUrl = process.env.DB_URL;

        // Check if the database URL is defined
        if (!dbUrl) {
            logger.error("DB_URL not found in environment variables.");
            return;
        }

        if (!/^mongodb(?:\+srv)?:\/\/.+/.test(dbUrl)) {
            logger.error("Invalid MongoDB connection string.");
            throw new Error("Invalid MongoDB connection string.");
        }

        // Connection options for MongoDB
        const options: ConnectOptions = {
            serverSelectionTimeoutMS: parseInt(process.env.DB_TIMEOUT || "5000", 10),
            maxPoolSize: parseInt(process.env.DB_POOL_SIZE || "10", 10),
        };

        // Connect to the MongoDB database
        await mongoose.connect(dbUrl, options);
        logger.info(`Connected to ${dbUrl}`);

        // Execute the after connection callback, if provided
        afterConnectCallback?.();
    } catch (err) {
        // Log any errors that occur during connection or seeding
        logger.error(`Error connecting to database: ${err}`);
        process.exit(1); // Exit process on connection error
    }
}

export { mongoose };
