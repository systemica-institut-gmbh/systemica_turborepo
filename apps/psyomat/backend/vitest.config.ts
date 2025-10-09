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
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./"),
            "@package/utils": path.resolve(__dirname, "../../packages/utils/src"),
        },
    },
});
