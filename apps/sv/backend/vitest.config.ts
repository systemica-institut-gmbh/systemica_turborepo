import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
    test: {
        globals: true,
        environment: "node",
        setupFiles: ["./__tests__/setup.ts"],
        include: ["**/__tests__/**/*.test.ts"],
        exclude: ["node_modules", "dist"],
        coverage: {
            provider: "v8",
            reporter: ["text", "json", "html"],
            exclude: ["node_modules/", "__tests__/", "dist/", "**/*.d.ts", "**/*.config.*", "**/mockData.ts"],
        },
        testTimeout: 30000,
        hookTimeout: 30000,
        teardownTimeout: 10000,
        isolate: true,
        poolOptions: {
            threads: {
                singleThread: false,
                isolate: true,
            },
        },
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./"),
        },
    },
});
