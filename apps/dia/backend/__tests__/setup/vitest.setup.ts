import { beforeAll, afterAll, beforeEach, afterEach } from "vitest";
import { MongoMemoryReplSet } from "mongodb-memory-server";

// Register tsconfig-paths for alias resolution
import "tsconfig-paths/register";

// Set environment variables before any imports
process.env.NODE_ENV = "test";
process.env.ENCRYPTION_KEY = "xMK932z+CWjDD4hX6N6dwwEmCw5jrqUuhfSLHhUJI8s=";
process.env.SIGNING_KEY = "okaEYQdU/ITj0vjNlgO47uM1gh+iFSD8xbNKy4/HF8g3Q/GcXhVE5YNKDqqvYxs1V66YvSVSLexYtaBehAPxpw==";
process.env.FRONTEND_URL = "http://localhost:3000";
process.env.JWT_SECRET = "test-jwt-secret-key-for-testing";
process.env.DB_URL = "mongodb://localhost:27017/dia_test";
process.env.DB_TIMEOUT = "5000";
process.env.DB_POOL_SIZE = "10";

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
                version: "7.0.14", // Compatible with Debian 12+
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
});

afterAll(async () => {
    // Only cleanup if we created the connection
    if (isConnected && mongoServer) {
        // Import mongoose for cleanup
        const { mongoose } = await import("@repo/shared");

        // Clean up database connection
        if (mongoose.connection.readyState !== 0) {
            await mongoose.connection.close();
        }

        // Stop in-memory MongoDB
        await mongoServer.stop();
        mongoServer = null as any;
        isConnected = false;

        console.log("✅ Test database disconnected");
    }
});

beforeEach(async (context) => {
    // Only clear if we have a connection
    if (isConnected) {
        // Import mongoose for cleanup
        const { mongoose } = await import("@repo/shared");

        // Check if connection is ready
        if (mongoose.connection.readyState !== 1) {
            await new Promise((resolve) => setTimeout(resolve, 500));
        }

        // Skip cleanup if still not connected
        if (mongoose.connection.readyState !== 1) {
            return;
        }

        // Check if we switched to a new test file - if so, wait longer
        const currentFile = (context as any)?.task?.file?.filepath;
        if (currentFile && currentFile !== lastTestFile) {
            await new Promise((resolve) => setTimeout(resolve, 500));
            lastTestFile = currentFile;
        }

        // Wait to ensure previous test cleanup is complete
        await new Promise((resolve) => setTimeout(resolve, 100));

        // Clear all collections before each test with retry logic
        const collections = mongoose.connection.collections;

        for (const key in collections) {
            const collection = collections[key];
            let retries = 3;
            while (retries > 0) {
                try {
                    await collection.deleteMany({});
                    break;
                } catch (error: any) {
                    retries--;
                    if (retries === 0) {
                        // Silently skip - collection will be cleared next time
                    } else {
                        await new Promise((resolve) => setTimeout(resolve, 50));
                    }
                }
            }
        }

        // Wait after clearing to ensure consistency
        await new Promise((resolve) => setTimeout(resolve, 100));
    }
});

afterEach(async () => {
    // Only clear if we have a connection
    if (isConnected) {
        // Import mongoose for cleanup
        const { mongoose } = await import("@repo/shared");

        // Skip cleanup if not connected
        if (mongoose.connection.readyState !== 1) {
            return;
        }

        // Clear all collections after each test as well with retry logic
        const collections = mongoose.connection.collections;

        for (const key in collections) {
            const collection = collections[key];
            let retries = 3;
            while (retries > 0) {
                try {
                    await collection.deleteMany({});
                    break;
                } catch (error: any) {
                    retries--;
                    if (retries === 0) {
                        // Silently skip - collection will be cleared next time
                    } else {
                        await new Promise((resolve) => setTimeout(resolve, 50));
                    }
                }
            }
        }

        // Wait after each test to ensure cleanup is complete
        await new Promise((resolve) => setTimeout(resolve, 100));
    }
});
