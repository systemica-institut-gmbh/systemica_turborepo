import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
    test: {
        globals: true,
        environment: "node",
        setupFiles: ["./__tests__/setup/mocks.setup.ts", "./__tests__/setup/vitest.setup.ts"],
        testTimeout: 60000, // 60 seconds
        hookTimeout: 60000,
        teardownTimeout: 300000, // Increased to 300 seconds (5 minutes) for proper MongoDB shutdown
        // Run tests sequentially - one file at a time
        pool: "forks",
        poolOptions: {
            forks: {
                singleFork: true,
            },
        },
        // Isolate tests for better reliability
        isolate: true,
        // Suppress stdout/stderr labels
        outputFile: undefined,
        silent: false,
        // Test file patterns
        include: ["**/__tests__/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
        exclude: ["node_modules", "dist", ".git", ".cache"],
        // Sequence configuration to run files in specific order
        sequence: {
            shuffle: false,
            concurrent: false,
        },
        // Coverage configuration
        coverage: {
            provider: "v8",
            reporter: ["text", "json", "html"],
            exclude: [
                "node_modules/",
                "__tests__/",
                "dist/",
                "**/*.d.ts",
                "**/*.config.*",
                "**/index.ts", // Entry points
            ],
            thresholds: {
                global: {
                    branches: 70,
                    functions: 70,
                    lines: 70,
                    statements: 70,
                },
            },
        },
    },
    esbuild: {
        target: "node18",
    },
    resolve: {
        alias: {
            "@repo/shared": path.resolve(__dirname, "../../../packages/shared/src"),
            "@repo/shared/*": path.resolve(__dirname, "../../../packages/shared/src/*"),
        },
    },
});
