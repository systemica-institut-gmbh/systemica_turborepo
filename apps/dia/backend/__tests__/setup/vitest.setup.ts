import { beforeAll, afterAll, beforeEach, afterEach } from "vitest";
import { MongoMemoryReplSet } from "mongodb-memory-server";
import dotenv from "dotenv";
import path from "path";

// Register tsconfig-paths for alias resolution
import "tsconfig-paths/register";

// Load test environment variables from .env.test
dotenv.config({ path: path.resolve(__dirname, "../../.env.test") });

// Global flag to prevent multiple MongoDB instances
(global as any).__MONGO_INSTANCE_CREATED__ = false;

// Import will be handled in beforeAll

// Global test setup - Singleton pattern
let mongoServer: MongoMemoryReplSet | null = null;
let isConnected = false;
let isConnecting = false;
let lastTestFile: string | undefined = undefined;

// Global singleton function to ensure only one MongoDB instance
async function getMongoInstance() {
    // Check global flag first
    if ((global as any).__MONGO_INSTANCE_CREATED__) {
        return mongoServer;
    }

    if (mongoServer) {
        return mongoServer;
    }

    if (isConnecting) {
        // Wait for the connection to complete
        while (isConnecting) {
            await new Promise((resolve) => setTimeout(resolve, 100));
        }
        return mongoServer;
    }

    isConnecting = true;

    try {
        // Import after environment is set
        const { connectToDatabase, mongoose } = await import("@repo/shared");

        // Set test environment
        process.env.NODE_ENV = "test";

        // Create in-memory MongoDB instance for testing with dynamic ports
        mongoServer = await MongoMemoryReplSet.create({
            replSet: { count: 1 }, // Single instance for faster tests
            binary: {
                version: "8.0.3", // Works on Mac (both Intel and Apple Silicon)
                downloadDir: process.env.MONGOMS_DOWNLOAD_DIR || undefined,
            },
            // Don't specify port - let it use dynamic ports to avoid conflicts
        });

        const uri = mongoServer.getUri();
        process.env.DB_URL = uri;

        // Connect to test database
        await connectToDatabase();
        isConnected = true;
        (global as any).__MONGO_INSTANCE_CREATED__ = true;

        console.log("✅ Test database connected");
        return mongoServer;
    } finally {
        isConnecting = false;
    }
}

beforeAll(async () => {
    await getMongoInstance();
}, 120000); // 120 second timeout for setup

afterAll(async () => {
    // DON'T stop MongoDB between test files - keep it running!
    // Only disconnect Mongoose connection
    if (isConnected && mongoServer) {
        // Import mongoose for cleanup
        const { mongoose } = await import("@repo/shared");

        // Just disconnect mongoose, but keep MongoDB running
        if (mongoose.connection.readyState !== 0) {
            await mongoose.connection.close(false); // false = don't force
        }

        // Wait for clean disconnect
        await new Promise((resolve) => setTimeout(resolve, 1000));

        console.log("✅ Test database disconnected (MongoDB still running)");
    }
}, 120000); // 120 second timeout for teardown

beforeEach(async (context) => {
    // Import mongoose for cleanup
    const { mongoose } = await import("@repo/shared");

    // Reconnect if disconnected (between test files)
    if (mongoose.connection.readyState === 0 && mongoServer) {
        const uri = mongoServer.getUri();
        process.env.DB_URL = uri;

        const { connectToDatabase } = await import("@repo/shared");
        await connectToDatabase();
        await new Promise((resolve) => setTimeout(resolve, 2000)); // Increased to 2 seconds
    }

    // Check if connection is ready - wait longer if needed
    if (mongoose.connection.readyState !== 1) {
        await new Promise((resolve) => setTimeout(resolve, 3000)); // Increased to 3 seconds
    }

    // Double-check connection is actually ready
    let retries = 5;
    while (mongoose.connection.readyState !== 1 && retries > 0) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        retries--;
    }

    // Skip cleanup if still not connected
    if (mongoose.connection.readyState !== 1) {
        return;
    }

    // Check if we switched to a new test file
    const currentFile = (context as any)?.task?.file?.filepath;
    if (currentFile && currentFile !== lastTestFile) {
        // Force garbage collection if available
        if (global.gc) {
            global.gc();
        }
        await new Promise((resolve) => setTimeout(resolve, 3000)); // Increased to 3 seconds for better isolation
        lastTestFile = currentFile;
    }

    // Extra wait to ensure MongoDB is fully ready for operations
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Clear all collections before each test with retry logic
    const collections = mongoose.connection.collections;

    for (const key in collections) {
        const collection = collections[key];
        let retries = 5; // Increased retries
        while (retries > 0) {
            try {
                await collection.deleteMany({});
                break;
            } catch (error: any) {
                retries--;
                if (retries === 0) {
                    // Silently skip - collection will be cleared next time
                } else {
                    await new Promise((resolve) => setTimeout(resolve, 100)); // Longer retry delay
                }
            }
        }
    }

    // Wait after clearing to ensure consistency
    await new Promise((resolve) => setTimeout(resolve, 100));
}, 120000); // 120 second timeout for beforeEach

afterEach(async () => {
    // Only disconnect, don't clear data - that's done in beforeEach
    // This prevents race conditions where afterEach clears data while next test is starting
    await new Promise((resolve) => setTimeout(resolve, 100));
}, 120000); // 120 second timeout for afterEach
