import { beforeAll, afterAll, beforeEach, vi } from "vitest";
import { MongoMemoryServer } from "mongodb-memory-server";
import { mongoose } from "@repo/shared";
import dotenv from "dotenv";
import path from "path";

// Load test environment variables from .env.test
dotenv.config({ path: path.resolve(__dirname, "../.env.test") });

// Mock email sending to prevent SMTP errors in tests
vi.mock("@repo/shared", async () => {
    const actual = await vi.importActual("@repo/shared");
    return {
        ...actual,
        sendEmail: vi.fn().mockResolvedValue(true),
    };
});

let mongoServer: MongoMemoryServer;

// Set up in-memory MongoDB before all tests
beforeAll(async () => {
    try {
        mongoServer = await MongoMemoryServer.create();
        const mongoUri = mongoServer.getUri();

        await mongoose.connect(mongoUri);
        console.log("✅ Test database connected");
    } catch (error) {
        console.error("❌ Error connecting to test database:", error);
        throw error;
    }
});

// Clean up after each test
beforeEach(async () => {
    if (mongoose.connection.readyState === 1) {
        const collections = mongoose.connection.collections;
        for (const key in collections) {
            await collections[key].deleteMany({});
        }
    }
});

// Clean up after all tests
afterAll(async () => {
    try {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
        }
        if (mongoServer) {
            await mongoServer.stop();
        }
        console.log("✅ Test database cleanup completed");
    } catch (error) {
        console.error("❌ Error during test cleanup:", error);
    }
});
